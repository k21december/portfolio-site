"""Plot fc_sim output for the flight-controller page.

Usage: python3 plots.py <autonomous-drone>/sim/output <out-dir>
Reads log.csv (2 Hz truth/estimate/GPS summary written by every fc_sim run)
and estimates_live.csv (every flightStep output, written by --record).
"""
import csv
import math
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

BG, INK, MUTED, GRID = "#0f1219", "#e8e8ea", "#9aa0ab", "#262b36"
TRUTH, EST, GPS, OUTLIER = "#e8e8ea", "#338ced", "#e76624", "#eb6263"
DROPOUT = (20.0, 35.0)  # GPS removed, from sim/simulate.cpp
OUTLIER_T = 10.0        # injected 100 m north outlier

plt.rcParams.update({
    "figure.facecolor": BG, "axes.facecolor": BG, "savefig.facecolor": BG,
    "axes.edgecolor": GRID, "axes.labelcolor": MUTED, "text.color": INK,
    "xtick.color": MUTED, "ytick.color": MUTED, "grid.color": GRID,
    "font.size": 11, "axes.titlesize": 13, "axes.titleweight": "bold",
    "axes.spines.top": False, "axes.spines.right": False,
    "legend.frameon": False,
})


def rows(name):
    with open(src / name) as f:
        return [{k: float(v) for k, v in r.items()} for r in csv.DictReader(f)]


log = rows("log.csv")
live = rows("estimates_live.csv")
assert len(log) > 100 and len(live) > 1000, "run fc_sim --record first"

gps = [r for r in log if r["gps_ok"] == 1]
outlier = [r for r in log if abs(r["t"] - OUTLIER_T) < 1e-6 and r["n_gps"] != 0]
assert outlier and outlier[0]["n_gps"] > 50, "expected the 100 m outlier sample in log.csv"

# estimates_live.csv is relative to the EKF origin (the first GPS fix); log.csv's est_abs
# adds that origin back. Shift the live track into the truth frame the same way.
assert live[0]["t"] == log[0]["t"] == 0.0
off_n, off_e = log[0]["n_est"] - live[0]["n"], log[0]["e_est"] - live[0]["e"]

# Flight path, top-down (east right, north up).
fig, ax = plt.subplots(figsize=(7, 6))
ax.plot([r["e"] + off_e for r in live], [r["n"] + off_n for r in live], color=EST, lw=1.5, label="EKF estimate")
ax.plot([r["e_truth"] for r in log], [r["n_truth"] for r in log], color=TRUTH, lw=2, label="Truth")
ax.scatter([r["e_gps"] for r in gps], [r["n_gps"] for r in gps], s=14, color=GPS,
           edgecolors=BG, linewidths=0.8, label="GPS fixes (accepted, 2 Hz sample)", zorder=3)
ax.set_xlabel("East (m)")
ax.set_ylabel("North (m)")
ax.set_aspect("equal", adjustable="datalim")
ax.grid(True, lw=0.6)
ax.set_title("Flight path, top-down (60 s sim)", loc="left")
ax.legend(loc="best", fontsize=10)
ax.text(0.0, -0.12, "The 100 m outlier at t = 10 s is off this plot; the gate rejected it.",
        transform=ax.transAxes, color=MUTED, fontsize=9)
fig.tight_layout()
fig.savefig(out / "sim-flight-path.png", dpi=160)
plt.close(fig)


def err(r, a, b):
    return math.sqrt(sum((r[f"{x}_{a}"] - r[f"{x}_{b}"]) ** 2 for x in "ned"))


fig, ax = plt.subplots(figsize=(9, 4.4))
ax.axvspan(*DROPOUT, color="#ffffff", alpha=0.06, lw=0)
ax.text(sum(DROPOUT) / 2, 0.97, "GPS dropout", transform=ax.get_xaxis_transform(),
        ha="center", va="top", color=MUTED, fontsize=10)
ax.plot([r["t"] for r in log], [err(r, "est", "truth") for r in log], color=EST, lw=2,
        label="EKF estimate error")
ax.scatter([r["t"] for r in gps], [err(r, "gps", "truth") for r in gps], s=14, color=GPS,
           edgecolors=BG, linewidths=0.8, label="Raw GPS error (accepted fixes)", zorder=3)
ymax = 9.0
o = outlier[0]
ax.annotate(f"Outlier rejected by χ² gate\n(raw error {err(o, 'gps', 'truth'):.0f} m, off scale)",
            xy=(OUTLIER_T, ymax), xytext=(OUTLIER_T + 1.2, ymax * 0.62), color=INK, fontsize=9,
            arrowprops=dict(arrowstyle="->", color=OUTLIER, lw=1.2))
ax.plot([OUTLIER_T], [ymax], marker="v", ms=9, color=OUTLIER, clip_on=False, zorder=4)
ax.set_ylim(0, ymax)
ax.set_xlim(0, 60)
ax.set_xlabel("Time (s)")
ax.set_ylabel("3-D position error (m)")
ax.grid(True, axis="y", lw=0.6)
ax.set_title("Position error vs truth", loc="left", pad=16)
ax.legend(loc="upper right", fontsize=10)
fig.tight_layout()
fig.savefig(out / "sim-position-error.png", dpi=160)
plt.close(fig)
print("wrote", out / "sim-flight-path.png", out / "sim-position-error.png")
