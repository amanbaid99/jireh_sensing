/**
 * Technical SVG renders of the product line.
 *
 * These stand in for product photography. They're drawn in a consistent
 * "spec sheet" language — brushed-metal gradients, a single accent for the
 * active/sensing element, and a soft contact shadow so each part sits on
 * the page the way a product shot would. Swap any of these for real
 * photography by replacing the component body; the call sites only rely
 * on the `className` prop.
 */

type ArtProps = { className?: string };

/* Shared defs — gradients are id-scoped per component to avoid collisions
   when several illustrations render on the same page. */

function MetalDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f4f4f6" />
        <stop offset="18%" stopColor="#d8d9de" />
        <stop offset="42%" stopColor="#9fa1aa" />
        <stop offset="58%" stopColor="#babcc4" />
        <stop offset="82%" stopColor="#7e808a" />
        <stop offset="100%" stopColor="#5c5e67" />
      </linearGradient>
      <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4a4b53" />
        <stop offset="30%" stopColor="#2b2c32" />
        <stop offset="70%" stopColor="#1c1d21" />
        <stop offset="100%" stopColor="#101115" />
      </linearGradient>
      <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--color-accent-soft)" />
        <stop offset="100%" stopColor="var(--color-accent)" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.5" />
        <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="var(--color-art-shadow)" stopOpacity="0.22" />
        <stop offset="100%" stopColor="var(--color-art-shadow)" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/* ---------------------------------------------------------------- */

/** Inductive proximity sensor — threaded barrel, M18 style. */
export function ProximitySensorArt({ className }: ArtProps) {
  const id = "prox";
  return (
    /* viewBox is cropped to the drawn extents — a full 0 0 420 260 box
       leaves a dead band above the barrel that gets very obvious at hero size */
    <svg viewBox="4 70 344 180" className={className} role="presentation">
      <MetalDefs id={id} />
      <ellipse cx="210" cy="222" rx="140" ry="16" fill={`url(#${id}-shadow)`} />

      {/* Detection field pulsing off the sensing face */}
      <g style={{ transformOrigin: "292px 130px" }}>
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx="292"
            cy="130"
            r="26"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            opacity="0"
            style={{
              transformOrigin: "292px 130px",
              animation: `sweep 3s ease-out ${i * 1}s infinite`,
            }}
          />
        ))}
      </g>

      {/* Cable */}
      <path
        d="M62 130 C 30 130, 18 108, 14 86"
        fill="none"
        stroke="#1c1d21"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Strain relief */}
      <path
        d="M62 118 h18 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-18 z"
        fill={`url(#${id}-dark)`}
      />

      {/* Hex nut / wrench flats */}
      <rect x="86" y="104" width="34" height="52" rx="3" fill={`url(#${id}-steel)`} />
      <rect x="86" y="104" width="34" height="52" rx="3" fill="none" stroke="#6b6b75" strokeOpacity="0.4" />

      {/* Threaded barrel */}
      <rect x="120" y="110" width="150" height="40" rx="4" fill={`url(#${id}-steel)`} />
      {Array.from({ length: 17 }).map((_, i) => (
        <line
          key={i}
          x1={128 + i * 8.4}
          y1="110"
          x2={124 + i * 8.4}
          y2="150"
          stroke="#6b6b75"
          strokeWidth="1.4"
          strokeOpacity="0.55"
        />
      ))}

      {/* Lock nut */}
      <rect x="196" y="102" width="26" height="56" rx="3" fill={`url(#${id}-steel)`} />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={200 + i * 5} y1="102" x2={200 + i * 5} y2="158" stroke="#6b6b75" strokeWidth="1" strokeOpacity="0.4" />
      ))}

      {/* Sensing face */}
      <rect x="270" y="106" width="22" height="48" rx="4" fill={`url(#${id}-dark)`} />
      <ellipse cx="291" cy="130" rx="5" ry="24" fill={`url(#${id}-accent)`} />

      {/* Status LED */}
      <circle cx="160" cy="118" r="4" fill="var(--color-accent)" className="animate-signal" />
      {/* Specular highlight along the top of the barrel */}
      <rect x="124" y="114" width="142" height="4" rx="2" fill="#ffffff" opacity="0.5" />
    </svg>
  );
}

