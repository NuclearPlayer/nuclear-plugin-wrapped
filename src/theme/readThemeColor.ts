export type Rgb = [number, number, number];

let colorProbe: CanvasRenderingContext2D | null = null;

const getColorProbe = () => {
  if (colorProbe) {
    return colorProbe;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  colorProbe = canvas.getContext('2d', { willReadFrequently: true });
  if (!colorProbe) {
    throw new Error('Could not create a canvas to read theme colors');
  }
  return colorProbe;
};

export const readThemeColor = (variable: string): Rgb => {
  const cssColor = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();

  const probe = getColorProbe();
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = cssColor;
  probe.fillRect(0, 0, 1, 1);

  const [red, green, blue] = probe.getImageData(0, 0, 1, 1).data;
  return [red / 255, green / 255, blue / 255];
};
