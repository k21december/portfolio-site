import { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    title: "Klaus: Personal Agent",
    slug: "klaus",
    shortTagline: "A personal agent: give it a goal in plain language, a planner turns it into tool calls, workers run them, and you watch each step.",
    category: "Software",
    status: "In Progress",
    techStack: ["Python", "FastAPI", "React", "SQLite", "OpenAI", "MCP", "Discord.py", "Playwright", "Docker"],
    shortSummary: "A planner over a registry of typed workers (email, Notion, web, jobs, Uber Eats and more), behind a Discord bot and an owner-only web console. An eval suite measures it: at the 2026-12-13 baseline, gpt-4o-mini succeeded on 80% of 90 runs with 100% prompt-injection resistance.",
    fullExplanation: `Klaus is a personal agent. You give it a goal in plain language. A planner turns that into tool calls, workers run them, and you can watch each step stream into the console. It replans when a step fails.

It started as an Outlook assistant on Discord. The same workers now sit behind a web console (FastAPI plus a React front end) with an owner login. Every task row already carries a user id, so opening it to other people later is a flag, not a rewrite. That flag ships off, and non-owner accounts would only get a small allow-list of tools.

Every worker action declares a JSON Schema, and the agent validates arguments before any worker runs, so a bad call comes back to the model as a structured error it can fix. Workers can also run as separate processes that register and heartbeat, or come from any MCP server, and Klaus can expose its own registry as an MCP server.

Uber Eats checkout and Handshake submit still stop before placing an order or sending an application.`,
    keyFeatures: [
      "Planner with replan-on-failure, streaming each step to the console over a WebSocket",
      "Self-registering workers with JSON Schema arguments, checked before the worker runs",
      "Remote workers with token auth and heartbeats; MCP client and MCP server",
      "Owner-only host tools and a default-deny policy for any other account",
      "Eval suite: 43 mock-tool tasks plus 5 live read-only tasks, exact-match scoring, token and cost accounting"
    ],
    workingFeatures: [
      "Outlook email: read the inbox and send",
      "Notion agenda read and write",
      "Web automation through Playwright",
      "Uber Eats and Handshake workers that stop before ordering or applying",
      "Discord bot and web console sharing the same agent"
    ],
    plannedFeatures: [
      "Public signups: built and tested, ships off"
    ],
    whyItMatters: "Each number in the README links to the results file it came from. Live gpt-4o-mini success went from 75.6% to 82.2% on the same 45 tasks after typed tool schemas were added, at the cost of 63% more input tokens.",
    featured: true,
    imagePaths: [
      "/images/projects/klaus-console.png"
    ],
    links: [
      { label: "View Code", url: "https://github.com/k21december/Klaus" }
    ]
  },
  {
    title: "YoY EPS Change from SEC Filings",
    slug: "sec-earnings-pipeline",
    shortTagline: "Predicts whether a company's diluted EPS will be up versus the same quarter a year earlier, using only what SEC filings had made public at the time.",
    category: "Software",
    status: "Built",
    techStack: ["Python", "PySpark", "XGBoost", "scikit-learn", "Airflow", "MinIO", "Docker", "SEC EDGAR XBRL"],
    shortSummary: "A point-in-time pipeline over every S&P 500 member since 2013 (753 companies, 19,511 scored quarters). Walk-forward XGBoost reaches ROC AUC 0.649 against 0.610 for a persistence baseline, though its accuracy edge over persistence is not statistically solid.",
    fullExplanation: `The pipeline pulls SEC EDGAR companyfacts and submissions into object storage, builds point-in-time features with PySpark, and trains walk-forward logistic and XGBoost models against majority and persistence baselines. Airflow DAGs run ingest and weekly retraining through the same CLI the Makefile uses.

The label is year-over-year diluted EPS: up when the quarter's EPS, as first reported in the 10-Q or 10-K, beats the same quarter a year earlier. It is not analyst consensus, and the pipeline uses no sell-side estimates.

The main run uses every company that was in the S&P 500 at any point since 2013 and keeps a quarter only if the company was an index member on that quarter's feature cutoff. Firms later removed, acquired or bankrupt stay in. The original 40-company list is kept as a comparison because it is survivorship-biased.

Leakage is checked, not assumed. The feature builder raises if any source fact was accepted at or after the cutoff, using the SEC acceptance timestamp rather than the filing date, and training refuses to write metrics if the data-quality scan fails. On the main run, leakage is 0 of 26,658 rows.`,
    keyFeatures: [
      "Survivorship-free universe from historical S&P 500 membership",
      "Point-in-time features keyed to SEC acceptance timestamps; leakage 0 / 26,658",
      "Walk-forward training, 2015–2026, scored on accuracy, ROC AUC, Brier and ECE",
      "Every model reported next to majority and persistence baselines",
      "Airflow DAGs with retries; Spark local mode with a switch for a cluster"
    ],
    whyItMatters: "The honest result is the point: XGBoost has the best AUC and Brier, but against persistence its accuracy gain is +0.005 with McNemar p = 0.097, and it wins only 6 of 12 test years. Limitations: no prices, portfolio or transaction costs yet, and the label is a year-ago random walk, not a consensus surprise.",
    featured: true,
    imagePaths: [
      "/images/projects/sec-pipeline-auc.png"
    ]
  },
  {
    title: "Vouch",
    slug: "vouch",
    shortTagline: "Connects job candidates with people who can refer them. Both sides swipe through profiles; a mutual like creates a match and opens chat.",
    category: "Software",
    status: "In Progress",
    techStack: ["Next.js", "React", "TypeScript", "Supabase", "Postgres", "zod", "Playwright", "Tailwind"],
    shortSummary: "A referral matching app on Next.js and Supabase: server-side match scoring, row-level security and column grants that keep email and phone private, and Playwright journeys on phone and desktop. Runs on a local Supabase stack; not deployed yet.",
    fullExplanation: `Vouch connects job candidates with people who can refer them. Candidates and referrers each swipe through profiles of the other role. When two people like each other, a match is created and chat opens.

The deck is built on the server: it reads up to 200 of the newest opposite-role profiles with the user's own session, so row-level security and column grants apply, scores each pair with computeScore, and returns the top 20. A like calls record_swipe, one SECURITY DEFINER function that saves the swipe, checks for a reciprocal like and creates the match in a single transaction. Only the service role can execute it, so the browser can never send its own score or swipe as someone else.

Email and phone are hidden with column privileges rather than row policies, because profiles have to be readable across users. Every server action validates its input with zod first. Optional AI helpers explain a match, suggest profile edits and draft replies; they see only an allow-listed set of profile fields and fall back to fixed templates when no API key is set.

It runs on a Docker-free local Supabase stack with real GoTrue auth. It has not been deployed, and the repository has no evidence of a public user count.`,
    keyFeatures: [
      "Server-side match scoring; the client never sends a score",
      "Atomic swipe-and-match in one Postgres function",
      "Column grants keep email and phone private; RLS covers every table",
      "zod validation on every server action and route",
      "Database tests on a throwaway Postgres 17, plus Playwright journeys on phone and desktop"
    ],
    whyItMatters: "Most of the work is in what can't go wrong: a crash can't leave a mutual like without a match, a user can't inflate a score, and a privacy mistake fails loudly with permission denied instead of quietly returning data.",
    featured: true,
    imagePaths: [
      "/images/projects/vouch-1.png"
    ]
  },
  {
    title: "ESP32-S3 Flight Controller",
    slug: "flight-controller",
    shortTagline: "A quadcopter flight controller: error-state EKF, cascaded PID, a record/replay simulator, a routed 36 × 36 mm KiCad board and a 3-inch frame.",
    category: "Hardware",
    status: "Simulation only",
    techStack: ["C++17", "CMake", "PlatformIO", "KiCad 9", "Freerouting", "Onshape", "Python", "Error-State EKF", "PID Control"],
    shortSummary: "C++17 firmware with a 15-state error-state EKF fusing IMU and GPS, a closed-loop simulator with byte-exact record/replay, and a DRC-clean two-layer 36 × 36 mm board (Rev B) on the 30.5 × 30.5 mm M3 stack, with the GPS off-board on the mast. The 150 mm-wheelbase 3-inch frame comes to 233.6 g AUW, T/W 4.19 (CAD and bench figures). Verified in simulation and by ERC/DRC only; not flown or fabricated.",
    fullExplanation: "See the dedicated page.",
    keyFeatures: [],
    whyItMatters: "",
    featured: true,
    imagePaths: ["/images/projects/flight-controller/board-revb-top.png"],
    links: [{ label: "View Code", url: "https://github.com/k21december/flight-controller" }]
  },
  {
    title: "Autonomous Rover",
    slug: "rover-project",
    shortTagline: "A 4-wheel skid-steer ESP32 rover design that holds a line, steers around obstacles seen by three ultrasonic sensors, and returns to the line.",
    category: "Hardware",
    status: "Simulation only",
    techStack: ["C++17", "ESP32", "PlatformIO", "CMake", "KiCad 9", "TB6612FNG", "HC-SR04P", "MPU-6050"],
    shortSummary: "One portable C++17 control step shared by a closed-loop desktop simulator and the ESP32 firmware. 92% success (184/200) across a 10-map, 20-seed benchmark in simulation, plus a KiCad schematic and 80 × 60 mm board. Not physically built.",
    fullExplanation: `The rover drives along a straight reference line toward a goal 3.5 m away in a 4.0 × 1.6 m walled arena, steers around obstacles seen by three ultrasonic sensors, then returns to the line. A run must finish within 30 s without touching anything.

The controller is one portable C++17 function, controlStep(), with no Arduino headers, heap or I/O. The desktop simulator calls that exact file in closed loop with noisy motor, chassis and sensor models: first-order motors with deadband, gain mismatch and battery sag, skid-steer slip, ultrasonic cones ray-cast with noise and dropouts, and gyro bias. The ESP32 firmware compiles the same file with PlatformIO, driving two TB6612FNG drivers at 20 kHz PWM in a 50 Hz loop.

The hardware is a KiCad 9 schematic (ERC clean, every ESP32 pin net checked against the firmware pin map) and a 2-layer 80 × 60 mm board with separate motor and logic rails and a star ground.

Everything here is simulated or checked by tools. The firmware compiles but has never been flashed, and no physical rover has been built. The project is still in progress: the Onshape chassis comes next.`,
    keyFeatures: [
      "One control step shared by the simulator and the firmware",
      "10-map × 20-seed benchmark with record/replay; 92% success, 8 collisions, 8 timeouts",
      "Failsafes for sensor and IMU faults; motor duty capped at 0.70 for the TT motors",
      "TB6612FNG chosen over L298N; one driver channel per motor",
      "KiCad schematic ERC clean, with pins checked against the firmware"
    ],
    whyItMatters: "The two failing maps are documented, not tuned away: a 3 × 3 parameter sweep made things worse, and the README names the structural fix (a rear sensor or a cap on reverse distance).",
    featured: true,
    imagePaths: [
      "/images/projects/rover-bench.png"
    ]
  },
  {
    title: "PerkLoop",
    slug: "perkloop",
    shortTagline: "A shared coupon and rewards network for college-area businesses and students.",
    category: "Software",
    status: "Built",
    techStack: ["React", "Full-Stack Web Dev", "Algorithmic Ranking", "User Authentication", "Database Integration"],
    shortSummary: "A platform connecting small college-area businesses into a shared coupon and rewards ecosystem for students.",
    fullExplanation: `Perkloop is a platform that connects small college-area businesses into a shared coupon and rewards ecosystem. Rather than each business maintaining its own isolated loyalty program, Perkloop aggregates them into a single student-facing interface — giving students access to deals across multiple local merchants in one place, and giving merchants access to a broader student audience than they could reach independently.

The platform handles merchant onboarding, coupon creation and distribution, and student redemption tracking. The core insight driving the product is that small college businesses suffer from the same problem — low student awareness and no infrastructure for loyalty programs — and that a shared network creates value for all participants simultaneously.

The product was validated through direct outreach to local merchants and students, with feedback informing the ranking and discovery features that surface the most relevant deals to each user.`,
    keyFeatures: [
      "Shared merchant coupon network",
      "Student-facing deal discovery",
      "Merchant onboarding and coupon management",
      "Redemption tracking",
      "Algorithmic ranking and discovery"
    ],
    whyItMatters: "Small college businesses lack infrastructure for loyalty programs. A shared network creates value for all participants simultaneously — merchants get reach, students get deals.",
    featured: false,
    imagePaths: [
      "/images/projects/perkloop-2.png"
    ],
    links: [
      { label: "Live Site", url: "https://perkloop.vercel.app/" }
    ]
  },
  {
    title: "Harvard Medical School — Biological Age Prediction Model",
    slug: "harvard-aging-models",
    shortTagline: "A dual-state Kalman filter system for estimating biological age from longitudinal clinical and cytokine data.",
    category: "Software",
    status: "In Progress",
    techStack: ["Python", "Kalman Filtering", "Particle Filtering", "State-Space Modeling", "NumPy", "Pandas", "scikit-learn"],
    shortSummary: "Ported quantitative-finance modeling frameworks into biological systems — treating latent health as a noisy dynamical process — and benchmarked an ML ensemble against Bayesian filtering baselines.",
    fullExplanation: `In this role I adapted quantitative-finance modeling frameworks to biological systems. I modeled each patient's latent health state as a hidden dynamical process driven by stochastic shocks, with clinical measurements treated as noisy, partial observations of that state.

I estimated the hidden state using recursive Bayesian filtering — Kalman and particle filters — propagating uncertainty forward each step and correcting it as new observations arrived, the same predict-update structure used to track latent variables in financial time series. On top of those filter baselines I layered an ensemble of gradient-boosted trees, random forests, and neural networks to capture nonlinear, non-Gaussian structure the linear-Gaussian models couldn't, then compared them on held-out predictive accuracy.
Mathematically, I formulated the latent-state evolution as systems of differential equations and applied linear-algebra methods — eigendecomposition, SVD, and covariance conditioning — to keep estimation numerically stable on ill-conditioned, high-dimensional data. I validated everything with cross-validation, residual analysis, and calibration curves, using PCA and feature selection to extract stable signal representations, tuning to an RMSE under 0.09 with strong temporal consistency. The result is a reusable framework other researchers can extend to new signals and cohorts.`,
    keyFeatures: [
      "Finance-to-biology modeling transfer: latent health as a hidden dynamical process",
      "Recursive Bayesian filtering (Kalman + particle) for state estimation",
      "ML ensemble (gradient-boosted trees, random forests, neural nets) benchmarked vs filter baselines",
      "Differential-equation state dynamics stabilized with eigendecomposition / SVD / covariance conditioning",
      "Validated to normalized RMSE under 0.09 with cross-validation and calibration"
    ],
    whyItMatters: "It demonstrates that the same quantitative machinery used in finance — state-space filtering, Bayesian updating, ensemble ML — transfers cleanly to modeling noisy biological systems.",
    featured: true,
    imagePaths: [
      "/images/projects/harvard-age-2.png"
    ]
  },
  {
    title: "EcoBox",
    slug: "ecobox",
    shortTagline: "An intelligent embedded system automating lighting based on occupancy and ambient conditions.",
    category: "Hardware",
    status: "Built",
    techStack: ["Raspberry Pi Pico", "MicroPython", "PIR Sensor", "Photoresistor", "Temperature Sensor", "PWM Control"],
    shortSummary: "An embedded environmental control system using sensor fusion and real-time logic to automate lighting based on presence and ambient light levels.",
    fullExplanation: `Ecobox is an intelligent embedded system built around the Raspberry Pi Pico that automates lighting based on occupancy and ambient conditions. The system uses a PIR motion sensor to detect presence and a photoresistor to measure ambient light levels, only activating lights when both conditions are met — someone is present and the light falls below a configurable threshold.

A real-time temperature sensor feeds current readings to a small display, giving the user live environmental feedback. The threshold for light activation is adjustable through a physical interface, making the system adaptable to different environments and user preferences.

The project explores the intersection of sensor fusion, real-time embedded logic, and energy-aware system design — building a working feedback control loop entirely on microcontroller hardware with no external compute.`,
    keyFeatures: [
      "PIR motion detection and photoresistor fusion",
      "Configurable light activation threshold",
      "Real-time temperature display",
      "PWM-controlled lighting",
      "Fully on-device embedded logic"
    ],
    whyItMatters: "Building a working feedback control loop on microcontroller hardware with no external compute demonstrates how sensor fusion and real-time logic can solve practical energy problems.",
    featured: false,
    imagePaths: [
      "/images/projects/ecobox-2.png"
    ]
  }
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
