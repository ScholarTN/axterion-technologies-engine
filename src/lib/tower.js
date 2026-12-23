/**
 * The Axterion mark as a real-time 3D structure, drawn with plain WebGL.
 * The mark is extruded and cut into horizontal floors, so it can be assembled
 * floor by floor. It stands on a grid that carries moving signals.
 *
 * createTower(canvas, options) returns { set(state), destroy() }, or null when WebGL
 * is unavailable. State values run from 0 to 1:
 *   outline  the drawn frame of the finished form
 *   build    how much of the structure is in place
 *   core     whether the inner form is lit
 *   signal   activity on the ground grid and the light passing up the structure
 */

const FLOORS = 44;
const HEIGHT = 56;
const SCALE = 1 / 28;

// Cross-sections of the mark at height h, taken from the logo's own coordinates.
const shellAt = (h) => {
  const left = 4 + h / 2;
  const right = 60 - h / 2;
  if (h >= 32) return [[left, right]];
  const inner = (h * 14) / 32;
  return [
    [left, 18 + inner],
    [46 - inner, right],
  ];
};
const coreAt = (h) => {
  const left = 23 + (h * 9) / 34;
  const right = 41 - (h * 9) / 34;
  if (h >= 14) return [[left, right]];
  const inner = (h * 3) / 14;
  return [
    [left, 29 + inner],
    [35 - inner, right],
  ];
};

function buildSolid() {
  const data = [];
  const pitch = HEIGHT / FLOORS;

  const quad = (points, normal, level, kind) => {
    for (const i of [0, 1, 2, 0, 2, 3]) data.push(...points[i], ...normal, level, kind);
  };
  const slab = (bottom, top, y0, y1, depth, level, kind) => {
    const x = (value) => (value - 32) * SCALE;
    const [a, b, c, d] = [x(bottom[0]), x(bottom[1]), x(top[1]), x(top[0])];
    const [y, Y, z] = [y0 * SCALE, y1 * SCALE, depth * SCALE];
    quad(
      [
        [a, y, z],
        [b, y, z],
        [c, Y, z],
        [d, Y, z],
      ],
      [0, 0, 1],
      level,
      kind,
    );
    quad(
      [
        [a, y, -z],
        [b, y, -z],
        [c, Y, -z],
        [d, Y, -z],
      ],
      [0, 0, -1],
      level,
      kind,
    );
    quad(
      [
        [a, y, z],
        [a, y, -z],
        [d, Y, -z],
        [d, Y, z],
      ],
      [-0.9, 0.4, 0],
      level,
      kind,
    );
    quad(
      [
        [b, y, z],
        [b, y, -z],
        [c, Y, -z],
        [c, Y, z],
      ],
      [0.9, 0.4, 0],
      level,
      kind,
    );
    quad(
      [
        [d, Y, z],
        [c, Y, z],
        [c, Y, -z],
        [d, Y, -z],
      ],
      [0, 1, 0],
      level,
      kind,
    );
    quad(
      [
        [a, y, z],
        [b, y, z],
        [b, y, -z],
        [a, y, -z],
      ],
      [0, -1, 0],
      level,
      kind,
    );
  };

  for (let floor = 0; floor < FLOORS; floor++) {
    const y0 = floor * pitch;
    const y1 = y0 + pitch * 0.74;
    const level = floor / FLOORS;
    const stack = (sectionAt, depth, kind, limit) => {
      if (y1 > limit) return;
      const lower = sectionAt(y0);
      const upper = sectionAt(y1);
      lower.forEach((span, i) => slab(span, upper[i] ?? span, y0, y1, depth, level, kind));
    };
    stack(shellAt, 7, 0, HEIGHT);
    stack(coreAt, 8.6, 1, 34);
  }
  return new Float32Array(data);
}

/** Grid lines and the drawn frame. Each vertex: position, distance along the line, seed, kind. */
function buildLines() {
  const data = [];
  const line = (from, to, seed, kind) => data.push(...from, 0, seed, kind, ...to, 1, seed, kind);

  const reach = 8;
  for (let i = -reach * 2; i <= reach * 2; i++) {
    const offset = i / 2;
    const seed = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    line([-reach, 0, offset], [reach, 0, offset], seed, 0);
    line([offset, 0, reach], [offset, 0, -reach], (seed + 0.37) % 1, 0);
  }

  const frame = (points, depth) => {
    const at = ([x, y], z) => [(x - 32) * SCALE, (60 - y) * SCALE, z * SCALE];
    points.forEach((point, i) => {
      const next = points[(i + 1) % points.length];
      line(at(point, depth), at(next, depth), 0, 1);
      line(at(point, -depth), at(next, -depth), 0, 1);
      line(at(point, depth), at(point, -depth), 0, 1);
    });
  };
  frame(
    [
      [32, 4],
      [60, 60],
      [46, 60],
      [32, 28],
      [18, 60],
      [4, 60],
    ],
    7,
  );
  frame(
    [
      [32, 26],
      [41, 60],
      [35, 60],
      [32, 46],
      [29, 60],
      [23, 60],
    ],
    8.6,
  );
  return new Float32Array(data);
}

