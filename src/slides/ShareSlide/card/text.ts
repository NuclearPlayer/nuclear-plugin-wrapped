import { sumBy } from 'es-toolkit';

import type { Rect } from './layout';

type TextStyle = {
  fontFamily: string;
  sizePx: number;
  lineHeight: number;
  color: string;
};

export type WrappedText = {
  style: TextStyle;
  lines: string[];
  widthPx: number;
};

export const font = (family: string, sizePx: number) =>
  `700 ${sizePx}px ${family}`;

const joinWords = (line: string, word: string) => {
  if (line === '') {
    return word;
  }
  return `${line} ${word}`;
};

export const wrapText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  style: TextStyle,
  widthPx: number,
): WrappedText => {
  ctx.font = font(style.fontFamily, style.sizePx);
  const lines = [''];
  for (const word of text.split(/\s+/)) {
    const joined = joinWords(lines[lines.length - 1], word);
    if (ctx.measureText(joined).width <= widthPx) {
      lines[lines.length - 1] = joined;
    } else {
      lines.push(word);
    }
  }
  return { style, lines: lines.filter((line) => line !== ''), widthPx };
};

const lineHeightPx = ({ style }: WrappedText) =>
  style.sizePx * style.lineHeight;

export const textHeight = (parts: WrappedText[]) =>
  sumBy(parts, (part) => part.lines.length * lineHeightPx(part));

export const drawWrappedText = (
  ctx: CanvasRenderingContext2D,
  parts: WrappedText[],
  x: number,
  top: number,
) => {
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  let lineTop = top;
  for (const part of parts) {
    ctx.font = font(part.style.fontFamily, part.style.sizePx);
    ctx.fillStyle = part.style.color;
    for (const line of part.lines) {
      ctx.fillText(line, x, lineTop + lineHeightPx(part) / 2, part.widthPx);
      lineTop += lineHeightPx(part);
    }
  }
};

export const drawCenteredText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  rect: Rect,
  color: string,
) => {
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, rect.x + rect.width / 2, rect.y + rect.height / 2);
};
