/**
 * TrustSmokeEffect — WebGL2 FBM smoke emanating from the right side.
 * Uses double domain-warped fractional Brownian motion for organic,
 * non-repeating smoke that slowly drifts upward. Fully transparent
 * background so content and backgrounds always show through.
 */
import { useEffect, useRef } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// FRAGMENT SHADER  — classic FBM smoke (start white → subtract → wisps are blue)
// ─────────────────────────────────────────────────────────────────────────────
const FRAG = `#version 300 es
precision highp float;
out vec4 O;
uniform float time;
uniform vec2  resolution;
uniform vec3  u_color;

#define FC gl_FragCoord.xy
#define R  resolution
#define T  (time * 1.6 + 660.0)

// ── Noise primitives ──────────────────────────────────────────────────────────
float rnd(vec2 p) {
  p  = fract(p * vec2(12.9898, 78.233));
  p += dot(p, p + 34.56);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(rnd(i),            rnd(i + vec2(1,0)), u.x),
    mix(rnd(i + vec2(0,1)), rnd(i + 1.0),      u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 1.0;
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p *= mat2(1.0, -1.2, 0.2, 1.2) * 2.0;
    a *= 0.5;
  }
  return v;
}

// ── Main ──────────────────────────────────────────────────────────────────────
void main() {
  vec2 uv = (FC - 0.5 * R) / R.y;

  // Warp — gives organic, non-repeating smoke shapes
  // Horizontal warp drift leftward
  float n = fbm(uv * 0.28 + vec2(T * 0.03, 0.0));
  n = noise(uv * 3.0 + n * 3.0);

  // Drift direction:
  //   +x  → sampling moves right → pattern appears to move LEFT  (primary)
  //   +y  → very subtle upward drift (secondary)
  vec2 drift = vec2(T * 0.09, T * 0.02);

  // Start white (1,1,1). Subtract FBM (scaled to 0.70 so wisps are thicker):
  //   dense smoke core  = FBM HIGH → col near 0  → dark
  //   wispy smoke edges = FBM LOW  → col near 1  → bright  ← these become slate-grey
  vec3 col = vec3(1.0);
  col.r -= fbm(uv         + drift + n) * 0.70;
  col.g -= fbm(uv * 1.003 + drift + n + 0.003) * 0.70;
  col.b -= fbm(uv * 1.006 + drift + n + 0.006) * 0.70;
  col    = clamp(col, 0.0, 1.0);

  // Tint the bright parts of the smoke with u_color using original mix logic
  vec3 smokeCol = mix(col, u_color, dot(col, vec3(0.21, 0.71, 0.07)));

  // Luminance — 0=dark dense core, 1=bright wispy edge
  float lum = dot(col, vec3(0.299, 0.587, 0.114));

  // Alpha: the BRIGHT wisps are visible, the dark core is transparent
  // → produces glowing wisps on transparent background (adjusted opacity cap to 0.55 for strong visibility)
  float alpha = smoothstep(0.01, 0.45, lum) * 0.55;

  // Left-edge fade: smoke dissolves as it reaches the page centre
  float aspect   = R.x / R.y;
  float leftFade = smoothstep(-aspect * 0.50, aspect * 0.02, uv.x);
  alpha *= leftFade;

  // Fast mount fade-in (visible in < 1 s)
  float boot = clamp(time * 1.5, 0.0, 1.0);
  alpha *= boot;

  // Output: the mixed colored smoke with calculated alpha
  O = vec4(smokeCol, alpha);
}`;

const VERT = `#version 300 es
precision highp float;
in vec4 position;
void main() { gl_Position = position; }`;

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────
export function TrustSmokeEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
    }) as WebGL2RenderingContext | null;
    if (!gl) return;

    // ── Compile helpers ───────────────────────────────────────────────────────
    const makeShader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        console.error('[TrustSmoke] shader error:', gl.getShaderInfoLog(s));
      return s;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, makeShader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, makeShader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
      console.error('[TrustSmoke] link error:', gl.getProgramInfoLog(prog));

    // ── Quad buffer ───────────────────────────────────────────────────────────
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,1,-1,-1,1,1,1,-1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // ── Uniform locations ─────────────────────────────────────────────────────
    const uRes   = gl.getUniformLocation(prog, 'resolution');
    const uTime  = gl.getUniformLocation(prog, 'time');
    const uColor = gl.getUniformLocation(prog, 'u_color');

    // Neutral slate-grey color #64748B → linear RGB
    const neutralSmokeColor = new Float32Array([100 / 255, 116 / 255, 139 / 255]);

    // ── Resize — cap GL pixel budget to viewport size even if CSS is larger ───
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      // Render at actual element size but never exceed viewport to keep perf
      const w = Math.min(canvas.offsetWidth,  window.innerWidth);
      const h = Math.min(canvas.offsetHeight, window.innerHeight);
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Render loop ───────────────────────────────────────────────────────────
    let raf = 0;
    const frame = (now: number) => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform2f(uRes,  canvas.width, canvas.height);
      gl.uniform1f(uTime, now * 1e-3);
      gl.uniform3fv(uColor, neutralSmokeColor);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    // Outer: covers right 62% of the portal section, full height
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '80%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      {/*
        Inner: sticky so the canvas always occupies a viewport-sized slice.
        As the user scrolls down, the smoke sticks to the top and stays visible
        throughout the Trust portal without needing a huge canvas.
      */}
      <div style={{ position: 'sticky', top: 0, height: '100vh' }}>
        <canvas
          ref={canvasRef}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            // Left-edge mask: smoke fades from transparent → visible as it moves right
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 12%, black 35%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 12%, black 35%)',
          }}
        />
      </div>
    </div>
  );
}
