import { Project } from "@/types/portfolio";

export const projects: Project[] = [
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

Over 100 user interviews were conducted to validate the core problem and refine the product direction, with each round of feedback directly informing feature prioritization. The matching algorithm is the technical core of the product, balancing multiple competing signals to produce rankings that feel fair and relevant to both candidates and referrers.`,
    keyFeatures: [
      "Algorithmic matching engine for candidate-referrer pairing",
      "Reputation signal integration",
      "Full-stack referral workflow",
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
    shortSummary: "A state-space modeling system estimating biological age from 50+ biomarker channels across 950+ patient visits with normalized RMSE under 0.09.",
    fullExplanation: `This research project develops a state-space modeling system for estimating biological age from longitudinal clinical and cytokine data. The core challenge is that biological aging is a latent process — it cannot be observed directly, only inferred from measurable biomarkers that are noisy, irregularly sampled, and high dimensional.

The solution is a dual-state Kalman filter architecture that separates slow biological aging dynamics from fast immune system fluctuations, modeling them as coupled processes through the prediction equation. This allows the system to track long-term aging trajectories while remaining responsive to short-term physiological changes.

The data pipeline processes 50+ biomarker channels per subject across 950+ patient visits, handling temporal alignment across irregular sampling intervals — a significant engineering challenge when observations don't arrive on a fixed schedule. The model achieves normalized RMSE under 0.09 with temporal autocorrelation of ρ ≈ 0.97, meaning predictions are both accurate and temporally consistent.

The statistical techniques used here — Kalman filtering, particle filtering, noise covariance tuning — are the same mathematical foundations used in aerospace navigation, robotics, and financial modeling.`,
    keyFeatures: [
      "Dual-state Kalman filter architecture",
      "50+ biomarker channel processing",
      "950+ patient visit data pipeline",
      "normalized RMSE under 0.09",
      "Temporal autocorrelation ρ ≈ 0.97"
    ],
    whyItMatters: "Biological aging is a latent process that can only be inferred from noisy biomarkers. This model uses aerospace-grade statistical techniques to track aging trajectories with sub-0.1-year accuracy.",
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
    shortTagline: "A probabilistic forecasting system that generated $10,000+ in profit trading regulated prediction markets.",
    category: "Software",
    status: "Built",
    techStack: ["Python", "State-Space Modeling", "Probabilistic Forecasting", "NumPy", "Pandas", "Backtesting", "Live Trading"],
    shortSummary: "A state-space forecasting system processing 10,000+ daily data points to identify edge in prediction markets, generating over $10,000 in live profit.",
    fullExplanation: `This is a probabilistic forecasting system built to trade on Kalshi, a regulated prediction market platform where contracts resolve based on real-world events. The model uses state-space methods to estimate the true probability of each event and compares that estimate against the market price — trading when the model identifies a significant edge.

The data pipeline processes 10,000+ data points per day for real-time model updates, with signals extracted, cleaned, and fed into the forecasting engine continuously. The backtesting framework evaluates model performance across historical events before any capital is deployed, using cross-validation and calibration analysis to verify that predicted probabilities are accurate.

The system generated over $10,000 in profit through live deployment, validating both the model's edge and the execution discipline required to realize it. The project sits at the intersection of statistical modeling, signal processing, and systematic trading — demonstrating that rigorous quantitative methods can extract consistent edge from complex real-world probability distributions.`,
    keyFeatures: [
      "State-space probability estimation",
      "10,000+ daily data point pipeline",
      "Backtesting with cross-validation",
      "Calibration analysis for probability accuracy",
      "$10,000+ live trading profit"
    ],
    whyItMatters: "Rigorous quantitative methods can extract consistent edge from complex real-world probability distributions. This system proved it with live capital deployment.",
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
