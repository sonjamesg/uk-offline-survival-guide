import { useState } from "react";

interface KnotDef {
  id: string;
  name: string;
  use: string;
  warning?: string;
  steps: string[];
}

const knots: KnotDef[] = [
  {
    id: "bowline",
    name: "Bowline",
    use: "A fixed loop that does not slip, used for a rescue loop or tying a line to a ring.",
    warning: "Not ideal as a life-critical climbing tie without a backup. Dress and set the knot.",
    steps: [
      "Make a small overhand loop in the standing part, the rabbit hole.",
      "Pass the working end up through the hole, around the standing part, and back down through the hole.",
      "Hold the working end and the loop, then pull the standing part to set.",
    ],
  },
  {
    id: "clove-hitch",
    name: "Clove Hitch",
    use: "Quick hitch to a post or spar. Can slip if the load changes direction.",
    steps: [
      "Pass the rope around the post.",
      "Cross over the standing part and wrap around the post again.",
      "Tuck the working end under the second wrap and pull both ends tight.",
    ],
  },
  {
    id: "taut-line",
    name: "Taut-Line Hitch",
    use: "Adjustable hitch for tent guy lines. Slides to tension, then grips.",
    steps: [
      "Pass the working end around the anchor and back along the standing part.",
      "Make two wraps around the standing part inside the loop toward the anchor.",
      "Make one more wrap outside the loop, then dress and slide to tension.",
    ],
  },
  {
    id: "trucker",
    name: "Trucker's Hitch",
    use: "Creates mechanical advantage to tension a line, then locks with half hitches.",
    steps: [
      "Tie a slip loop or directional figure-eight loop in the standing part.",
      "Pass the working end around the anchor and back through the loop.",
      "Haul tight, then lock with two half hitches around the tensioned line.",
    ],
  },
  {
    id: "square",
    name: "Square Knot",
    use: "Joins two ends of similar cord for bandages or light bundles. Not a bend for life-critical loads.",
    warning: "A granny knot looks similar and slips. Right over left, then left over right.",
    steps: [
      "Tie a half knot: right over left.",
      "Tie a second half knot: left over right.",
      "Dress so the standing and working ends lie side by side on each side.",
    ],
  },
  {
    id: "figure-eight",
    name: "Figure-Eight",
    use: "Stopper knot, and the basis of a strong loop when retraced.",
    steps: [
      "Make a loop and wrap the working end around the standing part.",
      "Pass the working end through the original loop to form a figure eight.",
      "For a loop, retrace the figure eight with the working end.",
    ],
  },
  {
    id: "prusik",
    name: "Prusik",
    use: "Friction hitch that grips a rope when loaded and slides when unloaded.",
    warning: "Use a smaller diameter cord than the host rope. Test before trusting body weight.",
    steps: [
      "Form a loop of cord around the host rope.",
      "Pass the loop through itself two or three times, wrapping the host rope.",
      "Dress the wraps neatly. Load to grip, unload and slide to move.",
    ],
  },
  {
    id: "timber",
    name: "Timber Hitch",
    use: "Temporary hitch for dragging a log or spar. Holds under lengthwise pull.",
    steps: [
      "Pass the rope around the log.",
      "Take the working end around the standing part.",
      "Twist the working end around itself three or more times inside the bight, then pull.",
    ],
  },
  {
    id: "square-lashing",
    name: "Square Lashing",
    use: "Joins two poles that cross at right angles, as in a camp frame.",
    steps: [
      "Tie a clove hitch to the upright below the cross.",
      "Wrap over-and-under around both poles three or four times.",
      "Take two frapping turns between the poles, then finish with a clove hitch.",
    ],
  },
  {
    id: "diagonal-lashing",
    name: "Diagonal Lashing",
    use: "Pulls two poles together when they tend to spring apart.",
    steps: [
      "Start with a timber hitch around both poles at the crossing.",
      "Take three wraps one way, then three wraps the other way.",
      "Frap between the poles and finish with a clove hitch.",
    ],
  },
];

