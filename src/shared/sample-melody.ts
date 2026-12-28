// A short melody for the samples of the media player, worked out here so that the samples need no file: 8 bits, 4,000 times a second.
const RATE = 4000;
const NOTE = 0.5;

const bytesOf = (n: number, count: number): number[] => Array.from({ length: count }, (_, place) => Math.floor(n / 256 ** place) % 256);
const lettersOf = (text: string): number[] => [...text].map((letter) => letter.charCodeAt(0));

/** The address of a sound in the WAV format that plays the notes, given in hertz, for half a second each. */
export function melody(notes: readonly number[]): string {
  const sound = notes.flatMap((note) =>
    Array.from({ length: RATE * NOTE }, (_, i) => {
      const fade = Math.min(1, i / 80) * (1 - i / (RATE * NOTE));
      return Math.round(128 + 40 * fade * Math.sin((2 * Math.PI * note * i) / RATE));
    }),
  );
  const format = [
    ...lettersOf('WAVEfmt '),
    ...bytesOf(16, 4),
    ...bytesOf(1, 2),
    ...bytesOf(1, 2),
    ...bytesOf(RATE, 4),
    ...bytesOf(RATE, 4),
    1,
    0,
    8,
    0,
  ];
  const data = [...lettersOf('data'), ...bytesOf(sound.length, 4), ...sound];
  const file = [...lettersOf('RIFF'), ...bytesOf(format.length + data.length, 4), ...format, ...data];
  return `data:audio/wav;base64,${btoa(String.fromCharCode(...file))}`;
}
