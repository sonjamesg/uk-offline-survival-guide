import { useState } from "react";
import knotImages from "../data/knot-images.json";
import { assetUrl } from "../lib/assetUrl";

interface KnotImage {
  src: string;
  fileName: string;
  license: string;
  artist: string;
  pageUrl: string;
}

interface KnotStep {
  image: string;
  text: string;
}

interface KnotDef {
  id: string;
  name: string;
  difficulty: "Easy" | "Moderate" | "Harder";
  bestFor: string;
  use: string;
  mistake: string;
  check: string;
  warning?: string;
  hero: string;
  steps: KnotStep[];
}

const images = knotImages as Record<string, KnotImage>;

const knots: KnotDef[] = [
  {
    id: "bowline",
    name: "Bowline",
    difficulty: "Moderate",
    bestFor: "A fixed loop that will not slip shut.",
    use: "Rescue loop, or tying a line to a ring or post. Dress it and leave a tail.",
    mistake: "Pulling the loop closed before the working end has gone around the standing part and back down the hole.",
    check: "The loop stays the same size when you pull the standing part, and the working end lies alongside the loop.",
    warning: "Not a life-critical climbing tie without a backup. Dress and set the knot.",
    hero: "bowline-hero",
    steps: [
      { image: "bowline-1", text: "Make a small loop in the standing part. This is the rabbit hole." },
      { image: "bowline-2", text: "Pass the working end up through the hole." },
      { image: "bowline-3", text: "Take the working end around behind the standing part." },
      { image: "bowline-4", text: "Bring the working end back down through the hole." },
      { image: "bowline-hero", text: "Hold the loop and working end, then pull the standing part to set. The finished loop stays open." },
    ],
  },
  {
    id: "clove-hitch",
    name: "Clove Hitch",
    difficulty: "Easy",
    bestFor: "A quick hitch to a post or spar.",
    use: "Starting a lashing or tying a line to a post. It can slip if the load changes direction.",
    mistake: "Finishing with both turns going the same way, so the hitch is only a pair of loops.",
    check: "Two turns cross on the post, and both ends leave from under the opposite turn.",
    hero: "clove-hero",
    steps: [
      { image: "clove-1", text: "Pass the rope around the post." },
      { image: "clove-2", text: "Cross over the first turn and wrap the post again." },
      { image: "clove-3", text: "Tuck the working end under the second turn and pull both ends tight." },
    ],
  },
  {
    id: "figure-eight",
    name: "Figure-Eight",
    difficulty: "Easy",
    bestFor: "A stopper knot in the end of a rope.",
    use: "Stops a rope running out of a block, harness, or hole. It is also the start of a figure-eight loop.",
    mistake: "Making a simple overhand instead of wrapping the working end around the standing part first.",
    check: "The finished knot looks like a figure 8, and the working end comes out beside the standing part.",
    hero: "figure-eight-hero",
    steps: [
      { image: "figure-eight-loop-1", text: "Make a loop and wrap the working end around the standing part." },
      { image: "figure-eight-hero", text: "Pass the working end through the original loop to form a figure eight, then dress it." },
    ],
  },
  {
    id: "figure-eight-loop",
    name: "Figure-Eight on a Bight",
    difficulty: "Moderate",
    bestFor: "A strong fixed loop in the end of a rope.",
    use: "A secure loop for a clip, anchor, or haul line. Retrace the knot so it can be untied after loading.",
    mistake: "Tying a figure eight and then trying to form the loop without retracing every part.",
    check: "The loop is a doubled figure eight, with both strands of the loop following the same path.",
    hero: "figure-eight-loop-hero",
    steps: [
      { image: "figure-eight-loop-start", text: "Double the rope and tie a loose figure eight in the doubled line." },
      { image: "figure-eight-2", text: "Pass the bight back through the knot and retrace the figure eight." },
      { image: "figure-eight-1", text: "Dress both strands side by side and pull the loop and standing part to set." },
    ],
  },
  {
    id: "reef",
    name: "Reef / Square Knot",
    difficulty: "Easy",
    bestFor: "Joining two ends of similar cord for a bandage or light bundle.",
    use: "Light joining only. It is not a bend for a life-critical load.",
    mistake: "Tying a granny knot: both half knots the same way. A reef knot is right over left, then left over right.",
    check: "The two loops sit flat and square, and the ends on each side lie together.",
    warning: "A granny knot looks similar and slips. Check that the second half knot reverses the first.",
    hero: "reef-hero",
    steps: [
      { image: "reef-1", text: "Tie a half knot: right over left, then the second half knot left over right." },
      { image: "reef-hero", text: "Dress the knot so it lies flat and square, with the ends side by side." },
    ],
  },
  {
    id: "sheet-bend",
    name: "Sheet Bend",
    difficulty: "Moderate",
    bestFor: "Joining two ropes, especially of different thickness.",
    use: "A bend for joining lines. Use a double sheet bend if the ropes are very different sizes.",
    mistake: "Passing the working end the wrong way, so the two ends leave on opposite sides.",
    check: "Both free ends lie on the same side of the knot.",
    hero: "sheet-hero",
    steps: [
      { image: "sheet-1", text: "Make a bight in the thicker rope." },
      { image: "sheet-2", text: "Pass the thinner rope up through the bight." },
      { image: "sheet-3", text: "Take the thinner rope around behind both parts of the bight." },
      { image: "sheet-4", text: "Tuck the thinner end under itself and dress the bend." },
    ],
  },
  {
    id: "taut-line",
    name: "Taut-Line Hitch",
    difficulty: "Moderate",
    bestFor: "An adjustable guy line that slides, then grips.",
    use: "Tent guy lines. Slide the hitch to tension the line.",
    mistake: "Making only one wrap inside the loop, so the hitch slides under load.",
    check: "Two turns sit inside the loop toward the anchor, and one turn sits outside. The hitch slides when pushed and holds when the line is loaded.",
    hero: "taut-hero",
    steps: [
      { image: "taut-1", text: "Pass the working end around the anchor and back along the standing part." },
      { image: "taut-2", text: "Make two wraps inside the loop, then one wrap outside the loop." },
      { image: "taut-hero", text: "Dress the turns and slide the hitch to tension the line." },
    ],
  },
  {
    id: "midship",
    name: "Midshipman's Hitch",
    difficulty: "Moderate",
    bestFor: "A more secure adjustable hitch than a taut-line.",
    use: "Guy lines and adjustable loops where a taut-line might slip. Related to the taut-line, with an extra locking turn.",
    mistake: "Leaving out the extra turn that locks the hitch.",
    check: "The hitch still slides when you push it, but it grips harder than a taut-line when the line is loaded.",
    hero: "midship-hero",
    steps: [
      { image: "midship-1", text: "Pass the working end around the anchor and back along the standing part." },
      { image: "midship-2", text: "Start the wraps around the standing part, as for a taut-line." },
      { image: "midship-3", text: "Add the extra locking turn that makes this a midshipman's hitch." },
      { image: "midship-4", text: "Finish the outside wrap and dress the turns." },
      { image: "midship-5", text: "Slide the hitch to tension, then load the line and check that it grips." },
    ],
  },
  {
    id: "trucker",
    name: "Trucker's Hitch",
    difficulty: "Harder",
    bestFor: "Tightening a line with a simple pulley effect.",
    use: "Lashing a load or tensioning a camp line, then locking it with half hitches.",
    mistake: "Letting go before the half hitches are tied, so the tension is lost.",
    check: "The line stays tight after you lock it with two half hitches around the tensioned part.",
    hero: "trucker-hero",
    steps: [
      { image: "trucker-1", text: "Tie a slip loop in the standing part." },
      { image: "trucker-2", text: "Pass the working end around the anchor." },
      { image: "trucker-3", text: "Bring the working end back through the loop." },
      { image: "trucker-4", text: "Haul on the working end to tension the line." },
      { image: "trucker-5", text: "Hold the tension and lock it with two half hitches." },
    ],
  },
  {
    id: "prusik",
    name: "Prusik",
    difficulty: "Harder",
    bestFor: "A friction hitch that grips when loaded and slides when unloaded.",
    use: "Climbing a rope or taking a load on a host rope. Use a smaller cord than the host rope.",
    mistake: "Using cord as thick as the host rope, or leaving the wraps loose and crossed.",
    check: "The wraps are neat. The hitch grips when you hang on it and slides when you unload it.",
    warning: "Test before trusting body weight. A wet or icy rope can make the hitch slip.",
    hero: "prusik-hero",
    steps: [
      { image: "prusik-1", text: "Form a loop of thinner cord around the host rope." },
      { image: "prusik-2", text: "Pass the loop through itself so the cord starts to wrap the host rope." },
      { image: "prusik-3", text: "Add another wrap. Two or three wraps are usual." },
      { image: "prusik-4", text: "Dress the wraps so they sit side by side, not crossed." },
      { image: "prusik-hero", text: "Load the hitch to grip. Unload it and slide it to move." },
    ],
  },
  {
    id: "timber",
    name: "Timber Hitch",
    difficulty: "Easy",
    bestFor: "Dragging a log or spar.",
    use: "A temporary hitch that holds while you pull along the length of the timber.",
    mistake: "Making only one twist, so the hitch opens when the pull eases.",
    check: "The working end is twisted around itself at least three times, and the hitch tightens when you pull.",
    hero: "timber-hero",
    steps: [
      { image: "timber-1", text: "Pass the rope around the log, then take the working end around the standing part and twist it around itself." },
      { image: "timber-2", text: "Make at least three twists, then pull the standing part to set the hitch." },
      { image: "timber-hero", text: "The finished hitch tightens when you pull along the timber and loosens when the pull stops." },
    ],
  },
  {
    id: "round-turn",
    name: "Round Turn & Two Half Hitches",
    difficulty: "Easy",
    bestFor: "Tying a loaded line to a post or ring.",
    use: "A secure hitch for a painter, guy, or haul line. The round turn takes the strain while you tie the half hitches.",
    mistake: "Tying the half hitches before the round turn, or leaving the half hitches loose.",
    check: "The rope takes a full round turn on the post, then two half hitches that form a clove hitch on the standing part.",
    hero: "round-hero",
    steps: [
      { image: "round-1", text: "Take a round turn around the post or ring." },
      { image: "round-hero", text: "Tie two half hitches around the standing part, the same way each time, and pull them snug." },
    ],
  },
  {
    id: "square-lashing",
    name: "Square Lashing",
    difficulty: "Harder",
    bestFor: "Joining two poles that cross at right angles.",
    use: "Camp frames and simple structures.",
    mistake: "Skipping the frapping turns, so the lashing stays loose.",
    check: "The wraps are tight, the frapping turns pull the wraps together, and the lashing finishes with a clove hitch.",
    hero: "square-lashing-hero",
    steps: [
      { image: "square-lashing-1", text: "Tie a clove hitch to the upright below the crossing." },
      { image: "square-lashing-hero", text: "Wrap over and under around both poles, then frap between the poles and finish with a clove hitch." },
    ],
  },
  {
    id: "diagonal-lashing",
    name: "Diagonal Lashing",
    difficulty: "Harder",
    bestFor: "Pulling two poles together when they tend to spring apart.",
    use: "Shear legs and poles that cross at an angle.",
    mistake: "Starting with a clove hitch instead of a timber hitch, so the poles are not drawn together first.",
    check: "The timber hitch has drawn the poles together, the wraps are tight both ways, and the frapping turns have locked the lashing.",
    hero: "diagonal-lashing-hero",
    steps: [
      { image: "diagonal-lashing-hero", text: "Start with a timber hitch around both poles at the crossing, then wrap both ways, frap, and finish with a clove hitch." },
    ],
  },
];

