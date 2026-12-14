#!/usr/bin/env bash
# Regenerate every image on /work/flight-controller from the source repo.
# Usage: bash scripts/flight-controller/make_assets.sh [path-to-autonomous-drone]
# Needs: kicad-cli 9 + kicad-packages3d, pdftoppm, python3 + matplotlib, a built fc_sim,
# and google-chrome (for mermaid-cli).
set -euo pipefail
SRC=$(realpath "${1:-/workspace/projects/autonomous-drone}")
HERE=$(cd "$(dirname "$0")" && pwd)
OUT=$(realpath "$HERE/../../public/images/projects/flight-controller")
PCB="$SRC/hardware/kicad/flight-controller.kicad_pcb"
SCH="$SRC/hardware/kicad/flight-controller.kicad_sch"
TMP=$(mktemp -d)
mkdir -p "$OUT"

M3D="KICAD9_3DMODEL_DIR=/usr/share/kicad/3dmodels"
kicad-cli pcb render -D "$M3D" --side top --quality high --background opaque \
  -w 1600 -h 1000 --zoom 0.9 -o "$OUT/board-3d-top.png" "$PCB"
kicad-cli pcb render -D "$M3D" --quality high --background opaque --perspective \
  --rotate '320,0,330' -w 1600 -h 1000 --zoom 0.85 -o "$OUT/board-3d-angled.png" "$PCB"

# Copper layers with the board outline, one SVG each.
kicad-cli pcb export svg --layers F.Cu,Edge.Cuts --mode-single --fit-page-to-board \
  --exclude-drawing-sheet -o "$OUT/copper-front.svg" "$PCB"
kicad-cli pcb export svg --layers B.Cu,Edge.Cuts --mode-single --fit-page-to-board \
  --exclude-drawing-sheet --mirror -o "$OUT/copper-back.svg" "$PCB"

kicad-cli sch export pdf -o "$TMP/schematic.pdf" "$SCH"
pdftoppm -png -r 150 -singlefile "$TMP/schematic.pdf" "$OUT/schematic"

# Architecture diagram: the mermaid block from the source README, rendered as-is.
awk '/^```mermaid/{f=1;next} /^```/{f=0} f' "$SRC/README.md" > "$TMP/arch.mmd"
echo '{"executablePath":"'"$(command -v google-chrome)"'","args":["--no-sandbox"]}' > "$TMP/pptr.json"
npx -y @mermaid-js/mermaid-cli@11 -p "$TMP/pptr.json" -t dark -b transparent \
  -i "$TMP/arch.mmd" -o "$OUT/architecture.svg"

(cd "$SRC" && ./build/fc_sim --record > /dev/null)
python3 "$HERE/plots.py" "$SRC/sim/output" "$OUT"
rm -rf "$TMP"
ls -la "$OUT"