const CAMERA = `
uniform vec2 uOffset; uniform float uYaw, uPitch, uDistance, uAspect, uZoom;
vec3 toView(vec3 p) {
  float c = cos(uYaw), s = sin(uYaw);
  p = vec3(c * p.x + s * p.z, p.y - 0.92, -s * p.x + c * p.z);
  c = cos(uPitch); s = sin(uPitch);
  return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z - uDistance);
}
vec4 project(vec3 v) {
  vec4 clip = vec4(v.x * uZoom / uAspect, v.y * uZoom, (-v.z * 40.1 - 4.0) / 39.9, -v.z);
  clip.xy += uOffset * clip.w;
  return clip;
}`;

const SOLID_VERTEX = `
attribute vec3 aPosition, aNormal; attribute vec2 aMeta;
uniform float uBuild, uTime, uTwist, uMirror;
varying vec3 vNormal, vView; varying float vHeight, vKind, vSettled;
${CAMERA}
void main() {
  float settled = smoothstep(aMeta.x, aMeta.x + 0.22, uBuild * 1.22);
  float loose = 1.0 - settled;
  float angle = loose * 1.5 + uTwist * aMeta.x * aMeta.x;
  float c = cos(angle), s = sin(angle);
  vec3 p = aPosition;
  p.xz = mat2(c, -s, s, c) * p.xz * smoothstep(0.0, 0.3, settled);
  p.y += loose * loose * 1.1;
  vec3 n = aNormal;
  n.xz = mat2(c, -s, s, c) * n.xz;
  vHeight = aPosition.y;
  p.y *= uMirror; n.y *= uMirror;
  c = cos(uYaw); s = sin(uYaw);
  vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
  vView = toView(p);
  vKind = aMeta.y; vSettled = settled;
  gl_Position = project(vView);
}`;

const SOLID_FRAGMENT = `
precision mediump float;
uniform float uCore, uSignal, uTime, uMirror; uniform vec3 uGround;
varying vec3 vNormal, vView; varying float vHeight, vKind, vSettled;
void main() {
  if (vSettled < 0.01) discard;
  vec3 n = normalize(vNormal);
  vec3 eye = normalize(-vView);
  float key = max(dot(n, normalize(vec3(-0.65, 0.55, 0.6))), 0.0);
  float side = max(dot(n, normalize(vec3(0.9, 0.1, 0.35))), 0.0);
  float rim = pow(1.0 - abs(dot(n, eye)), 3.0);
  float top = max(n.y * uMirror, 0.0) * step(0.9, abs(n.y));
  vec3 shell = vec3(0.045, 0.105, 0.215) + vec3(0.13, 0.215, 0.36) * key * (0.55 + 0.45 * vHeight)
    + vec3(0.0, 0.10, 0.34) * side + vec3(0.40, 0.47, 0.55) * top + vec3(0.2, 0.34, 0.6) * rim * 0.6;
  vec3 dull = vec3(0.10, 0.19, 0.33) + vec3(0.16, 0.24, 0.36) * key;
  vec3 lit = vec3(0.04, 0.33, 0.95) + vec3(0.18, 0.28, 0.12) * key + vec3(0.12, 0.2, 0.1) * rim;
  vec3 colour = mix(shell, mix(dull, lit, uCore), vKind);
  float wave = fract(uTime * 0.11) * 3.2 - 0.6;
  float band = exp(-pow((vHeight - wave) * 6.0, 2.0)) * uSignal;
  colour += mix(vec3(0.10, 0.30, 0.62), vec3(0.30, 0.30, 0.05), vKind) * band;
  if (uMirror < 0.0) colour = mix(uGround, colour, 0.42 * exp(-vHeight * 2.6));
  gl_FragColor = vec4(colour, 1.0);
}`;

const LINE_VERTEX = `
attribute vec3 aPosition, aLine;
varying vec3 vWorld, vLine;
${CAMERA}
void main() {
  vWorld = aPosition; vLine = aLine;
  gl_Position = project(toView(aPosition));
}`;

const LINE_FRAGMENT = `
precision mediump float;
uniform float uTime, uSignal, uOutline;
varying vec3 vWorld, vLine;
void main() {
  if (vLine.z > 0.5) {
    float drawn = step(vWorld.y, uOutline * 2.05);
    float tip = exp(-abs(vWorld.y - uOutline * 2.05) * 9.0) * step(uOutline, 0.99);
    gl_FragColor = vec4(mix(vec3(0.48, 0.66, 1.0), vec3(1.0), tip), drawn * (0.6 + tip * 0.4) * step(0.01, uOutline));
    return;
  }
  float fade = 1.0 - smoothstep(1.0, 6.8, length(vWorld.xz));
  float head = fract(uTime * (0.05 + vLine.y * 0.05) + vLine.y * 7.0);
  float trail = head - vLine.x;
  float pulse = step(0.0, trail) * exp(-trail * 26.0) * uSignal * step(0.35, vLine.y);
  gl_FragColor = vec4(mix(vec3(0.40, 0.56, 0.86), vec3(0.45, 0.68, 1.0), pulse), fade * (0.42 + pulse));
}`;