function KnotSvg({ id, step }: { id: string; step: number }) {
  const stroke = "currentColor";
  return (
    <svg className="knot-svg" viewBox="0 0 320 200" role="img" aria-label={`${id} step ${step + 1}`}>
      <rect x="0" y="0" width="320" height="200" fill="transparent" />
      {id === "bowline" && (
        <>
          <path d="M40 150 C80 40, 140 40, 160 90 C180 140, 120 160, 90 120" fill="none" stroke={stroke} strokeWidth="6" />
          {step > 0 && <path d="M160 90 C200 70, 250 80, 270 120" fill="none" stroke={stroke} strokeWidth="6" />}
          {step > 1 && <circle cx="118" cy="108" r="18" fill="none" stroke={stroke} strokeWidth="5" />}
        </>
      )}
      {id === "clove-hitch" && (
        <>
          <rect x="145" y="20" width="28" height="160" fill="none" stroke={stroke} strokeWidth="4" />
          <path d="M40 70 H145" stroke={stroke} strokeWidth="6" />
          {step > 0 && <path d="M173 70 C230 70, 230 120, 173 120" fill="none" stroke={stroke} strokeWidth="6" />}
          {step > 1 && <path d="M145 120 H40" stroke={stroke} strokeWidth="6" />}
        </>
      )}
      {id === "taut-line" && (
        <>
          <path d="M30 100 H290" stroke={stroke} strokeWidth="5" />
          <path d="M70 100 C70 50, 150 50, 150 100" fill="none" stroke={stroke} strokeWidth="6" />
          {step > 0 && <path d="M150 100 C150 140, 210 140, 210 100" fill="none" stroke={stroke} strokeWidth="6" />}
          {step > 1 && <path d="M210 100 C210 60, 260 60, 260 100" fill="none" stroke={stroke} strokeWidth="6" />}
        </>
      )}
      {id === "trucker" && (
        <>
          <path d="M30 40 V160" stroke={stroke} strokeWidth="5" />
          <circle cx="120" cy="90" r="22" fill="none" stroke={stroke} strokeWidth="6" />
          {step > 0 && <path d="M142 90 H250 V150 H142" fill="none" stroke={stroke} strokeWidth="6" />}
          {step > 1 && <path d="M90 150 H200" stroke={stroke} strokeWidth="6" />}
        </>
      )}
      {id === "square" && (
        <>
          <path d="M40 70 H150 C180 70, 180 130, 150 130 H40" fill="none" stroke={stroke} strokeWidth="6" />
          {step > 0 && <path d="M280 70 H170 C140 70, 140 130, 170 130 H280" fill="none" stroke={stroke} strokeWidth="6" />}
          {step > 1 && <rect x="132" y="78" width="56" height="44" fill="none" stroke={stroke} strokeWidth="4" />}
        </>
      )}
      {id === "figure-eight" && (
        <>
          <path d="M160 40 C220 40, 220 100, 160 100 C100 100, 100 160, 160 160 C220 160, 220 100, 160 100" fill="none" stroke={stroke} strokeWidth="6" />
          {step > 1 && <path d="M160 40 C100 40, 100 100, 160 100" fill="none" stroke={stroke} strokeWidth="5" />}
        </>
      )}
      {id === "prusik" && (
        <>
          <path d="M160 20 V180" stroke={stroke} strokeWidth="8" />
          <ellipse cx="160" cy="80" rx="36" ry="16" fill="none" stroke={stroke} strokeWidth="5" />
          {step > 0 && <ellipse cx="160" cy="105" rx="36" ry="16" fill="none" stroke={stroke} strokeWidth="5" />}
          {step > 1 && <ellipse cx="160" cy="130" rx="36" ry="16" fill="none" stroke={stroke} strokeWidth="5" />}
        </>
      )}
      {id === "timber" && (
        <>
          <rect x="40" y="80" width="240" height="40" rx="8" fill="none" stroke={stroke} strokeWidth="4" />
          <path d="M70 80 C70 40, 250 40, 250 80" fill="none" stroke={stroke} strokeWidth="6" />
          {step > 0 && <path d="M90 80 C90 120, 140 120, 140 80" fill="none" stroke={stroke} strokeWidth="6" />}
          {step > 1 && <path d="M150 80 C150 125, 200 125, 200 80" fill="none" stroke={stroke} strokeWidth="6" />}
        </>
      )}
      {(id === "square-lashing" || id === "diagonal-lashing") && (
        <>
          <rect x="145" y="20" width="24" height="160" fill="none" stroke={stroke} strokeWidth="4" />
          <rect x="40" y="88" width="240" height="24" fill="none" stroke={stroke} strokeWidth="4" />
          <path d="M120 70 H200 V130 H120 Z" fill="none" stroke={stroke} strokeWidth="5" />
          {step > 0 && <path d="M110 60 H210 V140 H110 Z" fill="none" stroke={stroke} strokeWidth="4" />}
          {step > 1 && <path d="M130 80 L190 120 M190 80 L130 120" stroke={stroke} strokeWidth="4" />}
        </>
      )}
      <text x="12" y="190" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace">
        STEP {step + 1}
      </text>
    </svg>
  );
}

export function KnotGuide() {
  const [selected, setSelected] = useState(knots[0].id);
  const [step, setStep] = useState(0);
  const knot = knots.find((item) => item.id === selected) ?? knots[0];

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Knot & Lashing Guide</h1>
      <p className="lede">
        Essential survival knots with use-cases and step diagrams. Dress every knot, leave a tail, and test before loading.
      </p>
      <div className="filters">
        {knots.map((item) => (
          <button
            key={item.id}
            className={item.id === knot.id ? "solid-btn" : "ghost-btn"}
            onClick={() => {
              setSelected(item.id);
              setStep(0);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="panel">
        <h2>{knot.name}</h2>
        <p>{knot.use}</p>
        {knot.warning && (
          <div className="callout warning">
            <strong>WARNING</strong>
            {knot.warning}
          </div>
        )}
        <div className="knot-stage">
          <KnotSvg id={knot.id} step={step} />
          <div>
            <ol className="steps">
              {knot.steps.map((text, index) => (
                <li key={text} style={{ opacity: index === step ? 1 : 0.55 }}>
                  {text}
                </li>
              ))}
            </ol>
            <div className="toolbar">
              <button className="ghost-btn" disabled={step === 0} onClick={() => setStep((n) => n - 1)}>
                Previous step
              </button>
              <button
                className="solid-btn"
                disabled={step >= knot.steps.length - 1}
                onClick={() => setStep((n) => n + 1)}
              >
                Next step
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
