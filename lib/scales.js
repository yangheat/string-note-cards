const SHARP_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_NOTES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

const OPEN_STRING_INDEX = {
  6: SHARP_NOTES.indexOf("E"),
  5: SHARP_NOTES.indexOf("A"),
  4: SHARP_NOTES.indexOf("D"),
  3: SHARP_NOTES.indexOf("G"),
  2: SHARP_NOTES.indexOf("B"),
  1: SHARP_NOTES.indexOf("E"),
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

export const SCALE_DEFINITIONS = {
  major: {
    label: "Major (Ionian)",
    steps: [0, 2, 4, 5, 7, 9, 11],
    degrees: ["1", "2", "3", "4", "5", "6", "7"],
    formula: "1 • 2 • 3 • 4 • 5 • 6 • 7",
    related: ["major-pentatonic", "relative-minor", "mixolydian"],
  },
  "natural-minor": {
    label: "Natural Minor (Aeolian)",
    steps: [0, 2, 3, 5, 7, 8, 10],
    degrees: ["1", "2", "b3", "4", "5", "b6", "b7"],
    formula: "1 • 2 • b3 • 4 • 5 • b6 • b7",
    related: ["minor-pentatonic", "relative-major", "dorian"],
  },
  "major-pentatonic": {
    label: "Major Pentatonic",
    steps: [0, 2, 4, 7, 9],
    degrees: ["1", "2", "3", "5", "6"],
    formula: "1 • 2 • 3 • 5 • 6",
    related: ["major", "minor-pentatonic"],
  },
  "minor-pentatonic": {
    label: "Minor Pentatonic",
    steps: [0, 3, 5, 7, 10],
    degrees: ["1", "b3", "4", "5", "b7"],
    formula: "1 • b3 • 4 • 5 • b7",
    related: ["natural-minor", "blues"],
  },
  blues: {
    label: "Blues",
    steps: [0, 3, 5, 6, 7, 10],
    degrees: ["1", "b3", "4", "b5", "5", "b7"],
    formula: "1 • b3 • 4 • b5 • 5 • b7",
    related: ["minor-pentatonic"],
  },
  dorian: {
    label: "Dorian",
    steps: [0, 2, 3, 5, 7, 9, 10],
    degrees: ["1", "2", "b3", "4", "5", "6", "b7"],
    formula: "1 • 2 • b3 • 4 • 5 • 6 • b7",
    related: ["natural-minor", "mixolydian"],
  },
  mixolydian: {
    label: "Mixolydian",
    steps: [0, 2, 4, 5, 7, 9, 10],
    degrees: ["1", "2", "3", "4", "5", "6", "b7"],
    formula: "1 • 2 • 3 • 4 • 5 • 6 • b7",
    related: ["major", "dorian"],
  },
};

const RELATED_LABELS = {
  "major-pentatonic": "Major pentatonic",
  "minor-pentatonic": "Minor pentatonic",
  "relative-minor": "Relative minor (6th degree)",
  "relative-major": "Relative major (3rd degree)",
  mixolydian: "Mixolydian mode",
  dorian: "Dorian mode",
  blues: "Blues scale",
};

export function getScaleNotes(root, scaleKey) {
  const definition = SCALE_DEFINITIONS[scaleKey];
  if (!definition) return [];
  const notes = root.includes("b") ? FLAT_NOTES : SHARP_NOTES;
  const rootIndex = notes.indexOf(root);
  if (rootIndex === -1) return [];
  return definition.steps.map((step) => notes[(rootIndex + step) % 12]);
}

export function getScaleDegrees(scaleKey) {
  return SCALE_DEFINITIONS[scaleKey]?.degrees || [];
}

export function getScaleFormula(scaleKey) {
  return SCALE_DEFINITIONS[scaleKey]?.formula || "";
}

export function getRelatedScales(scaleKey) {
  const related = SCALE_DEFINITIONS[scaleKey]?.related || [];
  return related.map((key) => ({
    key,
    label: RELATED_LABELS[key] || key,
  }));
}

export function getRootFret(stringNumber, root) {
  const notes = root.includes("b") ? FLAT_NOTES : SHARP_NOTES;
  const rootIndex = notes.indexOf(root);
  if (rootIndex === -1) return null;
  const openIndex = OPEN_STRING_INDEX[stringNumber];
  if (openIndex === undefined) return null;
  return (rootIndex - openIndex + 12) % 12;
}

export function getFretboardPoints({ root, scaleKey, maxFret = 12 }) {
  const notes = getScaleNotes(root, scaleKey);
  const degrees = getScaleDegrees(scaleKey);
  const noteMap = new Map();
  notes.forEach((note, index) => noteMap.set(note, degrees[index] || ""));
  const palette = root.includes("b") ? FLAT_NOTES : SHARP_NOTES;

  const points = [];
  for (let stringNumber = 6; stringNumber >= 1; stringNumber -= 1) {
    const openIndex = OPEN_STRING_INDEX[stringNumber];
    for (let fret = 0; fret <= maxFret; fret += 1) {
      const note = palette[(openIndex + fret) % 12];
      if (!noteMap.has(note)) continue;
      points.push({
        stringNumber,
        fret,
        note,
        degree: noteMap.get(note),
        isRoot: note === root,
      });
    }
  }
  return points;
}
