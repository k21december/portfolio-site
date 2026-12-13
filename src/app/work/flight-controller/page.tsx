import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import katex from "katex";
import "katex/dist/katex.min.css";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { getProjectBySlug } from "@/data/projects";

const project = getProjectBySlug("flight-controller")!;
const IMG = "/images/projects/flight-controller";
const REPO = "https://github.com/k21december/flight-controller";

export const metadata: Metadata = {
  title: `${project.title} | Portfolio`,
  description: project.shortSummary,
};

// Rendered at build time; the page ships KaTeX's CSS and fonts, no KaTeX JS.
function Tex({ children, block = false }: { children: string; block?: boolean }) {
  const html = katex.renderToString(children, { displayMode: block, throwOnError: true, output: "html" });
  return <span className={block ? "block overflow-x-auto py-1" : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
}

type Eq = { tex: string; note: React.ReactNode };

const math: { title: string; source: string; intro?: React.ReactNode; eqs: Eq[] }[] = [
  {
    title: "Nominal state and kinematics",
    source: "src/ekf.cpp: ekfPropagateNominal, Quat::integrateRate",
    intro: "Body frame is FRD, navigation frame is local NED, and q rotates body to NED. Accel and gyro readings are written with a tilde.",
    eqs: [
      {
        tex: String.raw`\mathbf{x} = \big(\mathbf{p},\ \mathbf{v},\ \mathbf{q},\ \mathbf{b}_a,\ \mathbf{b}_g\big)`,
        note: "The filter carries position, velocity, attitude quaternion and the two sensor biases as its full-size state.",
      },
      {
        tex: String.raw`\mathbf{a}^n = R(\mathbf{q})\,(\tilde{\mathbf{a}} - \mathbf{b}_a) + \begin{bmatrix}0\\0\\g\end{bmatrix}`,
        note: "Bias-corrected specific force is rotated into NED and gravity is added back, since an accelerometer at rest reads −g along body z.",
      },
      {
        tex: String.raw`\mathbf{p} \leftarrow \mathbf{p} + \mathbf{v}\,\Delta t + \tfrac12\,\mathbf{a}^n \Delta t^2, \qquad \mathbf{v} \leftarrow \mathbf{v} + \mathbf{a}^n \Delta t`,
        note: "Position and velocity integrate that acceleration over one IMU step.",
      },
      {
        tex: String.raw`\mathbf{q} \leftarrow \mathbf{q} \otimes \begin{bmatrix}\cos(\tfrac12\|\boldsymbol\omega\|\Delta t)\\ \dfrac{\boldsymbol\omega}{\|\boldsymbol\omega\|}\sin(\tfrac12\|\boldsymbol\omega\|\Delta t)\end{bmatrix}, \qquad \boldsymbol\omega = \tilde{\boldsymbol\omega} - \mathbf{b}_g`,
        note: "Attitude rotates by the bias-corrected body rate using the exact axis-angle quaternion, then gets renormalized.",
      },
      {
        tex: String.raw`\mathbf{b}_a \leftarrow \mathbf{b}_a, \qquad \mathbf{b}_g \leftarrow \mathbf{b}_g`,
        note: "Biases are modelled as random walks, so the nominal value is simply held between updates.",
      },
    ],
  },
  {
    title: "Error state and linearized dynamics",
    source: "src/ekf.cpp: ekfTransition",
    eqs: [
      {
        tex: String.raw`\delta\mathbf{x} = \big[\,\delta\mathbf{p}\ \ \delta\mathbf{v}\ \ \delta\boldsymbol\theta\ \ \delta\mathbf{b}_a\ \ \delta\mathbf{b}_g\,\big]^\top \in \mathbb{R}^{15}`,
        note: "The covariance lives on a small error vector, with attitude error as a 3-vector rotation instead of a 4-component quaternion.",
      },
      {
        tex: String.raw`\begin{aligned}
\delta\dot{\mathbf{p}} &= \delta\mathbf{v} \\
\delta\dot{\mathbf{v}} &= -R\,[\mathbf{a}]_\times\,\delta\boldsymbol\theta \;-\; R\,\delta\mathbf{b}_a \\
\delta\dot{\boldsymbol\theta} &= -[\boldsymbol\omega]_\times\,\delta\boldsymbol\theta \;-\; \delta\mathbf{b}_g \\
\delta\dot{\mathbf{b}}_a &= \mathbf{0}, \quad \delta\dot{\mathbf{b}}_g = \mathbf{0}
\end{aligned} \qquad \mathbf{a} = \tilde{\mathbf{a}} - \mathbf{b}_a`,
        note: "Each line is one block of the Jacobian; the code builds them with setBlock in exactly this order.",
      },
      {
        tex: String.raw`-R\,[\mathbf{a}]_\times\,\delta\boldsymbol\theta`,
        note: (
          <>
            An attitude error tilts the measured specific force, which shows up as a velocity error. It is the only path from attitude to
            GPS position, and in hover <Tex>{String.raw`\mathbf{a}`}</Tex> is parallel to gravity, so a yaw error has no effect. That is why yaw and the
            z-gyro bias stay unobservable without a magnetometer.
          </>
        ),
      },
      {
        tex: String.raw`A = \begin{bmatrix}
0 & I & 0 & 0 & 0\\
0 & 0 & -R[\mathbf{a}]_\times & -R & 0\\
0 & 0 & -[\boldsymbol\omega]_\times & 0 & -I\\
0 & 0 & 0 & 0 & 0\\
0 & 0 & 0 & 0 & 0
\end{bmatrix}`,
        note: "The same equations as a 15×15 matrix of 3×3 blocks.",
      },
    ],
  },
  {
    title: "Discretization and process noise",
    source: "src/ekf.cpp: ekfTransition, ErrorStateEkf::predict; include/fc/config.hpp",
    eqs: [
      {
        tex: String.raw`F \approx I + A\,\Delta t`,
        note: "First-order discretization, evaluated at the state before the step (the code builds F before propagating the nominal state).",
      },
      {
        tex: String.raw`P \leftarrow F P F^\top + Q`,
        note: "Uncertainty is carried forward through the linearized dynamics, then process noise is added.",
      },
      {
        tex: String.raw`Q = \operatorname{diag}\!\big(\,0,\ \ \sigma_a^2\Delta t\,I,\ \ \sigma_g^2\Delta t\,I,\ \ \sigma_{b_a}^2\Delta t\,I,\ \ \sigma_{b_g}^2\Delta t\,I\,\big)`,
        note: (
          <>
            Continuous noise densities times <Tex>{String.raw`\Delta t`}</Tex> on velocity, attitude and the bias walks; accel noise is isotropic, so{" "}
            <Tex>{String.raw`RQ_aR^\top = Q_a`}</Tex>. Values: <Tex>{String.raw`\sigma_a = 0.01`}</Tex>, <Tex>{String.raw`\sigma_g = 5\times10^{-4}`}</Tex>,{" "}
            <Tex>{String.raw`\sigma_{b_a} = 10^{-3}`}</Tex>, <Tex>{String.raw`\sigma_{b_g} = 10^{-5}`}</Tex>, tuned against the simulator&apos;s noise model.
          </>
        ),
      },
    ],
  },
  {
    title: "GPS update",
    source: "src/ekf.cpp: ErrorStateEkf::updatePosition",
    eqs: [
      {
        tex: String.raw`\mathbf{z} = \mathbf{p}_{\text{GPS}}^{\,n}, \qquad H = \begin{bmatrix} I_3 & 0 & 0 & 0 & 0 \end{bmatrix}, \qquad R_{\text{GPS}} = \operatorname{diag}(\sigma_{ne}^2,\ \sigma_{ne}^2,\ \sigma_d^2)`,
        note: (
          <>
            GPS measures position only (converted from lat/lon/alt to NED around the first fix), with <Tex>{String.raw`\sigma_{ne} = 1.2`}</Tex> m and{" "}
            <Tex>{String.raw`\sigma_d = 2.5`}</Tex> m.
          </>
        ),
      },
      {
        tex: String.raw`\mathbf{y} = \mathbf{z} - \mathbf{p}, \qquad S = H P H^\top + R_{\text{GPS}} = P_{pp} + R_{\text{GPS}}`,
        note: "Because H just picks out position, S is the top-left 3×3 block of P plus the GPS noise, and the code never forms H explicitly.",
      },
      {
        tex: String.raw`K = P H^\top S^{-1}, \qquad \delta\mathbf{x} = K\,\mathbf{y}`,
        note: "The gain spreads the position innovation across all 15 error states through their cross-covariances, which is how GPS corrects attitude and biases.",
      },
      {
        tex: String.raw`P \leftarrow (I - KH)\,P\,(I - KH)^\top + K R_{\text{GPS}} K^\top, \qquad P \leftarrow \tfrac12\,(P + P^\top)`,
        note: "Joseph form keeps P symmetric positive-definite in single-precision float, and the explicit symmetrize removes any rounding drift.",
      },
    ],
  },
  {
    title: "Innovation gate",
    source: "src/ekf.cpp: updatePosition; include/fc/config.hpp: gate_chi2",
    eqs: [
      {
        tex: String.raw`d^2 = \mathbf{y}^\top S^{-1}\,\mathbf{y}, \qquad \text{reject if } d^2 > 16.27 = \chi^2_{3}(0.999)`,
        note: (
          <>
            If the filter is consistent, the squared Mahalanobis distance of a 3-D innovation follows a chi-square with 3 degrees of freedom, so
            this rejects 1 in 1000 good fixes. The 99 % point (11.34) was tried first and rejected two good sim fixes, costing 1.6 m of altitude.
            A fixed metre threshold would ignore how uncertain the filter currently is.
          </>
        ),
      },
    ],
  },
  {
    title: "Error injection and reset",
    source: "src/ekf.cpp: ekfInject",
    eqs: [
      {
        tex: String.raw`\mathbf{p} \leftarrow \mathbf{p} + \delta\mathbf{p}, \quad \mathbf{v} \leftarrow \mathbf{v} + \delta\mathbf{v}, \quad \mathbf{b}_a \leftarrow \mathbf{b}_a + \delta\mathbf{b}_a, \quad \mathbf{b}_g \leftarrow \mathbf{b}_g + \delta\mathbf{b}_g`,
        note: "Vector parts of the correction are added directly.",
      },
      {
        tex: String.raw`\mathbf{q} \leftarrow \frac{\mathbf{q} \otimes \delta\mathbf{q}}{\|\mathbf{q} \otimes \delta\mathbf{q}\|}, \qquad \delta\mathbf{q}(\delta\boldsymbol\theta) = \begin{bmatrix} 1 \\ \tfrac12\,\delta\boldsymbol\theta \end{bmatrix}`,
        note: "The attitude correction is applied as a small local rotation on the right, and normalizing absorbs the second-order term.",
      },
      {
        tex: String.raw`\delta\mathbf{x} \leftarrow \mathbf{0}, \qquad P \leftarrow G P G^\top \approx P, \quad G = I - [\tfrac12\delta\boldsymbol\theta]_\times \approx I`,
        note: "After injection the error is zero again; the reset Jacobian is taken as identity because δθ is a few milliradians per fix.",
      },
    ],
  },
  {
    title: "Cascade controller",
    source: "src/controller.cpp: Pilot::step, desiredAttitude, attitudeError; src/pid.cpp",
    intro: (
      <>
        Every loop below is the same PID block, with output clamping, integrator clamping and a low-pass filtered derivative:{" "}
        <Tex>{String.raw`u = \operatorname{clamp}(k_p e + k_i \!\int\! e\,dt + k_d \dot e_f)`}</Tex>.
      </>
    ),
    eqs: [
      {
        tex: String.raw`\mathbf{v}_{\text{cmd}} = \operatorname{clamp}\!\big(\mathbf{v}_{sp} + \mathrm{PID}_{pos}(\mathbf{p}_{sp} - \hat{\mathbf{p}}),\ \pm 1.6\ \text{m/s}\big)`,
        note: "The position loop adds a correction to the setpoint's feedforward velocity, per axis.",
      },
      {
        tex: String.raw`\mathbf{a}_{\text{cmd}} = \mathrm{PID}_{vel}(\mathbf{v}_{\text{cmd}} - \hat{\mathbf{v}}), \qquad \|\mathbf{a}_{h}\| \le g\tan 12^\circ, \qquad a_d \in [-2.0,\ 1.5]\ \text{m/s}^2`,
        note: "The velocity loop asks for an acceleration, with the horizontal part scaled to a 12° tilt limit and climb and descent clamped separately (NED down is positive).",
      },
      {
        tex: String.raw`\mathbf{f} = \mathbf{a}_{\text{cmd}} - \begin{bmatrix}0\\0\\g\end{bmatrix}, \qquad T = \operatorname{clamp}\!\big(m\,\|\mathbf{f}\|,\ 0,\ 0.98\cdot 4\,T_{max}\big)`,
        note: "Thrust is mass times the specific force the vehicle must produce, capped at 98 % of the four motors' maximum.",
      },
      {
        tex: String.raw`\mathbf{z}_b = -\frac{\mathbf{f}}{\|\mathbf{f}\|}, \qquad \mathbf{x}_b \propto \mathbf{x}_\psi - \mathbf{z}_b\,(\mathbf{x}_\psi \cdot \mathbf{z}_b), \qquad \mathbf{y}_b = \mathbf{z}_b \times \mathbf{x}_b, \qquad R_{des} = [\,\mathbf{x}_b\ \ \mathbf{y}_b\ \ \mathbf{z}_b\,]`,
        note: (
          <>
            The body z axis (down in FRD) is pointed against the required force, the nose is the yaw heading{" "}
            <Tex>{String.raw`\mathbf{x}_\psi = (\cos\psi, \sin\psi, 0)`}</Tex> projected perpendicular to it, and the resulting rotation matrix
            is converted to the target quaternion.
          </>
        ),
      },
      {
        tex: String.raw`\mathbf{q}_e = \hat{\mathbf{q}}^{*} \otimes \mathbf{q}_{des}, \qquad \mathbf{e}_{att} = 2\,\operatorname{sign}(q_{e,w})\,\mathbf{q}_{e,xyz}`,
        note: "Attitude error is the small rotation from the estimate to the target in body axes, with the sign chosen so it takes the short way round.",
      },
      {
        tex: String.raw`\boldsymbol\omega_{sp} = \operatorname{clamp}(K_{att}\,\mathbf{e}_{att},\ \pm 3\ \text{rad/s}), \qquad \boldsymbol\tau = \mathrm{PID}_{rate}(\boldsymbol\omega_{sp} - \hat{\boldsymbol\omega}), \quad \hat{\boldsymbol\omega} = \tilde{\boldsymbol\omega} - \mathbf{b}_g`,
        note: "A proportional attitude loop sets body rates, and the innermost rate PID turns rate error into torque using the bias-corrected gyro.",
      },
    ],
  },
  {
    title: "X-quad mixer",
    source: "src/mixer.cpp: mixMotors, wrenchFromThrust",
    eqs: [
      {
        tex: String.raw`\begin{bmatrix} T \\ \tau_x \\ \tau_y \\ \tau_z \end{bmatrix} =
\begin{bmatrix} 1 & 1 & 1 & 1 \\ -d & -d & d & d \\ d & -d & -d & d \\ k_q & -k_q & k_q & -k_q \end{bmatrix}
\begin{bmatrix} T_0 \\ T_1 \\ T_2 \\ T_3 \end{bmatrix}`,
        note: "Motors 0–3 are front-right, rear-right, rear-left, front-left; roll and pitch come from the arm lever d = 0.09 m and yaw from the reaction-torque lever k_q = 0.018 m, with diagonal motors spinning the same way.",
      },
      {
        tex: String.raw`T_i = \tfrac{T}{4} + s_{x,i}\,\frac{\tau_x}{4d} + s_{y,i}\,\frac{\tau_y}{4d} + s_{z,i}\,\frac{\tau_z}{4k_q}, \qquad u_i = \operatorname{clamp}\!\Big(\frac{T_i}{T_{max}},\,0,\,1\Big)`,
        note: (
          <>
            The mixer is the closed-form inverse of that matrix, with signs <Tex>{String.raw`s_x = (-,-,+,+)`}</Tex>,{" "}
            <Tex>{String.raw`s_y = (+,-,-,+)`}</Tex>, <Tex>{String.raw`s_z = (+,-,+,-)`}</Tex>, and each motor command is normalized to 0–1 for PWM.
          </>
        ),
      },
    ],
  },
];

const metrics: [string, string, string][] = [
  ["Fused position RMS vs truth at GPS epochs", "rms_pos_fused_at_gps_m", "0.955 m"],
  ["Raw GPS RMS vs truth, same epochs, outlier excluded", "rms_pos_raw_gps_m", "3.124 m"],
  ["Fused position RMS during the 15 s dropout", "rms_pos_fused_dropout_m", "2.353 m"],
  ["Max fused position error during the dropout", "max_pos_fused_dropout_m", "4.358 m"],
  ["Tracking RMS, truth vs waypoint, whole run", "rms_track_m", "1.673 m"],
  ["Tracking RMS while GPS is available", "rms_track_with_gps_m", "1.287 m"],
  ["Tracking RMS before the dropout", "rms_track_before_dropout_m", "1.044 m"],
  ["Tracking RMS during the dropout", "rms_track_dropout_m", "2.495 m"],
  ["Minimum altitude", "min_altitude_m", "5.150 m"],
  ["GPS fixes accepted / rejected", "gps_accepted, gps_rejected", "223 / 1"],
  ["Injected outliers rejected", "outliers_rejected", "1"],
];

// Board numbers from hardware/DESIGN_REVIEW.md, frame numbers from mechanical/revb-report.json (autonomous-drone repo, branch rev-b).
const revB: [string, string, string][] = [
  ["Board outline", "36 × 36 mm, 2 layers", "Edge_Cuts Gerber"],
  ["Mounting", "30.5 × 30.5 mm M3 stack, four 3.2 mm holes", "KiCad, Onshape"],
  ["GPS", "Off-board on the mast, JST-GH 6-pin", "schematic"],
  ["ERC / DRC", "0 errors, 0 unconnected", "kicad-cli"],
  ["Routing", "Freerouting 2.6.0, 50 vias", "autoroute.py"],
  ["Wheelbase", "150 mm (75 mm arms), 3-inch props", "Onshape"],
  ["Motor pattern", "9 × 9 mm M2 (EMAX 1404)", "Onshape"],
  ["All-up weight", "233.6 g (117.0 g estimated)", "revb-report.json"],
  ["Thrust-to-weight", "4.19 (4 × 245 gf, 2S bench)", "revb-report.json"],
];

const limitations = [
  "Nothing has run on hardware. No GPIO, SPI, UART, PWM or loop timing has been measured.",
  "There are no flight logs. Noise densities and PID gains were set against the simulator's own noise model and plant.",
  "The PCB is autorouted. DRC is clean, but nobody has reviewed the copper by eye.",
  "The frame is CAD only. 117.0 g of the 233.6 g all-up weight is estimates, and 245 gf per motor is EMAX's static 2S bench figure, so the real T/W will be below 4.19.",
  "The simulator still models 4.2 N per motor (thrust_max_n), above the 2.40 N a 1404 makes on 2S. It was left unchanged because it would shift every sim metric on this page.",
  "There is no magnetometer, so yaw and the z-gyro bias drift in hover. At rest, horizontal accel bias and roll/pitch error look alike to GPS, and the filter only separates them during manoeuvres.",
  "The GPS measurement noise is a fixed config value, not the receiver's reported hAcc/vAcc.",
  "The plant treats thrust as linear in command and ignores propeller aerodynamics.",
  "The replay format carries flightStep inputs only. There's no logger on the firmware side yet that writes it.",
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-semibold tracking-tight mb-6 scroll-mt-28">
      {children}
    </h2>
  );
}

