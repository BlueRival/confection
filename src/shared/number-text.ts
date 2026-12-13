// How a number is written for a reader: with a comma between thousands and up to ten decimals (1,280 and 1,707.5). The slider shows its value this way, and so does any page that writes a width beside it.

export const numberText = (n: number): string => n.toLocaleString('en-US', { maximumFractionDigits: 10 });