function credit(id: string) {
  const image = images[id];
  if (!image) return "Photograph missing";
  return `${image.artist} · ${image.license}`;
}

export function KnotGuide() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<string | null>(null);
  const knot = knots.find((item) => item.id === openId) ?? null;

  return (
    <div className="knot-guide">
      <p className="kicker">Field tool</p>
      <h1>Knot & Lashing Guide</h1>
      <p className="lede">
        Real rope photographs, with step-by-step pictures. Tap a knot, follow the numbered steps, then use the quick check. Tap any photo to inspect the rope up close.
      </p>
      {!knot && (
        <div className="knot-grid">
          {knots.map((item) => (
            <button key={item.id} type="button" className="knot-card" onClick={() => setOpenId(item.id)}>
              <img src={images[item.hero] ? assetUrl(images[item.hero].src) : undefined} alt={`${item.name} tied in rope`} />
              <span className="badge">{item.difficulty}</span>
              <strong>{item.name}</strong>
              <span>Best for: {item.bestFor}</span>
            </button>
          ))}
        </div>
      )}
      {knot && (
        <article className="panel knot-detail">
          <button type="button" className="ghost-btn" onClick={() => setOpenId(null)}>All knots</button>
          <h2>{knot.name}</h2>
          <p><span className="badge">{knot.difficulty}</span> Best for: {knot.bestFor}</p>
          <button type="button" className="knot-photo" onClick={() => setZoom(knot.hero)}>
            <img src={images[knot.hero] ? assetUrl(images[knot.hero].src) : undefined} alt={`Finished ${knot.name}`} />
          </button>
          <p className="credit">{credit(knot.hero)}</p>
          <h3>What it is for</h3>
          <p>{knot.use}</p>
          {knot.warning && (
            <div className="callout warning">
              <strong>WARNING</strong>
              {knot.warning}
            </div>
          )}
          <h3>Steps</h3>
          <ol className="knot-steps">
            {knot.steps.map((step, index) => (
              <li key={`${knot.id}-${index}`}>
                <button type="button" className="knot-photo" onClick={() => setZoom(step.image)}>
                  <img src={images[step.image] ? assetUrl(images[step.image].src) : undefined} alt={`${knot.name} step ${index + 1}`} />
                </button>
                <p><strong>Step {index + 1}.</strong> {step.text}</p>
                <p className="credit">{credit(step.image)}</p>
              </li>
            ))}
          </ol>
          <div className="callout">
            <strong>Common mistake</strong>
            {knot.mistake}
          </div>
          <div className="callout tip">
            <strong>Quick check</strong>
            {knot.check}
          </div>
        </article>
      )}
      {zoom && images[zoom] && (
        <button type="button" className="knot-lightbox" onClick={() => setZoom(null)}>
          <img src={assetUrl(images[zoom].src)} alt="Enlarged knot photograph" />
          <span>Tap to close. Pinch or scroll to inspect the rope.</span>
        </button>
      )}
    </div>
  );
}
