import { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    title: "Klaus — AI Desktop Agent",
    slug: "klaus",
    shortTagline: "An agentic personal assistant that plans and executes multi-step tasks across your apps from natural language.",
    category: "Software",
    status: "In Progress",
    techStack: ["Python", "Agentic Systems", "OpenAI", "Discord.py", "Notion API", "Playwright"],
    shortSummary: "A personal-assistant agent with a planning harness that decomposes natural-language goals into tool calls across pluggable workers — handling email, agenda, and notifications today, with a roadmap toward web automation, ordering, and job applications.",
    fullExplanation: `Klaus is an agentic personal assistant. You give it a natural-language goal, and a central planning loop decomposes it into a sequence of tool calls, executes them across a set of pluggable "workers," feeds results back into context, and recovers when a step fails — bounded by retry and replan limits.

The architecture is built to extend: each capability is a self-registering worker exposing a uniform interface, so the planning harness calls any worker the same way and new features drop in without changing the core. The interface is a Discord bot that parses intent, runs quick commands directly, and routes open-ended goals through the agentic harness. Any action that would spend money or submit something is designed to sit behind an explicit human-confirmation gate.`,
    keyFeatures: [
      "Planning harness with retry/replan loop",
      "Pluggable self-registering worker architecture",
      "Discord chat interface with intent routing",
      "Human-confirmation gates on any costly or irreversible action"
    ],
    whyItMatters: "Most 'assistant' bots hardcode a handful of commands. Klaus is a real agentic system — a planner over a uniform tool interface — so capabilities compose and extend rather than pile up as one-offs.",
    featured: true,
    imagePaths: [
      "/images/projects/klaus-1.png"
    ],
    links: [
      { label: "View Code", url: "https://github.com/k21december/Klaus" }
    ],
    workingFeatures: [
      "Outlook inbox reading + priority-scored daily brief",
      "Sending email",
      "Reading and writing Notion agenda items",
      "Assembling a combined daily agenda",
      "Push notifications to Discord and phone (ntfy)"
    ],
    plannedFeatures: [
      "General web automation (browser-driving)",
      "Food ordering / Uber Eats",
      "Automated project generation / scaffolding",
      "Automated job-application submission",
      "All behind human-confirmation gates"
    ]
  },
  {
    title: "Vouch",
    slug: "vouch",
    shortTagline: "A two-sided marketplace connecting job seekers with employee referrers through algorithmic matching.",
    category: "Software",
    status: "In Progress",
    techStack: ["React", "Next.js", "Supabase", "TypeScript", "REST APIs", "Algorithmic Ranking"],
    shortSummary: "A referral marketplace that makes referral access systematic and merit-based through algorithmic matching and reputation signals.",
    fullExplanation: `Vouch is a two-sided marketplace connecting job seekers with employee referrers at companies they want to work at. The core problem it solves is that referrals are the most effective way to get hired, but access to referrers is unequal and often depends on existing network privilege. Vouch makes referral access systematic and merit-based.

The platform uses an algorithmic matching engine that scores candidate-referrer pairs based on professional fit, role alignment, user preferences, and reputation signals — surfacing the highest-value connections for both sides. The full-stack architecture handles onboarding, authentication, profile management, and the end-to-end referral workflow.

Over 100 user interviews were conducted to validate the core problem and refine the product direction, with each round of feedback directly informing feature prioritization. During early testing, the platform attracted 200+ users, validating demand for a systematic referral marketplace. The matching algorithm is the technical core of the product, balancing multiple competing signals to produce rankings that feel fair and relevant to both candidates and referrers.`,
    keyFeatures: [
      "Algorithmic matching engine for candidate-referrer pairing",
      "Reputation signal integration",
      "Full-stack referral workflow",
      "200+ users during early testing",
      "100+ user interviews informing product direction",
      "Authentication and profile management"
    ],
    whyItMatters: "Referrals are the most effective way to get hired, but access is unequal. Vouch makes referral access systematic and merit-based through algorithmic matching.",
    featured: true,
    imagePaths: [
      "/images/projects/vouch-1.png"
    ],
    links: [
      { label: "Live Site", url: "https://vercel.com/k21decembers-projects/vouch" }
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
    featured: true,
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
    ],
    links: [
      { label: "View Code", url: "https://github.com/k21december" }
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
  },
  {
    title: "Autonomous Rover",
    slug: "rover-project",
    shortTagline: "A ground robotics platform with ESP32-based motor control, ultrasonic sensing, and power architecture engineering.",
    category: "Hardware",
    status: "Built",
    techStack: ["ESP32", "C++", "PWM Motor Drivers", "DC Motor Control", "Ultrasonic Sensing", "Oscilloscope Debugging"],
    shortSummary: "An embedded control platform integrating four DC motors, ultrasonic obstacle detection, and hardened power architecture for reliable operation under motor load.",
    fullExplanation: `The rover is a ground robotics platform built around the ESP32 microcontroller, integrating four DC motors, PWM motor drivers, and ultrasonic sensors for obstacle detection and avoidance.

The power architecture was a central design challenge — motor loads create significant voltage spikes and EMI that corrupt sensor readings and destabilize control logic. The solution involved separating the power rails for motors and electronics, adding decoupling capacitors at key points, and optimizing the grounding layout to suppress noise. Debugging this required extensive oscilloscope work to trace interference back to its source and verify fixes in real operating conditions.

The result is a system that operates reliably under motor load, demonstrating how hardware reliability engineering is as important as software logic in real embedded systems. The rover serves as a platform for testing embedded control architectures, sensor integration patterns, and power management strategies under real physical constraints.`,
    keyFeatures: [
      "Four DC motor drive system with PWM control",
      "Ultrasonic obstacle detection and avoidance",
      "Separated power rails for EMI mitigation",
      "Oscilloscope-verified power architecture",
      "Decoupling optimization under motor load"
    ],
    whyItMatters: "Hardware reliability engineering is as important as software logic in real embedded systems. This rover demonstrates how power architecture and EMI mitigation determine whether a system works under real physical constraints.",
    featured: true,
    imagePaths: [
      "/images/projects/rover.png"
    ]
  },
  {
    title: "Kalshi Prediction Market Model",
    slug: "kalshi-prediction-model",
    shortTagline: "A systematic research pipeline for prediction markets — from hypothesis testing to a live-deployed state-space forecasting model.",
    category: "Software",
    status: "Built",
    techStack: ["Python", "State-Space Modeling", "Probabilistic Forecasting", "NumPy", "Pandas", "Backtesting", "Live Trading"],
    shortSummary: "A prediction-market research system that systematically rejected multiple market-inefficiency hypotheses before deploying a sentiment-driven state-space model that beat market-implied probabilities out of sample.",
    fullExplanation: `This is a systematic research effort on regulated prediction markets (Kalshi and Polymarket), where contracts resolve on real-world events. I built an end-to-end trading stack in Python — a live WebSocket order-book pipeline, model-based pricing engines, a signal layer, and fractional-Kelly position sizing — on top of a reusable backtesting and calibration framework.

The work began as a disciplined null-result study. I formulated five distinct market-inefficiency hypotheses across sports, weather, and cross-venue markets, stress-tested each one, and rejected all five — empirically confirming that these markets are efficient at retail-accessible granularity. That documented null result, rather than an overfit backtest, is what separated genuine signal from noise before any capital was committed.
Political markets turned out to be the structural exception. I built a sentiment-driven state-space model that aggregates public sentiment into a nowcast probability estimate, then takes a position only when the market price diverges from that estimate past a calibrated threshold. I deployed it live across multiple international political markets with position sizing scaled to realized P&L; out of sample, its predictions beat market-implied probabilities. Everything was evaluated with rolling backtests, calibration curves, and Brier-score scoring, with per-contract fee gates ensuring only net-of-cost edges were ever traded.`,
    keyFeatures: [
      "End-to-end Python trading stack: live WebSocket order book, pricing engines, signal layer, fractional-Kelly sizing",
      "Systematic null-result study: five inefficiency hypotheses tested and rejected",
      "Sentiment-driven state-space model with calibrated divergence threshold",
      "Live out-of-sample deployment across multiple political markets",
      "Rolling backtests, calibration curves, and Brier-score evaluation with fee gates"
    ],
    whyItMatters: "The signal of skill here isn't a P&L number — it's the rigor: systematically rejecting hypotheses, validating out of sample, and only trading a calibrated, net-of-cost edge.",
    featured: false,
    imagePaths: [
      "/images/projects/kalshi-2.png"
    ]
  },
  {
    title: "Autonomous Drone Navigation System",
    slug: "autonomous-drone-navigation",
    shortTagline: "A GPS/IMU sensor fusion pipeline with Kalman filtering and 50+ Hz PID control for autonomous flight.",
    category: "Hardware",
    status: "In Progress",
    techStack: ["C++", "GPS Module", "IMU", "Kalman Filtering", "PID Control", "Embedded Real-Time Systems", "Sensor Fusion"],
    shortSummary: "A full autonomous navigation system using Kalman-filtered GPS/IMU fusion and PID stabilization achieving under 5% positional drift.",
    fullExplanation: `This project is a full autonomous navigation system built from the ground up on embedded hardware. The core is a GPS and IMU sensor fusion pipeline implemented in C++ that combines high-frequency inertial data from the IMU with absolute position fixes from GPS using a Kalman filter — the same mathematical framework used in aerospace guidance systems.

The Kalman filter optimally weights each sensor based on its noise characteristics, producing a state estimate more accurate than either sensor alone. On top of this, a PID control loop running at 50+ Hz provides closed-loop flight stabilization, continuously correcting position and attitude errors in real time.

Tuning the PID gains required extensive empirical testing — balancing responsiveness against stability to achieve under 5% positional drift during autonomous waypoint navigation. The entire system runs on embedded hardware with hard real-time constraints, where timing errors translate directly into physical instability.

This project bridges control theory, signal processing, embedded firmware, and real hardware integration into a single working system.`,
    keyFeatures: [
      "GPS/IMU Kalman filter sensor fusion",
      "50+ Hz PID control loop",
      "Under 5% positional drift",
      "Hard real-time embedded constraints",
      "Empirically tuned flight stabilization"
    ],
    whyItMatters: "Autonomous flight demands that control theory, signal processing, and embedded firmware all work together under hard real-time constraints where timing errors become physical instability.",
    featured: false,
    imagePaths: [
      "/images/projects/drone.png"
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
