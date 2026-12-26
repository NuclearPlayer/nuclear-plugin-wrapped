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
uniform vec3 u_purple;

out vec4 fragColor;

const vec2 CENTER = vec2(-0.35, -0.1);
const float RINGS_PER_UNIT = 9.0;
const float OUTLINE_HALF_WIDTH_PX = 1.5;

vec3 ringColor(float ring) {
  float index = mod(ring, 4.0);
  if (index < 1.0) {
    return u_primary;
  }
  if (index < 2.0) {
    return u_yellow;
  }
  if (index < 3.0) {
    return u_cyan;
  }
  return u_purple;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / u_resolution.y;
  vec2 fromCenter = p - CENTER;
  float angle = atan(fromCenter.y, fromCenter.x);

  float radius = length(fromCenter);
  float wobbleStrength = smoothstep(0.05, 0.35, radius);
  float wobble = wobbleStrength * (0.03 * sin(angle * 6.0 + u_time * 1.5) + 0.02 * sin(angle * 11.0 - u_time * 2.3));
  float rings = (radius + wobble) * RINGS_PER_UNIT - u_time * 1.2;

  float distanceToEdgePx = (0.5 - abs(fract(rings) - 0.5)) / fwidth(rings);
  float onOutline = 1.0 - smoothstep(OUTLINE_HALF_WIDTH_PX * u_pixelRatio - 0.5, OUTLINE_HALF_WIDTH_PX * u_pixelRatio + 0.5, distanceToEdgePx);

  fragColor = vec4(mix(ringColor(floor(rings)), u_ink, onOutline), 1.0);
}
`;

export const SOUND_RINGS_SHADER: Shader = {
  source,
  colors: {
    u_ink: '--border',
    u_primary: '--primary',
    u_yellow: '--accent-yellow',
    u_cyan: '--accent-cyan',
    u_purple: '--accent-purple',
  },
};
