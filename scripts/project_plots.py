"""Card figures for the SEC pipeline and rover pages, drawn from each repo's committed results.

usage: python3 scripts/project_plots.py /path/to/sec-earnings-pipeline /path/to/autonomous-rover /path/to/lbo-model
"""
import json
from decimal import ROUND_HALF_UP, Decimal
import subprocess
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

sec, rover, lbo = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
out = Path(__file__).resolve().parent.parent / "public/images/projects"

# Same palette as scripts/flight-controller/plots.py so every figure on the site matches.
BG, INK, MUTED, GRID, ACCENT = "#0f1219", "#e8e8ea", "#9aa0ab", "#262b36", "#338ced"
plt.rcParams.update({
    "figure.facecolor": BG, "axes.facecolor": BG, "savefig.facecolor": BG,
    "axes.edgecolor": GRID, "axes.labelcolor": MUTED, "text.color": INK,
    "xtick.color": MUTED, "ytick.color": MUTED, "grid.color": GRID,
    "font.size": 13, "axes.titlesize": 15, "axes.titleweight": "bold",
    "axes.spines.top": False, "axes.spines.right": False,
})


def committed_json(repo, path):
    # Read from HEAD, not the working tree, so half-finished runs never reach the site.
    return json.loads(subprocess.check_output(["git", "-C", str(repo), "show", f"HEAD:{path}"]))


# SEC: pooled walk-forward ROC AUC, point-in-time S&P 500 run.
p = committed_json(sec, "results/sp500_pit/metrics.json")["walk_forward"]["pooled"]
names = [("majority", "Majority"), ("persistence", "Persistence"), ("logistic", "L2 logistic"), ("model", "XGBoost")]
auc = [p[k]["roc_auc"] for k, _ in names]
assert all(0 < a < 1 for a in auc), auc
fig, ax = plt.subplots(figsize=(12.8, 7.2))
bars = ax.barh([n for _, n in names], auc, color=[GRID, MUTED, MUTED, ACCENT])
ax.bar_label(bars, labels=[f"{a:.3f}" for a in auc], padding=6, color=INK)
ax.axvline(0.5, color=MUTED, ls="--", lw=1, zorder=0)
ax.set_xlim(0.4, 0.7)
ax.invert_yaxis()
ax.set_xlabel("Pooled walk-forward ROC AUC (dashed line: chance)")
ax.set_title(f"YoY EPS up/down, point-in-time S&P 500, {p['n']:,} scored quarters", loc="left")
fig.tight_layout()
fig.savefig(out / "sec-pipeline-auc.png", dpi=100)

# Rover: simulated success per benchmark map (20 seeds each).
b = committed_json(rover, "results/bench.json")
maps = b["maps"]
rate = [m["success_rate"] * 100 for m in maps]
fig, ax = plt.subplots(figsize=(12.8, 7.2))
bars = ax.bar([m["name"].replace("map", "") for m in maps], rate, color=[ACCENT if r >= 85 else MUTED for r in rate])
ax.bar_label(bars, labels=[f"{r:.0f}" for r in rate], padding=4, color=INK)
ax.axhline(b["overall"]["success_rate"] * 100, color=INK, ls="--", lw=1, zorder=0)
ax.set_ylim(0, 110)
ax.set_xlabel("Benchmark map")
ax.set_ylabel("Success (%) over 20 seeds")
ax.set_title(f"Simulated runs: {b['overall']['successes']}/{b['overall']['runs']} reach the goal (dashed line: overall)", loc="left")
fig.tight_layout()
fig.savefig(out / "rover-bench.png", dpi=100)

# LBO: base-case IRR grid, entry x exit EV/EBITDA, against a 20% hurdle.
g = committed_json(lbo, "output/returns_summary.json")["sensitivity"][0]
irr = [[v * 100 for v in row] for row in g["irr"]]
assert len(irr) == 5 and all(len(r) == 5 for r in irr), g["title"]
fig, ax = plt.subplots(figsize=(12.8, 7.2))
ax.imshow(irr, cmap="Blues", vmin=-5, vmax=25, aspect="auto")
for i, row in enumerate(irr):
    for j, v in enumerate(row):
        # Half-up on the 4-dp source value so 0.1455 shows as 14.6%, matching the LBO README.
        label = Decimal(str(g["irr"][i][j])).scaleb(2).quantize(Decimal("0.1"), ROUND_HALF_UP)
        ax.text(j, i, f"{label}%", ha="center", va="center", color=INK if v > 12 else BG,
                fontweight="bold" if (i, j) == (2, 2) else "normal")
ax.set_xticks(range(5), [f"{c:.1f}x" for c in g["cols"]])
ax.set_yticks(range(5), [f"{r:.1f}x" for r in g["rows"]])
ax.set_xlabel("Exit EV / EBITDA")
ax.set_ylabel("Entry EV / EBITDA")
ax.spines[:].set_visible(False)
ax.set_title("Gartner take-private: 5-year sponsor IRR (centre = base case; no cell clears 20%)", loc="left")
fig.tight_layout()
fig.savefig(out / "lbo-irr-grid.png", dpi=100)
print("wrote", out / "sec-pipeline-auc.png", out / "rover-bench.png", out / "lbo-irr-grid.png")