/** Pressure transmitter — display head, hex process connection. */
export function PressureSensorArt({ className }: ArtProps) {
  const id = "pres";
  return (
    <svg viewBox="0 0 420 260" className={className} role="presentation">
      <MetalDefs id={id} />
      <ellipse cx="210" cy="232" rx="120" ry="14" fill={`url(#${id}-shadow)`} />

      {/* Electrical connector on top */}
      <rect x="186" y="20" width="48" height="26" rx="4" fill={`url(#${id}-dark)`} />
      <rect x="196" y="12" width="28" height="10" rx="3" fill="#3d3d44" />

      {/* Housing */}
      <rect x="150" y="46" width="120" height="86" rx="10" fill={`url(#${id}-steel)`} />
      {/* Display bezel */}
      <rect x="164" y="60" width="92" height="52" rx="6" fill={`url(#${id}-dark)`} />
      <rect x="172" y="68" width="76" height="36" rx="3" fill="var(--color-readout-bg)" />
      {/* Readout */}
      <text
        x="210"
        y="93"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="21"
        fill="var(--color-readout)"
        letterSpacing="1"
      >
        4.72
      </text>
      <text x="210" y="103" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" fill="var(--color-readout)" opacity="0.75">
        BAR
      </text>

      {/* Neck */}
      <rect x="186" y="132" width="48" height="26" fill={`url(#${id}-steel)`} />

      {/* Hex process connection */}
      <path
        d="M168 158 h84 l14 22 -14 22 h-84 l-14 -22 z"
        fill={`url(#${id}-steel)`}
        stroke="#6b6b75"
        strokeOpacity="0.4"
      />
      {/* Threaded stem */}
      <rect x="192" y="202" width="36" height="26" fill={`url(#${id}-steel)`} />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1="192" y1={206 + i * 5} x2="228" y2={204 + i * 5} stroke="#6b6b75" strokeWidth="1.2" strokeOpacity="0.6" />
      ))}
      <rect x="154" y="50" width="112" height="4" rx="2" fill="#ffffff" opacity="0.45" />
    </svg>
  );
}

