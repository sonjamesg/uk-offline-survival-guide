import { useEffect, useState } from "react";
import { boardGames, cardGames, riddles, spokenGames } from "../data/games";

export function GamesHub() {
  return (
    <div>
      <p className="kicker">Morale, not a console</p>
      <h1>Entertainment & Games</h1>
      <p className="lede">
        Rules, scoring, and drawable boards for days with no screens. This is a reference. The app does not play the games for you.
      </p>
      <div className="toolbar">
        <a className="solid-btn" href="#/games/spoken">Spoken games</a>
        <a className="ghost-btn" href="#/games/cards">Card games</a>
        <a className="ghost-btn" href="#/games/boards">Board & paper games</a>
        <a className="ghost-btn" href="#/games/riddles">Riddles & puzzles</a>
      </div>
      <div className="card-grid">
        <a className="card" href="#/games/spoken"><h3>Spoken & family games</h3><p>{spokenGames.length} games that need no equipment.</p></a>
        <a className="card" href="#/games/cards"><h3>Playing-card games</h3><p>{cardGames.length} rulesets for a standard 52-card pack.</p></a>
        <a className="card" href="#/games/boards"><h3>Board & paper games</h3><p>{boardGames.length} games you can draw on card, paper, or dirt.</p></a>
        <a className="card" href="#/games/riddles"><h3>Riddles & brainteasers</h3><p>{riddles.length} puzzles with tap-to-reveal answers.</p></a>
      </div>
    </div>
  );
}

function useScrollToGame(focusId?: string) {
  useEffect(() => {
    if (!focusId) return;
    document.getElementById(focusId)?.scrollIntoView({ block: "start" });
  }, [focusId]);
}

export function SpokenGamesPage({ focusId }: { focusId?: string }) {
  useScrollToGame(focusId);
  return (
    <div>
      <p className="kicker">No equipment</p>
      <h1>Spoken, Word & Family Games</h1>
      {spokenGames.map((game) => (
        <article className="panel" key={game.id} id={game.id}>
          <h2>{game.title}</h2>
          <p>{game.players}</p>
          <ol className="steps">{game.rules.map((rule) => <li key={rule}>{rule}</li>)}</ol>
          <p><strong>Example:</strong> {game.example}</p>
        </article>
      ))}
    </div>
  );
}

export function CardGamesPage({ focusId }: { focusId?: string }) {
  useScrollToGame(focusId);
  return (
    <div>
      <p className="kicker">Standard 52-card pack</p>
      <h1>Playing Card Games</h1>
      <section className="panel">
        <h2>Poker hand rankings</h2>
        <BoardDiagram id="poker-ranks" />
        <p>High to low: royal flush, straight flush, four of a kind, full house, flush, straight, three of a kind, two pair, one pair, high card.</p>
      </section>
      {cardGames.map((game) => (
        <article className="panel" key={game.id} id={game.id}>
          <h2>{game.title}</h2>
          <p>{game.players}</p>
          <p><strong>Setup:</strong> {game.setup}</p>
          <ol className="steps">{game.rules.map((rule) => <li key={rule}>{rule}</li>)}</ol>
          <p><strong>Scoring:</strong> {game.scoring}</p>
        </article>
      ))}
    </div>
  );
}

export function BoardGamesPage({ focusId }: { focusId?: string }) {
  useScrollToGame(focusId);
  return (
    <div>
      <p className="kicker">Draw it, then play</p>
      <h1>Board & Paper Games</h1>
      {boardGames.map((game) => (
        <article className="panel" key={game.id} id={game.id}>
          <h2>{game.title}</h2>
          <BoardDiagram id={game.diagram} />
          <ol className="steps">{game.rules.map((rule) => <li key={rule}>{rule}</li>)}</ol>
        </article>
      ))}
    </div>
  );
}

