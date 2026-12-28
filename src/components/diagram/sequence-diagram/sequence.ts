// Works out a sequence diagram from its messages: the height of each, the time that a participant is busy, and the space between the participants.

/** One message. The ends are numbers of participants. */
export interface Message {
  readonly from: number;
  readonly to: number;
  /** Whether it answers an earlier message. */
  readonly isReply: boolean;
  /** The length of its label in letters, with room for the step. */
  readonly letters: number;
}

/** The height of a message on the way down, how far its line stops before each end, and how far a message to the sender itself comes back lower. */
export interface Row {
  readonly y: number;
  readonly insets: readonly [number, number];
  readonly drop: number;
}

/** The time that a participant works on a message, from the message to its reply. */
export interface Bar {
  readonly who: number;
  readonly top: number;
  readonly bottom: number;
}

export interface Timeline {
  readonly height: number;
  readonly rows: readonly Row[];
  readonly bars: readonly Bar[];
}

/** The room for a message, and for one that a participant sends to itself, with the height of its loop. */
const [ROOM, LOOP_ROOM, LOOP] = [44, 68, 32];
/** Half the width of the bar of a busy participant. */
export const HALF_BAR = 5;

const isLoop = ({ from, to }: Message): boolean => from === to;

interface Span {
  readonly who: number;
  readonly first: number;
  readonly last: number;
}

/** From which message to which reply each participant is busy. A reply belongs to the latest open message of the two. A message without a reply makes nobody busy. */
function spansOf(messages: readonly Message[]): Span[] {
  const spans: Span[] = [];
  const open: { readonly who: number; readonly caller: number; readonly first: number }[] = [];
  messages.forEach((message, index) => {
    if (isLoop(message)) {
      return;
    }
    if (!message.isReply) {
      open.push({ who: message.to, caller: message.from, first: index });
      return;
    }
    const at = open.findLastIndex(({ who, caller }) => who === message.from && caller === message.to);
    for (const { who, first } of at < 0 ? [] : open.splice(at, 1)) {
      spans.push({ who, first, last: index });
    }
  });
  return spans;
}

/** When everything happens, from the top down. */
export function timelineOf(messages: readonly Message[]): Timeline {
  const spans = spansOf(messages);
  const insetAt = (who: number, index: number): number =>
    spans.some((span) => span.who === who && span.first <= index && index <= span.last) ? HALF_BAR : 0;
  let height = 0;
  const rows = messages.map((message, index): Row => {
    const room = isLoop(message) ? LOOP_ROOM : ROOM;
    const y = height + (room - (isLoop(message) ? LOOP : 0)) / 2;
    height += room;
    return { y, insets: [insetAt(message.from, index), insetAt(message.to, index)], drop: isLoop(message) ? LOOP : 0 };
  });
  const bars = spans.map(({ who, first, last }) => ({ who, top: rows[first]?.y ?? 0, bottom: rows[last]?.y ?? 0 }));
  return { height: height + ROOM / 2, rows, bars };
}

/**
 * How many letters the space after each participant has to hold. A message over several spaces needs only one that holds its label, and takes the widest. The
 * space after the last participant is for the messages it sends to itself.
 */
export function spacesOf(messages: readonly Message[], participants: number): number[] {
  const spaces = Array.from({ length: participants }, () => 0);
  const spanOf = ({ from, to }: Message): number => Math.abs(from - to);
  for (const message of messages.toSorted((a, b) => spanOf(a) - spanOf(b))) {
    const first = Math.min(message.from, message.to);
    const across = spaces.slice(first, first + Math.max(1, spanOf(message)));
    const widest = Math.max(...across);
    spaces[first + across.indexOf(widest)] = Math.max(widest, message.letters);
  }
  return spaces;
}