/** RTD / thermocouple temperature probe with connection head. */
export function TemperatureSensorArt({ className }: ArtProps) {
  const id = "temp";
  return (
    <svg viewBox="0 0 420 260" className={className} role="presentation">
      <MetalDefs id={id} />
      <ellipse cx="210" cy="222" rx="146" ry="15" fill={`url(#${id}-shadow)`} />

      {/* Connection head */}
      <rect x="34" y="86" width="92" height="88" rx="10" fill={`url(#${id}-steel)`} />
      <circle cx="80" cy="130" r="30" fill={`url(#${id}-dark)`} />
      <circle cx="80" cy="130" r="22" fill="#26272c" />
      {/* Lid screws */}
      {[[46, 98], [114, 98], [46, 162], [114, 162]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="#6b6b75" />
      ))}

      {/* Nipple / union */}
      <rect x="126" y="112" width="30" height="36" fill={`url(#${id}-steel)`} />
      <path d="M156 108 h30 l10 22 -10 22 h-30 z" fill={`url(#${id}-steel)`} stroke="#6b6b75" strokeOpacity="0.35" />

      {/* Probe sheath */}
      <rect x="196" y="122" width="180" height="16" rx="8" fill={`url(#${id}-steel)`} />
      <rect x="200" y="125" width="170" height="3.5" rx="2" fill="#ffffff" opacity="0.55" />
      {/* Hot tip */}
      <path d="M362 122 h6 a8 8 0 0 1 0 16 h-6 z" fill={`url(#${id}-accent)`} />
      <circle cx="372" cy="130" r="26" fill={`url(#${id}-glow)`} />

      {/* Heat waves rising off the tip */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${356 + i * 8} 112 q 5 -12 0 -22 q -5 -10 0 -20`}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.5"
          style={{ animation: `signal-pulse 2.6s ease-in-out ${i * 0.35}s infinite` }}
        />
      ))}
    </svg>
  );
}

/** Photoelectric / through-beam sensor with visible beam. */
export function PhotoelectricSensorArt({ className }: ArtProps) {
  const id = "photo";
  return (
    <svg viewBox="0 0 420 260" className={className} role="presentation">
      <MetalDefs id={id} />
      <ellipse cx="210" cy="216" rx="150" ry="15" fill={`url(#${id}-shadow)`} />

      {/* Emitter block */}
      <rect x="40" y="104" width="66" height="88" rx="7" fill={`url(#${id}-dark)`} />
      <rect x="46" y="110" width="54" height="30" rx="4" fill="#26272c" />
      <circle cx="100" cy="148" r="13" fill={`url(#${id}-accent)`} />
      <circle cx="100" cy="148" r="7" fill="#ffd9cc" opacity="0.9" />
      <circle cx="62" cy="120" r="4" fill="var(--color-accent)" className="animate-signal" />

      {/* Receiver block */}
      <rect x="314" y="104" width="66" height="88" rx="7" fill={`url(#${id}-dark)`} />
      <rect x="320" y="110" width="54" height="30" rx="4" fill="#26272c" />
      <circle cx="320" cy="148" r="13" fill="#2b2c32" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="358" cy="120" r="4" fill="var(--color-readout)" className="animate-signal" />

      {/* The beam */}
      <line
        x1="113"
        y1="148"
        x2="307"
        y2="148"
        stroke="var(--color-accent)"
        strokeWidth="2.5"
        strokeDasharray="14 9"
        opacity="0.85"
        style={{ animation: "dash-travel 9s linear infinite" }}
      />
      <line x1="113" y1="148" x2="307" y2="148" stroke="var(--color-accent)" strokeWidth="9" opacity="0.12" />

      {/* Object interrupting the beam */}
      <rect x="196" y="150" width="40" height="52" rx="3" fill="var(--color-art-edge)" />
      <rect x="196" y="150" width="40" height="7" rx="3" fill="var(--color-art-body)" />

      {/* Mounting feet */}
      <rect x="34" y="192" width="78" height="9" rx="3" fill="#6b6b75" />
      <rect x="308" y="192" width="78" height="9" rx="3" fill="#6b6b75" />
    </svg>
  );
}

/** Ultrasonic level sensor firing down at a tank surface. */
export function LevelSensorArt({ className }: ArtProps) {
  const id = "level";
  return (
    <svg viewBox="0 0 420 260" className={className} role="presentation">
      <MetalDefs id={id} />

      {/* Tank walls */}
      <path d="M92 40 v190" stroke="var(--color-art-edge)" strokeWidth="4" strokeLinecap="round" />
      <path d="M328 40 v190" stroke="var(--color-art-edge)" strokeWidth="4" strokeLinecap="round" />
      <path d="M92 230 h236" stroke="var(--color-art-edge)" strokeWidth="4" strokeLinecap="round" />

      {/* Liquid */}
      <path d="M96 166 h228 v60 a4 4 0 0 1 -4 4 h-220 a4 4 0 0 1 -4 -4 z" fill="var(--color-art-liquid)" />
      <path
        d="M96 166 q 28 -8 57 0 t 57 0 t 57 0 t 57 0"
        fill="none"
        stroke="var(--color-art-liquid-line)"
        strokeWidth="3"
      />

      {/* Sensor housing mounted on top */}
      <rect x="180" y="26" width="60" height="34" rx="6" fill={`url(#${id}-dark)`} />
      <rect x="186" y="60" width="48" height="20" fill={`url(#${id}-steel)`} />
      {/* Horn / transducer */}
      <path d="M186 80 h48 l-13 26 h-22 z" fill={`url(#${id}-steel)`} />
      <ellipse cx="210" cy="106" rx="11" ry="4" fill={`url(#${id}-accent)`} />
      <circle cx="230" cy="43" r="4" fill="var(--color-accent)" className="animate-signal" />

      {/* Ultrasonic cone */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${188 - i * 6} ${124 + i * 14} q 22 ${10 + i * 3} 44 0`}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          opacity="0"
          style={{ animation: `signal-pulse 2.4s ease-out ${i * 0.4}s infinite` }}
        />
      ))}
      <path d="M199 110 L 168 164 M221 110 L 252 164" stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="4 5" opacity="0.5" />

      {/* Measurement dimension line */}
      <path d="M352 106 v56" stroke="var(--color-ink)" strokeWidth="1" />
      <path d="M347 110 l5 -6 l5 6 M347 158 l5 6 l5 -6" fill="none" stroke="var(--color-ink)" strokeWidth="1" />
      <text x="360" y="138" fontFamily="ui-monospace, monospace" fontSize="11" fill="var(--color-ink)">
        h
      </text>
    </svg>
  );
}

/** Inline electromagnetic flow meter. */
export function FlowSensorArt({ className }: ArtProps) {
  const id = "flow";
  return (
    <svg viewBox="0 0 420 260" className={className} role="presentation">
      <MetalDefs id={id} />
      <ellipse cx="210" cy="216" rx="140" ry="15" fill={`url(#${id}-shadow)`} />

      {/* Pipe run */}
      <rect x="14" y="140" width="86" height="52" rx="6" fill={`url(#${id}-steel)`} />
      <rect x="320" y="140" width="86" height="52" rx="6" fill={`url(#${id}-steel)`} />
      {/* Flanges */}
      <rect x="92" y="128" width="18" height="76" rx="3" fill="#8a8c95" />
      <rect x="310" y="128" width="18" height="76" rx="3" fill="#8a8c95" />

      {/* Meter body */}
      <rect x="110" y="134" width="200" height="64" rx="8" fill={`url(#${id}-steel)`} />
      <rect x="114" y="139" width="192" height="5" rx="2" fill="#ffffff" opacity="0.5" />

      {/* Transmitter head */}
      <rect x="168" y="52" width="84" height="26" rx="5" fill={`url(#${id}-steel)`} />
      <rect x="156" y="78" width="108" height="60" rx="8" fill={`url(#${id}-dark)`} />
      <rect x="168" y="88" width="84" height="40" rx="4" fill="var(--color-readout-bg)" />
      <text x="210" y="112" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="17" fill="var(--color-readout)">
        128.4
      </text>
      <text x="210" y="122" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" fill="var(--color-readout)" opacity="0.75">
        M3/H
      </text>

      {/* Flow arrows travelling through the pipe */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${132 + i * 60} 166 h34 m-9 -7 l9 7 l-9 7`}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
          style={{ animation: `signal-pulse 1.8s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}
    </svg>
  );
}

/** Machine-vision smart camera. */
export function VisionSensorArt({ className }: ArtProps) {
  const id = "vision";
  return (
    <svg viewBox="0 0 420 260" className={className} role="presentation">
      <MetalDefs id={id} />
      <ellipse cx="210" cy="214" rx="130" ry="15" fill={`url(#${id}-shadow)`} />

      {/* Body */}
      <rect x="120" y="46" width="180" height="112" rx="12" fill={`url(#${id}-dark)`} />
      <rect x="128" y="54" width="164" height="6" rx="3" fill="#ffffff" opacity="0.14" />
      {/* Heat-sink fins */}
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={134 + i * 23} y="66" width="12" height="34" rx="3" fill="#3d3d44" />
      ))}

      {/* Lens barrel */}
      <rect x="176" y="158" width="68" height="26" rx="4" fill={`url(#${id}-steel)`} />
      <ellipse cx="210" cy="184" rx="34" ry="9" fill="#26272c" />
      <ellipse cx="210" cy="182" rx="24" ry="7" fill="#0b1a2e" />
      <ellipse cx="203" cy="180" rx="7" ry="2.5" fill="#4a7fd4" opacity="0.6" />

      {/* Ring light */}
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={210 + Math.cos(a) * 30}
            cy={184 + Math.sin(a) * 8}
            r="2.6"
            fill="var(--color-accent)"
            style={{ animation: `signal-pulse 2s ease-in-out ${i * 0.1}s infinite` }}
          />
        );
      })}

      {/* Field-of-view frame with corner brackets */}
      <path d="M118 206 l0 14 l14 0 M302 206 l0 14 l-14 0" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="286" cy="62" r="4" fill="var(--color-readout)" className="animate-signal" />
      <rect x="128" y="112" width="46" height="10" rx="2" fill="#3d3d44" />
    </svg>
  );
}

