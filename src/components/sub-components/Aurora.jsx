import { useEffect, useRef } from "react";

const vertex = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";

// Layered noise bends itself into slow ribbons of violet and pink light.
const fragment = `
precision highp float;
uniform vec2 size;
uniform vec2 mouse;
uniform float time;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float aspect = size.x / size.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * 1.5;
  vec2 m = vec2(mouse.x * aspect, mouse.y) * 1.5;
  float near = exp(-dot(p - m, p - m) * 2.2);
  float t = time * 0.09;

  vec2 q = vec2(fbm(p + t), fbm(p + vec2(4.2, 1.3) - t * 0.8));
  vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 1.4),
                fbm(p + 2.6 * q + vec2(8.3, 2.8) - t) + near * 0.25);
  float f = fbm(p + 2.4 * r);

  float ribbon = smoothstep(0.38, 0.78, f);
  vec3 night = vec3(0.059, 0.043, 0.102);
  vec3 color = night;
  color = mix(color, vec3(0.33, 0.13, 0.78), ribbon * 0.95);
  color = mix(color, vec3(0.80, 0.22, 0.58), smoothstep(0.52, 0.85, r.y) * ribbon * 0.8);
  color += vec3(0.30, 0.16, 0.62) * near * 0.28;

  // Calmer behind the text on wide screens, and gone by the bottom edge
  float side = aspect > 1.1 ? mix(0.42, 1.0, smoothstep(0.2, 0.75, uv.x)) : 0.55;
  color = mix(night, color, side * smoothstep(0.0, 0.32, uv.y));
  color += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
  gl_FragColor = vec4(color, 1.0);
}`;

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
};

/* Animated background. Without WebGL the section's CSS glow shows instead. */
export default function Aurora() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return;

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const [uSize, uMouse, uTime] = [uniform("size"), uniform("mouse"), uniform("time")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0.75, y: 0.6, toX: 0.75, toY: 0.6 };
    let frame = 0;
    let detail = 1;
    let last = 0;
    let slow = 0;
    let visible = true;

    const draw = (now) => {
      mouse.x += (mouse.toX - mouse.x) * 0.04;
      mouse.y += (mouse.toY - mouse.y) * 0.04;
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, now / 1000 + 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const fit = () => {
      const scale = Math.min(0.5, 720 / canvas.clientWidth) * detail;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const loop = (now) => {
      // On a device that keeps dropping frames, draw fewer pixels.
      slow = now - last > 24 ? slow + 1 : Math.max(0, slow - 1);
      last = now;
      if (slow > 20 && detail > 0.3) {
        detail *= 0.7;
        slow = 0;
        fit();
      }
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    // Runs only while the intro is on screen; a still picture for reduced motion.
    const update = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches) draw(0);
      else if (visible) frame = requestAnimationFrame(loop);
    };

    // The light is soft, so a small canvas scaled up looks the same and stays fast.
    const resize = new ResizeObserver(() => {
      fit();
      draw(reduced.matches ? 0 : performance.now());
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const move = (e) => {
      const box = canvas.getBoundingClientRect();
      mouse.toX = (e.clientX - box.left) / box.width;
      mouse.toY = 1 - (e.clientY - box.top) / box.height;
    };

    resize.observe(canvas);
    onScreen.observe(canvas);
    reduced.addEventListener("change", update);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      reduced.removeEventListener("change", update);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
