import type { Shader } from './SlideBackground';

const source = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_time;
uniform vec3 u_background;
uniform vec3 u_ink;
uniform vec3 u_primary;
uniform vec3 u_yellow;
uniform vec3 u_cyan;
uniform vec3 u_purple;
uniform vec3 u_orange;

out vec4 fragColor;

const int LAYERS = 5;
const float BACK_LAYER_HEIGHT = 0.82;
const float LAYER_SPACING = 0.15;
const float OUTLINE_HALF_WIDTH_PX = 1.5;
const vec2 SHADOW_OFFSET_PX = vec2(12.0, 6.0);
const vec3 LUMINANCE_WEIGHTS = vec3(0.2126, 0.7152, 0.0722);

vec3 layerColor(int layer) {
  if (layer == 0) {
    return u_purple;
  }
  if (layer == 1) {
    return u_cyan;
  }
  if (layer == 2) {
    return u_yellow;
  }
  if (layer == 3) {
    return u_orange;
  }
  return u_primary;
}

vec3 shadowColor() {
  float inkIsLighter = step(dot(u_background, LUMINANCE_WEIGHTS), dot(u_ink, LUMINANCE_WEIGHTS));
  return mix(u_ink, u_background * 0.55, inkIsLighter);
}

float layerEdge(int layer, float x) {
  float depth = float(layer);
  float base = BACK_LAYER_HEIGHT - depth * LAYER_SPACING;
  float amplitude = 0.035 + 0.008 * depth;
  float frequency = 1.5 + 0.3 * depth;
  float speed = 0.1 + 0.05 * depth;
  float phase = depth * 1.7;
  float drift = x + u_time * 0.02 * (depth + 1.0);

  return base + amplitude * (
    sin(drift * frequency + u_time * speed + phase)
    + 0.45 * sin(drift * frequency * 1.9 - u_time * speed * 0.7 + phase * 2.3)
  );
}

float coverage(float signedDistance) {
  return clamp(signedDistance / fwidth(signedDistance) + 0.5, 0.0, 1.0);
}

float outline(float signedDistance) {
  float distancePx = abs(signedDistance) / fwidth(signedDistance);
  float halfWidth = OUTLINE_HALF_WIDTH_PX * u_pixelRatio;
  return 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, distancePx);
}

void main() {
  vec2 p = gl_FragCoord.xy / u_resolution.y;
  vec2 shadowOffset = SHADOW_OFFSET_PX * u_pixelRatio / u_resolution.y;
  vec3 shadow = shadowColor();
  vec3 color = u_background;

  for (int layer = 0; layer < LAYERS; layer++) {
    float shadowDistance = layerEdge(layer, p.x - shadowOffset.x) + shadowOffset.y - p.y;
    color = mix(color, shadow, coverage(shadowDistance));

    float edgeDistance = layerEdge(layer, p.x) - p.y;
    color = mix(color, layerColor(layer), coverage(edgeDistance));
    color = mix(color, u_ink, outline(edgeDistance));
  }

  fragColor = vec4(color, 1.0);
}
`;

export const PAPER_LAYERS_SHADER: Shader = {
  source,
  colors: {
    u_background: '--background',
    u_ink: '--border',
    u_primary: '--primary',
    u_yellow: '--accent-yellow',
    u_cyan: '--accent-cyan',
    u_purple: '--accent-purple',
    u_orange: '--accent-orange',
  },
};