/** Signal-conditioning / IO module for the controls category. */
export function ControllerArt({ className }: ArtProps) {
  const id = "ctrl";
  return (
    <svg viewBox="0 0 420 260" className={className} role="presentation">
      <MetalDefs id={id} />
      <ellipse cx="210" cy="222" rx="120" ry="14" fill={`url(#${id}-shadow)`} />

      {/* DIN rail */}
      <path d="M60 196 h300 v10 h-300 z" fill="var(--color-art-edge)" />
      <path d="M60 186 h300 v10 h-300 z" fill="var(--color-art-body)" />

      {/* Module body */}
      <rect x="132" y="46" width="156" height="140" rx="6" fill="var(--color-art-body)" />
      <rect x="132" y="46" width="156" height="16" rx="6" fill="var(--color-art-edge)" />
      {/* Terminal blocks */}
      {[0, 1].map((row) =>
        Array.from({ length: 6 }).map((_, i) => (
          <rect
            key={`${row}-${i}`}
            x={142 + i * 23}
            y={row === 0 ? 68 : 150}
            width="17"
            height="26"
            rx="2"
            fill="#3d3d44"
          />
        )),
      )}
      {/* Status LED bank */}
      {Array.from({ length: 8 }).map((_, i) => (
        <circle
          key={i}
          cx={152 + i * 16}
          cy="112"
          r="4.5"
          fill={i % 3 === 0 ? "var(--color-accent)" : i % 3 === 1 ? "var(--color-readout)" : "var(--color-art-edge)"}
          style={{ animation: `signal-pulse ${1.6 + (i % 4) * 0.4}s ease-in-out ${i * 0.15}s infinite` }}
        />
      ))}
      <rect x="146" y="126" width="128" height="14" rx="3" fill="var(--color-readout-bg)" />
      <text x="210" y="137" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9" fill="var(--color-readout)" letterSpacing="1.5">
        4-20mA · IO-LINK
      </text>
    </svg>
  );
}

export const SENSOR_ART = {
  proximity: ProximitySensorArt,
  pressure: PressureSensorArt,
  temperature: TemperatureSensorArt,
  photoelectric: PhotoelectricSensorArt,
  level: LevelSensorArt,
  flow: FlowSensorArt,
  vision: VisionSensorArt,
  controller: ControllerArt,
} as const;

export type SensorArtKey = keyof typeof SENSOR_ART;
