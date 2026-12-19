export const MORSE: Record<string, string> = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "/": "-..-.",
  "-": "-....-",
  "(": "-.--.",
  ")": "-.--.-",
};

const REVERSE = Object.fromEntries(
  Object.entries(MORSE).map(([letter, code]) => [code, letter]),
);

export function textToMorse(text: string): string {
  return text
    .toUpperCase()
    .split("")
    .map((ch) => {
      if (ch === " ") return "/";
      return MORSE[ch] ?? "";
    })
    .filter(Boolean)
    .join(" ");
}

export function morseToText(morse: string): string {
  return morse
    .trim()
    .split(/\s+/)
    .map((token) => {
      if (token === "/" || token === "|") return " ";
      return REVERSE[token] ?? "";
    })
    .join("");
}

export function morseTimeline(morse: string, unitMs = 80): Array<{ on: boolean; ms: number }> {
  const events: Array<{ on: boolean; ms: number }> = [];
  const tokens = morse.trim().split(/\s+/);
  tokens.forEach((token, tokenIndex) => {
    if (token === "/") {
      events.push({ on: false, ms: unitMs * 7 });
      return;
    }
    [...token].forEach((symbol, symbolIndex) => {
      events.push({ on: true, ms: symbol === "-" ? unitMs * 3 : unitMs });
      if (symbolIndex < token.length - 1) events.push({ on: false, ms: unitMs });
    });
    if (tokenIndex < tokens.length - 1 && tokens[tokenIndex + 1] !== "/") {
      events.push({ on: false, ms: unitMs * 3 });
    }
  });
  return events;
}
