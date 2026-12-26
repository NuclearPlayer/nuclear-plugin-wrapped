import type { Shader } from './SlideBackground';

const source = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_time;
uniform vec3 u_ink;
uniform vec3 u_primary;
uniform vec3 u_yellow;
uniform vec3 u_cyan;
uniform vec3 u_orange;
uniform vec3 u_purple;

out vec4 fragColor;

const float STRIPES_PER_UNIT = 5.0;
const float OUTLINE_HALF_WIDTH_PX = 1.5;

vec3 stripeColor(float stripe) {
  float index = mod(stripe, 5.0);
  if (index < 1.0) {
    return u_primary;
  }
  if (index < 2.0) {
    return u_yellow;
  }
  if (index < 3.0) {
    return u_cyan;
  }
  if (index < 4.0) {
    return u_orange;
  }
  return u_purple;
}

void main() {
  vec2 p = gl_FragCoord.xy / u_resolution.y;

  float melt = 0.25 * sin(p.y * 3.0 + u_time * 0.8)
    + 0.18 * sin(p.x * 2.3 - u_time * 0.6 + sin(p.y * 4.0 + u_time));
  float stripes = (p.x * 1.2 + p.y * 0.6 + melt) * STRIPES_PER_UNIT - u_time * 0.3;

  float distanceToEdgePx = (0.5 - abs(fract(stripes) - 0.5)) / fwidth(stripes);
  float onOutline = 1.0 - smoothstep(OUTLINE_HALF_WIDTH_PX * u_pixelRatio - 0.5, OUTLINE_HALF_WIDTH_PX * u_pixelRatio + 0.5, distanceToEdgePx);

  fragColor = vec4(mix(stripeColor(floor(stripes)), u_ink, onOutline), 1.0);
}
`;

export const LIQUID_STRIPES_SHADER: Shader = {
  source,
  colors: {
    u_ink: '--border',
    u_primary: '--primary',
    u_yellow: '--accent-yellow',
    u_cyan: '--accent-cyan',
    u_orange: '--accent-orange',
    u_purple: '--accent-purple',
  },
};
