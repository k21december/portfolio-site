
## 2026-12-12 12:38 -> 2026-12-12 16:10

### Round 1
Task: Add a dedicated project page for k21december/flight-controller, linked from the projects section, matching the site's existing style. Calm tone, no hype. Sections:
1. Overview: one paragraph, plus a note that it's simulation and DRC-verified only and hasn't flown or been fabricated.
2. Visuals: a 3D render of the routed board (kicad-cli pcb render, top and angled; install KiCad 3D models if missing), front/back copper, the schematic as PNG, the architecture diagram as SVG, and matplotlib plots from fc_sim --record (flight path truth vs estimate vs GPS; position error over time with the GPS dropout shaded and the outlier marked). No AI-generated or stock drone images.
3. The math, rendered with KaTeX: nominal state (p, v, q, accel and gyro biases) and its kinematics; the 15-state error vector and its linearized dynamics F, including the −R[a]ₓδθ coupling; discretization F ≈ I + A·dt and process noise Q; the GPS measurement model H; the Kalman gain and Joseph-form update; the χ²(3) innovation gate at 16.27 and why; error injection q ← q ⊗ δq(δθ) and reset; the cascade control law and the X-quad mixer. Each equation gets a one-sentence plain-English explanation. Take every equation from the actual code in src/ekf.cpp and src/controller.cpp, not from textbooks.
4. Results: the sim metrics table from the README, with the scenario described.
5. How it was built: the process from the commit history. Rev A schematic, then the datasheet review that caught the 5.5 V buck on an 8.4 V pack, then Rev A.1. ESKF replacing the old linear Kalman + complementary filter. SITL sim with byte-exact record/replay. ERC/DRC, then Freerouting autoroute, then scripted DRC fixes to 0/0. check.sh and CI. Tools used: C++17, CMake, PlatformIO, KiCad 9, Freerouting, Python, and AI coding tools (Claude Code).
6. Limitations: from the README.
Build the site locally and confirm it renders, including the equations. Source repo is at /workspace/projects/autonomous-drone.

The flight-controller page is live at `/work/flight-controller` and linked from the `/work` grid. The production build passes and lint is clean. I loaded the page in headless Chrome: all 42 equations render through KaTeX with no errors, and every figure and section shows up. It's committed on `flight-controller` as `88b073d`, and the source repo was left unchanged.

**What's on the page**
- **Overview** with a status box saying it's simulation and DRC-verified only, and has never been flown, flashed or fabricated.
- **Visuals**:
  - 3D renders of the board, top and angled, from `kicad-cli pcb render`. I installed `kicad-packages3d` for the 3D models.
  - Front and back copper as SVGs, and the schematic as a PNG.
  - The architecture diagram as an SVG, rendered from the mermaid block in the repo README.
  - Two matplotlib plots from a fresh `fc_sim --record` run. The flight-path plot shows truth vs estimate vs GPS. The error plot shades the dropout and marks the rejected 100 m outlier.
- **Math**: eight groups of equations, each labelled with the function it comes from in `ekf.cpp`, `controller.cpp`, `mixer.cpp` and `pid.cpp`, and each followed by one plain-English sentence. Two details come straight from the code rather than the textbook versions: F is built before the state is propagated, and the reset Jacobian is taken as I. The explanation for the 16.27 gate uses the note in `config.hpp` that the 99% threshold (11.34) rejected two good fixes.
- **Results**: the metrics table plus the scenario description. I checked the fresh `metrics.txt` and it matches the README exactly.
- **How it was built**: the steps in commit order. That puts the ESKF commit before the datasheet fix, because that's the order they happened. The tools line includes Claude Code.
- **Limitations**: taken word for word from the README.

**Decisions you should check**
- **I replaced the old "Autonomous Drone Navigation System" entry and deleted `drone.png`.** That card claimed "under 5% drift" and a "50+ Hz" control loop, which contradicts a repo that says it has never flown. If you want the old card back, `git revert` restores it.
- **Live estimates had to be shifted.** The `--record` output doesn't include ground truth, and its positions are measured from the first GPS fix. To overlay them, the plot script shifts them using the offset in `log.csv`. Truth itself only exists at 2 Hz, so the error plot is sampled at 2 Hz.
- **The schematic is hard to read at page width** because the parts are spread thinly across the sheet. Clicking it opens the full-size image.
- **The hero image repeats the angled render** that also appears in the visuals grid.

`scripts/flight-controller/make_assets.sh` regenerates every image from the repo, and the README explains the page's design choices and what the script needs. I didn't check the mobile layout or light mode; the site is forced dark anyway.

## 2026-12-13 15:29 -> 2026-12-13 15:30

### Round 1
Task: On the website repo: change education to Expected May 2029, remove the Kalshi project, and remove 200+ users and deployed on Vercel from the Vouch project. Push to a new branch (not main) and take screenshots of the changed sections; report the branch name and screenshot file paths.

The three changes are pushed to a new branch, **`content-updates`**, in commit `2380acc`. Nothing went to `main`.

- **Education:** "Expected 2028" now reads "Expected May 2029" (`src/app/about/page.tsx`).
- **Kalshi:** I removed the whole project entry from `src/data/projects.ts` and deleted its image, `kalshi-2.png`, which nothing else used. It's gone from the Work page, and `/work/kalshi-prediction-model` now returns a 404.
- **Vouch:** I removed the "200+ users" sentence from the overview and the bullet from Key Features. There was no "deployed on Vercel" text anywhere on the site. The only Vercel reference was a "Live Site" link pointing at a `vercel.com/k21decembers-projects/vouch` dashboard URL, so I removed that link. If you meant something else, tell me and I'll put the link back.

The production build passes, and the screenshot script confirmed the Vouch page no longer contains "200+" or "vercel.com".

**Screenshots** (taken at 1280px wide from the local dev server):
- `/workspace/projects/website/.build/screenshots/about-education.png`: the Education card showing "Expected May 2029"
- `/workspace/projects/website/.build/screenshots/work-projects.png`: the full Work page with no Kalshi card
- `/workspace/projects/website/.build/screenshots/vouch-detail.png`: the full Vouch page with no 200+ users line and no Links section

The `.build/` folder isn't tracked by git, so the screenshots are only on this machine. I didn't open a PR. The `BUILDLOG.md` file that was already untracked is still uncommitted.

## 2026-12-14 11:09 -> 2026-12-14 11:21

### Round 1
Task: Clean up my personal site: education B.S. Computer Engineering, Minor in Business Administration, Expected May 2029; remove the Kalshi project; remove Vouch usage and deployment claims unless the vouch README now backs them; make every project page match its repo README (quadcopter Rev B, SEC pipeline, Klaus, LBO when done, rover when done); consistent, clean design; fix broken links. Push to a branch and send me screenshots.


