export type Rgb = [number, number, number];

let probe: CanvasRenderingContext2D | null = null;

const getProbe = () => {
  if (!probe) {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    probe = canvas.getContext('2d', { willReadFrequently: true });
  }
  if (!probe) {
    throw new Error('Could not create a canvas to read theme colors');
  }
  return probe;
};

export const readThemeColor = (element: Element, variable: string): Rgb => {
  const value = getComputedStyle(element).getPropertyValue(variable).trim();
  const context = getProbe();
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return [red / 255, green / 255, blue / 255];
};
