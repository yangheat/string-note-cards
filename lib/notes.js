const SHARP_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_NOTES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const NATURAL_NOTES = new Set(["C", "D", "E", "F", "G", "A", "B"]);

const OPEN_STRING_INDEX = {
  6: SHARP_NOTES.indexOf("E"),
  5: SHARP_NOTES.indexOf("A"),
};

let lastCardKeys = new Set();

export function normalizeSettings(settings) {
  const strings = [settings.strings[6] && 6, settings.strings[5] && 5].filter(Boolean);
  const legacyMode = settings.notationMode;
  const legacyModes = (() => {
    if (legacyMode === "sharp") return ["sharp"];
    if (legacyMode === "flat") return ["flat"];
    if (legacyMode === "enharmonic") return ["sharp", "flat"];
    if (legacyMode === "typeRandom") return ["natural", "sharp", "flat"];
    return [];
  })();
  const notationModes = Array.isArray(settings.notationModes)
    ? settings.notationModes
    : legacyModes;
  const normalizedModes =
    notationModes.length > 0 ? notationModes : ["natural", "sharp", "flat"];

  return {
    strings,
    fretMin: 0,
    fretMax: 12,
    cardsPerView: clamp(settings.cardsPerView, 1, 6),
    notationModes: normalizedModes,
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function randomInt(min, max) {
  const normalizedMin = Math.min(min, max);
  const normalizedMax = Math.max(min, max);
  return Math.floor(Math.random() * (normalizedMax - normalizedMin + 1)) + normalizedMin;
}

function pickNotation(modes) {
  const pool = modes.length ? modes : ["natural", "sharp", "flat"];
  return pool[Math.floor(Math.random() * pool.length)];
}

function noteFor(stringNumber, fret, notation) {
  const index = (OPEN_STRING_INDEX[stringNumber] + fret) % 12;
  if (notation === "flat") return FLAT_NOTES[index];
  return SHARP_NOTES[index];
}

function buildCard(settings, notation) {
  const stringNumber = settings.strings[Math.floor(Math.random() * settings.strings.length)];
  const startFret = randomInt(settings.fretMin, settings.fretMax);
  const appliedNotation = notation || pickNotation(settings.notationModes);
  return {
    stringNumber,
    startFret,
    startNote: noteFor(stringNumber, startFret, appliedNotation === "flat" ? "flat" : "sharp"),
    notation: appliedNotation,
  };
}

function cardKey(card) {
  return `${card.stringNumber}:${card.startFret}`;
}

function isNaturalCard(card) {
  return NATURAL_NOTES.has(card.startNote);
}

function buildCardWithNotation(settings) {
  const notation = pickNotation(settings.notationModes);
  if (notation !== "natural") {
    return buildConstrainedCard(settings, notation);
  }

  let attempt = 0;
  const maxAttempts = 12;
  let candidate = buildCard(settings, "sharp");
  while (attempt < maxAttempts && !isNaturalCard(candidate)) {
    attempt += 1;
    candidate = buildCard(settings, "sharp");
  }
  candidate.notation = "natural";
  return candidate;
}

function buildConstrainedCard(settings, notation) {
  const maxAttempts = 12;
  let attempt = 0;
  let candidate = buildCard(settings, notation);

  while (attempt < maxAttempts) {
    const isSharp = notation === "sharp" && candidate.startNote.includes("#");
    const isFlat = notation === "flat" && candidate.startNote.includes("b");
    if (isSharp || isFlat) {
      return candidate;
    }
    attempt += 1;
    candidate = buildCard(settings, notation);
  }

  return candidate;
}

export function buildUniqueCards(settings) {
  const cards = [];
  const currentKeys = new Set();
  const maxAttempts = settings.cardsPerView * 12;
  let attempts = 0;

  while (cards.length < settings.cardsPerView && attempts < maxAttempts) {
    attempts += 1;
    const candidate = buildCardWithNotation(settings);
    const key = cardKey(candidate);
    if (currentKeys.has(key)) continue;
    if (lastCardKeys.has(key) && attempts < maxAttempts - 2) continue;
    currentKeys.add(key);
    cards.push(candidate);
  }

  lastCardKeys = currentKeys;
  return cards.length ? cards : [buildCardWithNotation(settings)];
}
