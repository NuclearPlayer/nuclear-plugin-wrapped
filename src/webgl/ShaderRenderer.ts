const MAX_PIXEL_RATIO = 2;

const VERTEX_SHADER = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FULLSCREEN_TRIANGLE = new Float32Array([-1, -1, 3, -1, -1, 3]);

export type UniformValue = number | readonly number[];
export type Uniforms = Record<string, UniformValue>;

export class ShaderRenderer {
  readonly #canvas: HTMLCanvasElement;
  readonly #gl: WebGL2RenderingContext;
  readonly #program: WebGLProgram;
  readonly #resizeObserver: ResizeObserver;
  #pixelRatio = 1;

  constructor(canvas: HTMLCanvasElement, fragmentShader: string) {
    const gl = canvas.getContext('webgl2');
    if (!gl) {
      throw new Error('WebGL2 is not available');
    }

    this.#canvas = canvas;
    this.#gl = gl;
    this.#program = this.#createProgram(fragmentShader);
    this.#uploadTriangle();

    this.#resizeObserver = new ResizeObserver(() => this.#resize());
    this.#resizeObserver.observe(canvas);
    this.#resize();
  }

  draw(uniforms: Uniforms) {
    this.#setUniform('u_resolution', [this.#canvas.width, this.#canvas.height]);
    this.#setUniform('u_pixelRatio', this.#pixelRatio);
    for (const [name, value] of Object.entries(uniforms)) {
      this.#setUniform(name, value);
    }
    this.#gl.drawArrays(this.#gl.TRIANGLES, 0, 3);
  }

  dispose() {
    this.#resizeObserver.disconnect();
    this.#gl.deleteProgram(this.#program);
    this.#gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  #createProgram(fragmentShader: string) {
    const gl = this.#gl;
    const program = gl.createProgram();
    gl.attachShader(program, this.#compile(gl.VERTEX_SHADER, VERTEX_SHADER));
    gl.attachShader(program, this.#compile(gl.FRAGMENT_SHADER, fragmentShader));
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(`Shader linking failed: ${gl.getProgramInfoLog(program)}`);
    }

    gl.useProgram(program);
    return program;
  }

  #compile(type: number, source: string) {
    const gl = this.#gl;
    const shader = gl.createShader(type);
    if (!shader) {
      throw new Error('Could not create a shader');
    }

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(`Shader compilation failed: ${gl.getShaderInfoLog(shader)}`);
    }
    return shader;
  }

  #uploadTriangle() {
    const gl = this.#gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, FULLSCREEN_TRIANGLE, gl.STATIC_DRAW);

    const position = gl.getAttribLocation(this.#program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  }

  #resize() {
    this.#pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
    this.#canvas.width = Math.round(this.#canvas.clientWidth * this.#pixelRatio);
    this.#canvas.height = Math.round(this.#canvas.clientHeight * this.#pixelRatio);
    this.#gl.viewport(0, 0, this.#canvas.width, this.#canvas.height);
  }

  #setUniform(name: string, value: UniformValue) {
    const gl = this.#gl;
    const location = gl.getUniformLocation(this.#program, name);

    if (typeof value === 'number') {
      gl.uniform1f(location, value);
      return;
    }
    if (value.length === 2) {
      gl.uniform2fv(location, value);
      return;
    }
    if (value.length === 3) {
      gl.uniform3fv(location, value);
      return;
    }
    throw new Error(`Uniform ${name} has an unsupported size: ${value.length}`);
  }
}