function Figure({ src, alt, caption, light = false, ratio = "aspect-[16/10]" }: { src: string; alt: string; caption: string; light?: boolean; ratio?: string }) {
  return (
    <figure className="space-y-3">
      <div className={`relative ${ratio} w-full rounded-2xl overflow-hidden border border-white/10 ${light ? "bg-neutral-100" : "bg-white/5"}`}>
        <Image src={src} alt={alt} fill className={light ? "object-contain p-4" : "object-contain"} sizes="(min-width: 896px) 896px, 100vw" />
      </div>
      <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

const P = "text-lg text-muted-foreground leading-relaxed";
const code = "font-mono text-[0.9em] text-foreground/80";

export default function FlightControllerPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-6 max-w-4xl pt-32 pb-24">
        <Link href="/work" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to work
        </Link>

        <div className="space-y-6 mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="secondary" className="bg-white/10 text-foreground border-none px-3 py-1 text-sm font-medium">
              {project.category}
            </Badge>
            <Badge variant="secondary" className="bg-white/5 text-muted-foreground border-none px-3 py-1 text-sm font-medium">
              {project.status}
            </Badge>
          </div>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-foreground leading-[1.1]">{project.title}</h1>
          <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-3xl">{project.shortTagline}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="text-sm font-medium text-foreground bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                {tech}
              </span>
            ))}
            <Link href={REPO} target="_blank" className="text-sm font-medium text-foreground hover:bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 inline-flex items-center gap-1.5">
              View code <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full bg-white/5 rounded-3xl overflow-hidden mb-16 border border-white/10">
          <Image src={`${IMG}/board-revb-top.png`} alt="KiCad 3D render of the routed 36 × 36 mm Rev B flight-controller board, top view" fill className="object-contain p-4" priority sizes="(min-width: 896px) 896px, 100vw" />
        </div>

        <div className="space-y-20">
          <section>
            <H2 id="overview">Overview</H2>
            <p className={P}>
              A quadcopter flight controller designed end to end: C++17 firmware for an ESP32-S3 with a 15-state error-state EKF that fuses an
              ICM-42688-P IMU with a u-blox M8N-class GPS, a cascaded PID controller and X-quad mixer, a desktop software-in-the-loop simulator that
              runs the same <code className={code}>flightStep</code> function the firmware calls, a routed two-layer 36 × 36 mm KiCad 9 board
              (Rev B) on the standard 30.5 × 30.5 mm M3 stack, and a 3-inch Onshape frame for it. The
              simulator can record every sensor input and replay it with byte-identical output, and one script runs the build, tests, sim, firmware
              compile, ERC and DRC.
            </p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base text-muted-foreground">
              <span className="font-medium text-foreground">Status:</span>{" "}verified in simulation and by KiCad&apos;s ERC/DRC only. Nothing has flown,
              no firmware has been flashed, and no board has been fabricated or ordered. Every number on this page comes from the desktop simulator,
              unit tests or KiCad&apos;s checkers.
            </div>
          </section>

          <section>
            <H2 id="rev-b">Rev B at a glance</H2>
            <p className={`${P} mb-4`}>
              Rev B shrinks the board from Rev A&apos;s 84 × 124 mm to fit the standard 30.5 mm stack, so a 4-in-1 ESC and an off-the-shelf frame
              bolt straight on. The GPS moved off the board to a module on the frame&apos;s mast: a NEO module, U.FL and 50 Ω line don&apos;t fit
              on 36 × 36 mm, and the antenna hears the sky better 65 mm above the top plate, away from motor wires and the ESP32&apos;s radio. It
              plugs into a latching JST-GH 6-pin in the Pixhawk pin order that mast modules already use.
            </p>
            <p className={`${P} mb-8`}>
              The frame was rebuilt around it: 75 mm arms, a 9 × 9 mm M2 pattern for EMAX ECO Micro 1404 motors, and plates drilled for the
              same stack. Thrust-to-weight is 4 × 245 gf (EMAX&apos;s 2S bench figure) over the 233.6 g all-up weight, so T/W = 4.19. Rev A
              stays in git history as the previous revision.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-foreground/60 uppercase tracking-wider text-xs">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Item</th>
                    <th className="px-4 py-3 font-semibold">Rev B</th>
                    <th className="px-4 py-3 font-semibold hidden sm:table-cell">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {revB.map(([label, value, source]) => (
                    <tr key={label}>
                      <td className="px-4 py-3 text-muted-foreground">{label}</td>
                      <td className="px-4 py-3 text-foreground">{value}</td>
                      <td className="px-4 py-3 font-mono text-xs text-foreground/50 hidden sm:table-cell">{source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <H2 id="visuals">Board, frame, schematic and architecture</H2>
            <div className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Figure src={`${IMG}/board-revb-top.png`} alt="KiCad 3D render of the Rev B board, top" caption="Top (kicad-cli pcb render). 36 × 36 mm. ESP32-S3 module with its antenna at the top edge, GPS connector J3 at left, ESC connector J4 at right, M3 stack holes in the corners." ratio="aspect-square" />
                <Figure src={`${IMG}/board-revb-bottom.png`} alt="KiCad 3D render of the Rev B board, bottom" caption="Bottom. IMU (U2) near the board centre, 3.3 V buck and diode-OR, USB-C at the bottom edge." ratio="aspect-square" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Figure src={`${IMG}/copper-revb-front.svg`} alt="Front copper layer" caption="Front copper (F.Cu). GND is poured on both sides; the antenna and M3 holes have copper keepouts." light ratio="aspect-square" />
                <Figure src={`${IMG}/copper-revb-back.svg`} alt="Back copper layer, seen from the top" caption="Back copper (B.Cu), seen through the board from the top (not mirrored)." light ratio="aspect-square" />
              </div>
              <figure className="space-y-3">
                <a href={`${IMG}/schematic-revb.png`} target="_blank" className="block relative aspect-[297/210] w-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-100">
                  <Image src={`${IMG}/schematic-revb.png`} alt="Rev B schematic" fill className="object-contain" sizes="(min-width: 896px) 896px, 100vw" />
                </a>
                <figcaption className="text-sm text-muted-foreground">Rev B schematic (click for full size). ERC: 0 errors, 0 warnings.</figcaption>
              </figure>
              <Figure src={`${IMG}/frame-revb-iso.png`} alt="Onshape render of the Rev B 3-inch frame with the GPS mast" caption="Rev B frame (Onshape, rendered from the measured solids). 150 mm wheelbase, 56 × 56 mm top plate on the 30.5 mm stack, 9 × 9 mm motor mounts, GPS pad 65 mm above the top plate." light ratio="aspect-[4/3]" />
              <figure className="space-y-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  {/* eslint-disable-next-line @next/next/no-img-element -- intrinsic-size SVG, nothing to optimize */}
                  <img src={`${IMG}/architecture.svg`} alt="Firmware architecture: IMU and GPS feed flightStep, which runs the EKF, pilot and mixer" className="w-full h-auto" />
                </div>
                <figcaption className="text-sm text-muted-foreground">
                  Firmware data flow, rendered from the mermaid diagram in the repo README. The ESP32 loop and the simulator both call{" "}
                  <code className={code}>fc::flightStep</code>, so the sim exercises the code that would run on the board.
                </figcaption>
              </figure>
              <Figure src={`${IMG}/sim-flight-path.png`} alt="Top-down flight path: truth, EKF estimate and GPS fixes" caption="From fc_sim --record. Truth (white), EKF estimate at every step (blue) and accepted GPS fixes (orange) over the 60 s scenario." ratio="aspect-[7/6]" />
              <Figure src={`${IMG}/sim-position-error.png`} alt="Position error over time with the GPS dropout shaded" caption="Estimate error stays under about 2 m with GPS, grows to about 4 m during the 15 s dropout as the filter dead-reckons on the IMU, and snaps back when fixes return. The 100 m outlier at t = 10 s was rejected by the gate." ratio="aspect-[9/4.4]" />
            </div>
          </section>

          <section>
            <H2 id="math">The math</H2>
            <p className={`${P} mb-10`}>
              Every equation here is transcribed from the code, not from a textbook. Each group names the function it comes from. A unit test (
              <code className={code}>testEkfJacobian</code>) checks the analytic F against central differences of the real predict step.
            </p>
            <div className="space-y-12">
              {math.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
                  <p className="text-sm text-foreground/50 font-mono mt-1 mb-4">{group.source}</p>
                  {group.intro && <p className="text-base text-muted-foreground leading-relaxed mb-4">{group.intro}</p>}
                  <div className="space-y-4">
                    {group.eqs.map((eq, i) => (
                      <div key={i} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                        <div className="text-foreground">
                          <Tex block>{eq.tex}</Tex>
                        </div>
                        <p className="text-base text-muted-foreground leading-relaxed mt-2">{eq.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <H2 id="results">Simulation results</H2>
            <p className={`${P} mb-4`}>
              The scenario is a 60 s closed loop: 1 kHz plant step, 200 Hz IMU, 100 Hz control, 5 Hz GPS. IMU noise is 0.05 m/s² and 0.002 rad/s
              with constant biases; GPS noise is 1.2 m horizontal and 2.5 m vertical. One 100 m north outlier is injected at t = 10 s, and GPS is
              removed from t = 20 s to 35 s. The vehicle hovers at 8 m, then flies a slow horizontal path.
            </p>
            <p className={`${P} mb-8`}>
              The seed is fixed (<code className={code}>0xA5A501</code>), so the run repeats exactly. Plant parameters are a design point, not
              measured on an airframe. These are simulation numbers, not flight results.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-foreground/60 uppercase tracking-wider text-xs">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Metric</th>
                    <th className="px-4 py-3 font-semibold hidden sm:table-cell">metrics.txt key</th>
                    <th className="px-4 py-3 font-semibold text-right">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {metrics.map(([label, key, value]) => (
                    <tr key={key}>
                      <td className="px-4 py-3 text-muted-foreground">{label}</td>
                      <td className="px-4 py-3 font-mono text-xs text-foreground/50 hidden sm:table-cell">{key}</td>
                      <td className="px-4 py-3 text-right font-mono text-foreground tabular-nums">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <H2 id="process">How it was built</H2>
            <div className="space-y-5">
              <p className={P}>
                <span className="text-foreground font-medium">Rev A schematic.</span>{" "}The baseline import had the full schematic and an earlier
                firmware with a linear Kalman position filter and a complementary attitude filter.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">ESKF.</span>{" "}The two filters were replaced with a single 15-state error-state EKF,
                with tests for the Jacobian, bias convergence, covariance growth during dropout, outlier rejection and P health. The sim&apos;s
                regression check requires the max dropout error to beat the old filter&apos;s 15.7 m; it is now 4.4 m.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">Datasheet review, then Rev A.1.</span>{" "}A datasheet review of Rev A found
                 the 3.3 V buck was a TLV62569, rated for 5.5 V input, sitting on a 2S LiPo that reaches 8.4 V. ERC checks
                connectivity, not ratings. Rev A.1 swaps in a 3–17 V TPS62160 behind a Schottky diode-OR of battery and USB, ties the GPS&apos;s
                unused VDD_USB to ground and gives each IMU supply pin its own 100 nF.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">SITL with record/replay.</span>{" "}<code className={code}>fc_sim --record</code> logs
                every <code className={code}>flightStep</code> input and output; <code className={code}>--replay</code> feeds the input log
                through a fresh state. Floats are written with <code className={code}>%.9g</code> and doubles with{" "}
                <code className={code}>%.17g</code>, which round-trip exactly, and a ctest requires the live and replayed outputs to match byte for
                byte.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">Rev A ERC/DRC, autoroute, fixes.</span>{" "}The PCB was re-placed for the A.1 netlist; a stale
                ground-pour fill was behind all 51 starting DRC errors. Routing was scripted: export Specctra DSN through the pcbnew API, run
                Freerouting headless, import the result. Freerouting reported zero violations, but KiCad DRC still found 7 errors and 4 unconnected
                pads, mostly at the IMU&apos;s 0.5 mm-pitch pads. A second script fixed those (a ground strap under the IMU, a necked-down clock trace,
                starved thermals) without loosening any rule, ending at 0 errors and 0 unconnected.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">Rev B board.</span>{" "}The GPS, U.FL and RF parts came off, the motor headers
                became one JST-SH cable to a 4-in-1 ESC, and a script re-placed everything on a 36 × 36 mm outline with the four stack holes.
                This time the router was given KiCad&apos;s 0.3 mm edge clearance and a 0.2 mm neck width up front, so Freerouting&apos;s result
                passed DRC with no copper fixes; a second script only added the ground pours and moved silkscreen. It stayed two layers because
                routing completed on two, and without the RF line there was no reason to pay for four.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">Rev B frame.</span>{" "}The Onshape frame is built from a Python script over the
                REST API, so it was rebuilt in the same document after saving the old one as a version. A read-only check measures the
                regenerated solids (not the variables): motor axes at 75 mm, the 9 × 9 mm bolt squares, prop clearance and part volumes, and
                writes the all-up weight and T/W into a JSON report that the docs quote.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">check.sh and CI.</span>{" "}<code className={code}>scripts/check.sh</code> runs build,
                ctest, the sim assertions, the PlatformIO compile, ERC and DRC, and prints a pass/fail table. A GitHub Actions workflow mirrors it
                with a KiCad 9 container job; so far it has only been checked to parse, not run on GitHub.
              </p>
              <p className={P}>
                <span className="text-foreground font-medium">Tools.</span>{" "}C++17, CMake, PlatformIO, KiCad 9, Freerouting, Onshape, Python, and AI coding
                tools (Claude Code).
              </p>
            </div>
          </section>

          <section>
            <H2 id="limitations">Limitations</H2>
            <ul className="space-y-4">
              {limitations.map((item) => (
                <li key={item} className="flex items-start">
                  <span className="mr-4 mt-2.5 flex h-2 w-2 shrink-0 rounded-full bg-foreground/40"></span>
                  <span className="text-lg text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
