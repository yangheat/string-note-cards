const SHARP_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_NOTES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

const MINOR_STEPS = [0, 3, 5, 7, 10];
const MAJOR_STEPS = [0, 2, 4, 7, 9];

const OPEN_STRING_INDEX = {
  6: SHARP_NOTES.indexOf("E"),
  5: SHARP_NOTES.indexOf("A"),
};

export const KEY_OPTIONS = [
  "C",
  "C#",
  "D",
  "Eb",
  "E",
  "F",
  "F#",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];

export function getPentatonicNotes(root, type) {
  const useFlats = root.includes("b");
  const notes = useFlats ? FLAT_NOTES : SHARP_NOTES;
  const steps = type === "major" ? MAJOR_STEPS : MINOR_STEPS;
  const rootIndex = notes.indexOf(root);
  if (rootIndex === -1) return [];
  return steps.map((step) => notes[(rootIndex + step) % 12]);
}

export function getFormula(type) {
  return type === "major" ? "1 • 2 • 3 • 5 • 6" : "1 • b3 • 4 • 5 • b7";
}

export function getRootFret(stringNumber, root) {
  const notes = root.includes("b") ? FLAT_NOTES : SHARP_NOTES;
  const rootIndex = notes.indexOf(root);
  if (rootIndex === -1) return null;
  const openIndex = OPEN_STRING_INDEX[stringNumber];
  if (openIndex === undefined) return null;
  return (rootIndex - openIndex + 12) % 12;
}