function createProgram(gl, vertex, fragment) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    // Both stages share uniforms, so they must agree on precision.
    gl.shaderSource(
      shader,
      source.includes("precision") ? source : `precision mediump float;${source}`,
    );
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(program, i);
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  return { program, uniforms };
}

function createMesh(gl, { program }, data, layout) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const stride = layout.reduce((sum, [, size]) => sum + size, 0);
  return {
    count: data.length / stride,
    bind() {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      let offset = 0;
      for (const [name, size] of layout) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4);
        offset += size;
      }
    },
  };
}

const approach = (from, to, rate) => from + (to - from) * rate;

export function createTower(canvas, { ground = [11, 31, 58], frame, initial, still = false }) {
  const gl = canvas.getContext("webgl", {
    antialias: true,
    alpha: true,
    premultipliedAlpha: false,
  });
  if (!gl) return null;
  const solid = createProgram(gl, SOLID_VERTEX, SOLID_FRAGMENT);
  const lines = createProgram(gl, LINE_VERTEX, LINE_FRAGMENT);
  if (!solid || !lines) return null;

  const solidMesh = createMesh(gl, solid, buildSolid(), [
    ["aPosition", 3],
    ["aNormal", 3],
    ["aMeta", 2],
  ]);
  const lineMesh = createMesh(gl, lines, buildLines(), [
    ["aPosition", 3],
    ["aLine", 3],
  ]);
  const groundColour = ground.map((channel) => channel / 255);

  const target = { outline: 0, build: 1, core: 1, signal: 1, ...initial };
  const current = still ? { ...target } : { ...target, build: initial?.build ?? 0 };
  const pointer = { x: 0, y: 0 };
  const view = { x: 0, y: 0 };
  let request = 0;
  let visible = false;
  let lost = false;
  let time = 4;
  let last = 0;

  const draw = () => {
    const { width, height } = canvas;
    if (!width || !height || lost) return;
    const aspect = width / height;
    const { offset, zoom, distance = 6.4 } = frame(aspect);
    const values = {
      uYaw: -0.52 + view.x * 0.34 + (still ? 0 : Math.sin(time * 0.16) * 0.12),
      uPitch: 0.2 + view.y * 0.08,
      uDistance: distance,
      uAspect: aspect,
      uZoom: zoom,
      uTime: time,
      uTwist: view.x * 0.22,
      uBuild: current.build,
      uCore: current.core,
      uSignal: current.signal,
      uOutline: current.outline,
    };
    const applyProgram = ({ program, uniforms }, extra = {}) => {
      gl.useProgram(program);
      for (const [name, value] of Object.entries({ ...values, ...extra })) {
        if (uniforms[name]) gl.uniform1f(uniforms[name], value);
      }
      gl.uniform2f(uniforms.uOffset, offset[0], offset[1]);
      if (uniforms.uGround) gl.uniform3fv(uniforms.uGround, groundColour);
    };

    gl.viewport(0, 0, width, height);
    gl.clearColor(...groundColour, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);

    // Reflection first, then the ground lines over it, then the structure itself.
    gl.disable(gl.BLEND);
    solidMesh.bind();
    applyProgram(solid, { uMirror: -1 });
    gl.drawArrays(gl.TRIANGLES, 0, solidMesh.count);
    applyProgram(solid, { uMirror: 1 });
    gl.drawArrays(gl.TRIANGLES, 0, solidMesh.count);

    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    lineMesh.bind();
    applyProgram(lines);
    gl.drawArrays(gl.LINES, 0, lineMesh.count);
    gl.depthMask(true);
  };

  const tick = (now) => {
    const elapsed = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += elapsed;
    const rate = 1 - Math.exp(-elapsed * 3.2);
    for (const key of Object.keys(current))
      current[key] = approach(current[key], target[key], rate);
    view.x = approach(view.x, pointer.x, rate);
    view.y = approach(view.y, pointer.y, rate);
    draw();
    request = requestAnimationFrame(tick);
  };

  const run = () => {
    cancelAnimationFrame(request);
    if (still || !visible || document.hidden || lost) return;
    last = performance.now();
    request = requestAnimationFrame(tick);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    draw();
  };
  const onPointer = (event) => {
    if (event.pointerType === "touch") return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  const onLost = (event) => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(request);
    canvas.style.visibility = "hidden";
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  views.observe(canvas);
  document.addEventListener("visibilitychange", run);
  canvas.addEventListener("webglcontextlost", onLost);
  if (!still) window.addEventListener("pointermove", onPointer, { passive: true });
  resize();

  return {
    set(state) {
      Object.assign(target, state);
      if (still) {
        Object.assign(current, target);
        draw();
      }
    },
    destroy() {
      cancelAnimationFrame(request);
      sizes.disconnect();
      views.disconnect();
      document.removeEventListener("visibilitychange", run);
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