export function RiddlesPage() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <div>
      <p className="kicker">Tap to reveal</p>
      <h1>Riddles, Lateral Puzzles & Brainteasers</h1>
      {riddles.map((item) => (
        <article className="panel" key={item.id}>
          <div className="meta"><span>{item.kind}</span></div>
          <h2>{item.question}</h2>
          <button className="ghost-btn" onClick={() => setOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}>
            {open[item.id] ? "Hide answer" : "Reveal answer"}
          </button>
          {open[item.id] && <p>{item.answer}</p>}
        </article>
      ))}
    </div>
  );
}

function BoardDiagram({ id }: { id: string }) {
  return (
    <figure className="field-diagram-wrap">
      <svg className="field-diagram" viewBox="0 0 640 360" role="img" aria-label={id}>
        <rect x="0" y="0" width="640" height="360" className="diagram-bg" />
        {id === "chess-board" || id === "draughts-board" ? <CheckerBoard kings={id === "chess-board"} /> : null}
        {id === "backgammon-board" ? <BackgammonBoard /> : null}
        {id === "morris-board" ? <MorrisBoard /> : null}
        {id === "mancala-board" ? <MancalaBoard /> : null}
        {id === "gomoku-board" ? <GridBoard size={9} label="Draw 15×15 if you have room" /> : null}
        {id === "battleship-grid" ? <GridBoard size={10} label="A–J across, 1–10 down" /> : null}
        {id === "dots-boxes" ? <DotsBoard /> : null}
        {id === "ultimate-noughts" ? <UltimateBoard /> : null}
        {id === "hangman-board" ? <HangmanBoard /> : null}
        {id === "dungeon-prompt" ? <DungeonBoard /> : null}
        {id === "poker-ranks" ? <PokerRanks /> : null}
      </svg>
      <figcaption>Drawable layout. Copy it onto card, paper, or dirt.</figcaption>
    </figure>
  );
}

function CheckerBoard({ kings }: { kings: boolean }) {
  const cells = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const dark = (row + col) % 2 === 1;
      cells.push(<rect key={`${row}-${col}`} x={160 + col * 40} y={20 + row * 40} width="40" height="40" className={dark ? "diagram-fill" : "diagram-stroke"} />);
    }
  }
  const chessBack = ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"];
  const pieces = kings ? (
    <g className="diagram-label" fontSize="22">
      {chessBack.map((piece, col) => (
        <text key={`b${col}`} x={180 + col * 40} y={48} textAnchor="middle">{piece}</text>
      ))}
      {Array.from({ length: 8 }, (_, col) => (
        <text key={`bp${col}`} x={180 + col * 40} y={88} textAnchor="middle">♟</text>
      ))}
      {Array.from({ length: 8 }, (_, col) => (
        <text key={`wp${col}`} x={180 + col * 40} y={288} textAnchor="middle">♙</text>
      ))}
      {["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"].map((piece, col) => (
        <text key={`w${col}`} x={180 + col * 40} y={328} textAnchor="middle">{piece}</text>
      ))}
    </g>
  ) : null;
  return (
    <g>
      {cells}
      {pieces}
      <text x="320" y="350" textAnchor="middle" className="diagram-label">{kings ? "Chess: 8×8, white at the bottom" : "Draughts: play on the dark squares"}</text>
    </g>
  );
}

function BackgammonBoard() {
  const points = [];
  for (let i = 0; i < 12; i++) {
    const x = 70 + i * 42;
    points.push(<path key={`t${i}`} d={`M${x} 40 L${x + 36} 40 L${x + 18} 150 Z`} className={i % 2 ? "diagram-accent-fill" : "diagram-fill"} />);
    points.push(<path key={`b${i}`} d={`M${x} 320 L${x + 36} 320 L${x + 18} 210 Z`} className={i % 2 ? "diagram-fill" : "diagram-accent-fill"} />);
  }
  return <g>{points}<rect x="300" y="40" width="16" height="280" className="diagram-stroke" /></g>;
}

function MorrisBoard() {
  return (
    <g>
      <rect x="170" y="30" width="300" height="300" className="diagram-stroke" />
      <rect x="220" y="80" width="200" height="200" className="diagram-stroke" />
      <rect x="270" y="130" width="100" height="100" className="diagram-stroke" />
      <path d="M320 30 V130 M320 230 V330 M170 180 H270 M370 180 H470" className="diagram-stroke" />
    </g>
  );
}

