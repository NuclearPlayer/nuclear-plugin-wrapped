export const HALFTONE_SHADER = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_time;
uniform vec3 u_background;
uniform vec3 u_ink;

out vec4 fragColor;

const float DOT_SPACING_PX = 22.0;
const float DOT_OPACITY = 0.12;

void main() {
  float spacing = DOT_SPACING_PX * u_pixelRatio;
  vec2 cell = floor(gl_FragCoord.xy / spacing);
  vec2 local = fract(gl_FragCoord.xy / spacing) - 0.5;
  float wave = 0.5 + 0.5 * sin(dot(cell, vec2(0.21, 0.13)) - u_time * 0.5);
  float radius = mix(0.06, 0.16, wave);
  float softness = 1.0 / spacing;
  float inDot = 1.0 - smoothstep(radius - softness, radius, length(local));
  fragColor = vec4(mix(u_background, u_ink, inDot * DOT_OPACITY), 1.0);
}
`;
