"use client";

import { useEffect, useRef } from "react";

const vertexShaderSource = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision mediump float;

uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;
varying vec2 v_uv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = v_uv;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;

  vec2 pointer = u_pointer;
  pointer.x *= u_resolution.x / u_resolution.y;
  float drift = u_time * 0.075;
  float pull = exp(-length(p - pointer) * 0.72) * 0.18;
  float wave = sin(p.x * 1.15 + sin(p.y * 1.45 + drift) * 0.72 + drift);
  wave += cos(p.y * 1.02 - p.x * 0.42 - drift * 0.8) * 0.36;
  float thread = 1.0 - smoothstep(0.012, 0.055, abs(p.y * 0.42 - wave * 0.28 - pull));
  float secondary = 1.0 - smoothstep(0.008, 0.038, abs(p.x * 0.3 + p.y * 0.7 + sin(p.x * 1.2 + drift) * 0.18));
  float lilacGlow = exp(-length(p - vec2(0.24, 0.12)) * 1.65);
  float emberGlow = exp(-length(p - vec2(-0.88, -0.5)) * 2.4);
  float vignette = smoothstep(1.6, 0.12, length(p * vec2(0.62, 0.82)));
  float grain = (hash(gl_FragCoord.xy + floor(u_time * 8.0)) - 0.5) * 0.018;

  vec3 color = vec3(0.043, 0.051, 0.102);
  color += vec3(0.12, 0.13, 0.31) * lilacGlow * 0.78;
  color += vec3(0.27, 0.07, 0.045) * emberGlow * 0.42;
  color += vec3(0.24, 0.25, 0.62) * thread * vignette * 0.29;
  color += vec3(0.23, 0.28, 0.55) * secondary * vignette * 0.11;
  color += grain;

  gl_FragColor = vec4(color, 0.88);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  console.error("Portal shader compilation failed:", gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
}

export function PortalShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const surface = canvas;
    const context = gl;

    const vertexShader = compileShader(context, context.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = compileShader(context, context.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) context.deleteShader(vertexShader);
      if (fragmentShader) context.deleteShader(fragmentShader);
      return;
    }

    const program = context.createProgram();
    if (!program) {
      context.deleteShader(vertexShader);
      context.deleteShader(fragmentShader);
      return;
    }
    context.attachShader(program, vertexShader);
    context.attachShader(program, fragmentShader);
    context.linkProgram(program);
    context.deleteShader(vertexShader);
    context.deleteShader(fragmentShader);

    if (!context.getProgramParameter(program, context.LINK_STATUS)) {
      console.error("Portal shader program linking failed:", context.getProgramInfoLog(program));
      context.deleteProgram(program);
      return;
    }

    const buffer = context.createBuffer();
    if (!buffer) {
      context.deleteProgram(program);
      return;
    }
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.bufferData(
      context.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      context.STATIC_DRAW
    );

    context.useProgram(program);
    const position = context.getAttribLocation(program, "a_position");
    context.enableVertexAttribArray(position);
    context.vertexAttribPointer(position, 2, context.FLOAT, false, 0, 0);

    const resolutionLocation = context.getUniformLocation(program, "u_resolution");
    const pointerLocation = context.getUniformLocation(program, "u_pointer");
    const timeLocation = context.getUniformLocation(program, "u_time");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = [0.18, 0.12];
    let frame = 0;
    let elapsed = 0;
    let lastTime = 0;
    let lastRender = 0;

    function resize() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      const width = Math.max(1, Math.floor(window.innerWidth * pixelRatio));
      const height = Math.max(1, Math.floor(window.innerHeight * pixelRatio));
      window.cancelAnimationFrame(frame);
      if (surface.width !== width || surface.height !== height) {
        surface.width = width;
        surface.height = height;
      }
      context.viewport(0, 0, width, height);
      context.uniform2f(resolutionLocation, width, height);
      draw(performance.now());
    }

    function draw(now: number) {
      if (!reducedMotion.matches && lastRender && now - lastRender < 32) {
        frame = window.requestAnimationFrame(draw);
        return;
      }
      const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
      lastTime = now;
      lastRender = now;
      if (!reducedMotion.matches) elapsed += delta;
      context.uniform1f(timeLocation, elapsed);
      context.uniform2f(pointerLocation, pointer[0], pointer[1]);
      context.drawArrays(context.TRIANGLES, 0, 6);
      if (!reducedMotion.matches && !document.hidden) {
        frame = window.requestAnimationFrame(draw);
      }
    }

    function onPointerMove(event: PointerEvent) {
      pointer[0] = (event.clientX / window.innerWidth) * 2 - 1;
      pointer[1] = 1 - (event.clientY / window.innerHeight) * 2;
    }

    function onVisibilityChange() {
      if (!document.hidden && !reducedMotion.matches) {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(draw);
      }
    }

    function onMotionChange() {
      window.cancelAnimationFrame(frame);
      lastTime = 0;
      draw(performance.now());
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
      context.deleteBuffer(buffer);
      context.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} className="portal-canvas" aria-hidden="true" />;
}