function MancalaBoard() {
  const pits = [];
  for (let i = 0; i < 6; i++) {
    pits.push(<ellipse key={`a${i}`} cx={150 + i * 60} cy="130" rx="24" ry="34" className="diagram-fill" />);
    pits.push(<ellipse key={`b${i}`} cx={150 + i * 60} cy="230" rx="24" ry="34" className="diagram-accent-fill" />);
  }
  return (
    <g>
      <ellipse cx="70" cy="180" rx="28" ry="70" className="diagram-stroke" />
      <ellipse cx="570" cy="180" rx="28" ry="70" className="diagram-stroke" />
      {pits}
    </g>
  );
}

function GridBoard({ size, label }: { size: number; label: string }) {
  const lines = [];
  const span = 280;
  const start = 180;
  for (let i = 0; i <= size; i++) {
    const p = start + (span / size) * i;
    lines.push(<path key={`h${i}`} d={`M${start} ${40 + (span / size) * i} H${start + span}`} className="diagram-stroke" />);
    lines.push(<path key={`v${i}`} d={`M${p} 40 V${40 + span}`} className="diagram-stroke" />);
  }
  return <g>{lines}<text x="320" y="345" textAnchor="middle" className="diagram-label">{label}</text></g>;
}

function DotsBoard() {
  const dots = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      dots.push(<circle key={`${row}-${col}`} cx={180 + col * 70} cy={50 + row * 60} r="5" className="diagram-accent-fill" />);
    }
  }
  return <g>{dots}</g>;
}

function UltimateBoard() {
  return (
    <g>
      <rect x="170" y="30" width="300" height="300" className="diagram-stroke" />
      <path d="M270 30 V330 M370 30 V330 M170 130 H470 M170 230 H470" className="diagram-accent" />
      <path d="M203 63 V97 M186 80 H220 M303 63 V97 M286 80 H320 M403 63 V97 M386 80 H420" className="diagram-stroke" />
    </g>
  );
}

function HangmanBoard() {
  return (
    <g>
      <path d="M180 310 H300 M220 310 V60 H340 V100" className="diagram-stroke" />
      <circle cx="340" cy="125" r="22" className="diagram-stroke" />
      <path d="M340 147 V220 M340 170 L300 200 M340 170 L380 200 M340 220 L310 270 M340 220 L370 270" className="diagram-stroke" />
      <path d="M400 250 H430 M445 250 H475 M490 250 H520 M535 250 H565" className="diagram-accent" />
    </g>
  );
}

function DungeonBoard() {
  return (
    <g>
      <rect x="80" y="50" width="140" height="90" className="diagram-fill" />
      <rect x="250" y="50" width="140" height="90" className="diagram-stroke" />
      <rect x="420" y="50" width="140" height="90" className="diagram-fill" />
      <rect x="250" y="180" width="140" height="90" className="diagram-accent-fill" />
      <path d="M220 95 H250 M390 95 H420 M320 140 V180" className="diagram-stroke" />
      <text x="150" y="100" textAnchor="middle" className="diagram-label">Start</text>
      <text x="320" y="230" textAnchor="middle" className="diagram-label">Exit</text>
    </g>
  );
}

function PokerRanks() {
  return (
    <g>
      <text x="40" y="50" className="diagram-label">1 Royal flush</text>
      <text x="40" y="90" className="diagram-label">2 Straight flush</text>
      <text x="40" y="130" className="diagram-label">3 Four of a kind</text>
      <text x="40" y="170" className="diagram-label">4 Full house</text>
      <text x="40" y="210" className="diagram-label">5 Flush</text>
      <text x="340" y="50" className="diagram-label">6 Straight</text>
      <text x="340" y="90" className="diagram-label">7 Three of a kind</text>
      <text x="340" y="130" className="diagram-label">8 Two pair</text>
      <text x="340" y="170" className="diagram-label">9 One pair</text>
      <text x="340" y="210" className="diagram-label">10 High card</text>
    </g>
  );
}
