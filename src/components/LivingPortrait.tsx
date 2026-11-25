import React, { useEffect, useRef } from 'react';

export const LivingPortrait: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!canvas || !wrap) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
    });
    if (!gl) return;

    let cleanup = false;
    let animId = 0;

    const OVER = 1.7;
    const N = 72;
    const M = N + 1;
    const SPAN = OVER / N;
    const ORIGIN = 0.5 - OVER / 2;
    const WOBBLE = 2.3 * 2 * Math.PI;
    const REACH = 0.085 / SPAN;
    const C = REACH * WOBBLE;
    const GAMMA = 2 * 0.14 * WOBBLE;
    const NU = 0.2 * C;

    const VS = `attribute vec2 a, d; attribute float s; varying vec2 vUv; varying float vS;
      uniform vec2 lean; uniform float overS;
      void main(){ vUv = a; vS = s; vec2 p = a + d + lean; gl_Position = vec4(vec2(p.x-.5, .5-p.y)*2./overS, 0., 1.); }`;

    const FS = `precision highp float; varying vec2 vUv; varying float vS;
      uniform sampler2D faceA, faceB;
      uniform float fade;
      void main(){
        if(vUv.x<0.||vUv.y<0.||vUv.x>1.||vUv.y>1.){ gl_FragColor = vec4(0.); return; }
        vec4 colA = texture2D(faceA, vUv);
        vec4 colB = texture2D(faceB, vUv);
        vec4 c = mix(colA, colB, fade);
        if(c.a < 0.02){ gl_FragColor = vec4(0.); return; }
        gl_FragColor = vec4(c.rgb * vS * c.a, c.a);
      }`;

    const sh = (t: number, s: string) => {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    gl.useProgram(pr);

    const U: Record<string, any> = { over_: gl.getUniformLocation(pr, 'overS') };
    for (const n of ['lean', 'faceA', 'faceB', 'fade']) {
      U[n] = gl.getUniformLocation(pr, n);
    }
    gl.uniform1f(U.over_, OVER);
    gl.uniform1i(U.faceA, 0);
    gl.uniform1i(U.faceB, 1);

    const count = M * M;
    const ux = new Float32Array(count), uy = new Float32Array(count);
    const vx = new Float32Array(count), vy = new Float32Array(count);
    const rest = new Float32Array(count * 2), dyn = new Float32Array(count * 3);
    const sx = new Float32Array(count), sy = new Float32Array(count);

    for (let j = 0, k = 0; j < M; j++) {
      for (let i = 0; i < M; i++) {
        rest[k++] = ORIGIN + i * SPAN;
        rest[k++] = ORIGIN + j * SPAN;
      }
    }

    const idx = new Uint16Array(N * N * 6);
    for (let j = 0, k = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const a = j * M + i, b = a + 1, c = a + M, d = c + 1;
        idx[k++] = a; idx[k++] = c; idx[k++] = b;
        idx[k++] = b; idx[k++] = c; idx[k++] = d;
      }
    }

    const restBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, restBuf);
    gl.bufferData(gl.ARRAY_BUFFER, rest, gl.STATIC_DRAW);
    const aa = gl.getAttribLocation(pr, 'a');
    gl.enableVertexAttribArray(aa);
    gl.vertexAttribPointer(aa, 2, gl.FLOAT, false, 0, 0);

    const dynBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
    gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
    const ad = gl.getAttribLocation(pr, 'd'), as = gl.getAttribLocation(pr, 's');
    gl.enableVertexAttribArray(ad);
    gl.vertexAttribPointer(ad, 2, gl.FLOAT, false, 12, 0);
    gl.enableVertexAttribArray(as);
    gl.vertexAttribPointer(as, 1, gl.FLOAT, false, 12, 8);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    let brush: any = null;
    function takeHold(u: number, v: number, radius = 0.22) {
      const list: any[] = [];
      for (let k = 0; k < count; k++) {
        const dx = rest[k * 2] + ux[k] - u, dy = rest[k * 2 + 1] + uy[k] - v;
        const w = Math.exp(-(dx * dx + dy * dy) / (radius * radius));
        if (w > 0.02) list.push([k, w, ux[k], uy[k]]);
      }
      brush = { u, v, list, px: 0, py: 0 };
    }

    const GAP = SPAN * 0.34;
    const lineA = new Float32Array(M), lineB = new Float32Array(M), lineP = new Float32Array(M);
    function order(start: number, stride: number, field: Float32Array, base: Float32Array) {
      for (let i = 0; i < M; i++) { const k = start + i * stride; lineP[i] = base[k] + field[k]; }
      lineA[0] = lineP[0]; for (let i = 1; i < M; i++) lineA[i] = Math.max(lineP[i], lineA[i - 1] + GAP);
      lineB[N] = lineP[N]; for (let i = N - 1; i >= 0; i--) lineB[i] = Math.min(lineP[i], lineB[i + 1] - GAP);
      for (let i = 0; i < M; i++) { const k = start + i * stride; field[k] = (lineA[i] + lineB[i]) / 2 - base[k]; }
    }
    const restX = new Float32Array(count), restY = new Float32Array(count);
    for (let k = 0; k < count; k++) { restX[k] = rest[k * 2]; restY[k] = rest[k * 2 + 1]; }
    function untangle() {
      for (let pass = 0; pass < 2; pass++) {
        for (let j = 0; j < M; j++) order(j * M, 1, sx, restX);
        for (let i = 0; i < M; i++) order(i, M, sy, restY);
      }
    }

    const H = 1 / 240;
    let simLeft = 0;
    function step(dt: number) {
      const c2 = C * C, wo2 = WOBBLE * WOBBLE;
      for (let j = 1; j < N; j++) for (let i = 1; i < N; i++) {
        const k = j * M + i, l = k - 1, r = k + 1, t = k - M, b = k + M;
        const lx = ux[l] + ux[r] + ux[t] + ux[b] - 4 * ux[k], ly = uy[l] + uy[r] + uy[t] + uy[b] - 4 * uy[k];
        const lvx = vx[l] + vx[r] + vx[t] + vx[b] - 4 * vx[k], lvy = vy[l] + vy[r] + vy[t] + vy[b] - 4 * vy[k];
        vx[k] += (c2 * lx - wo2 * ux[k] - GAMMA * vx[k] + NU * lvx) * dt;
        vy[k] += (c2 * ly - wo2 * uy[k] - GAMMA * vy[k] + NU * lvy) * dt;
      }
      if (brush) for (const [k, w, u0, v0] of brush.list) {
        const K = 3000 * w, D = 90 * w;
        vx[k] += ((u0 + brush.px * w - ux[k]) * K - vx[k] * D) * dt;
        vy[k] += ((v0 + brush.py * w - uy[k]) * K - vy[k] * D) * dt;
      }
      for (let k = 0; k < count; k++) { ux[k] += vx[k] * dt; uy[k] += vy[k] * dt; }
    }

    function poke(u: number, v: number, dx: number, dy: number, radius = 0.09) {
      for (let k = 0; k < count; k++) {
        const ax = rest[k * 2] - u, ay = rest[k * 2 + 1] - v;
        const w = Math.exp(-(ax * ax + ay * ay) / (radius * radius));
        vx[k] += dx * w; vy[k] += dy * w;
      }
    }

    const tex: Record<string, WebGLTexture> = {};
    const param = () => {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    };
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

    const loadImage = (src: string): Promise<HTMLImageElement | null> => new Promise((res) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => res(img);
      img.onerror = () => res(null);
      img.src = src;
    });

    function uploadTexture(name: string, img: HTMLImageElement) {
      const t = gl.createTexture()!;
      gl.activeTexture(gl.TEXTURE5);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      param();
      tex[name] = t;
    }

    let alphaMap: Uint8ClampedArray | null = null;
    function buildAlphaMap(img: HTMLImageElement) {
      const a = document.createElement('canvas'); a.width = a.height = 128;
      const ac = a.getContext('2d', { willReadFrequently: true });
      if (!ac) return;
      ac.drawImage(img, 0, 0, 128, 128);
      alphaMap = ac.getImageData(0, 0, 128, 128).data;
    }

    let ready = false, last = performance.now();
    let pu = 0.5, pv = 0.5, onHead = false;
    let pressed = false, downAt = 0, lastX = 0, lastY = 0;
    let faceA = 'open', faceB = 'open', fadeT = 0, fadeMs = 1;
    let leanX = 0, leanY = 0, lvX = 0, lvY = 0;
    let nextBlink = performance.now() + 2400;
    let isBlinking = false;
    let blinkEnd = 0;

    const toUv = (x: number, y: number) => {
      const r = canvas.getBoundingClientRect();
      return [((x - r.left) / r.width - 0.5) * OVER + 0.5, ((y - r.top) / r.height - 0.5) * OVER + 0.5];
    };
    const isSolid = (u: number, v: number) => {
      if (!alphaMap || u < 0 || v < 0 || u >= 1 || v >= 1) return false;
      const idx = ((v * 128 | 0) * 128 + (u * 128 | 0)) * 4 + 3;
      return alphaMap[idx] > 35;
    };

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      [pu, pv] = toUv(e.clientX, e.clientY);
      onHead = isSolid(pu, pv);
      wrap.style.cursor = pressed ? 'grabbing' : onHead ? 'grab' : '';

      if (onHead && !pressed) {
        poke(pu, pv, dx * 0.0004, dy * 0.0004, 0.08);
      }

      if (pressed && brush) {
        let px = pu - brush.u, py = pv - brush.v;
        const L = Math.hypot(px, py), lim = 0.24;
        if (L > 0) {
          const k = lim * (1 - Math.exp(-L / lim)) / L;
          px *= k; py *= k;
        }
        brush.px = px; brush.py = py;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const [u, v] = toUv(e.clientX, e.clientY);
      if (!isSolid(u, v)) return;
      pressed = true;
      downAt = performance.now();
      takeHold(u, v);
      wrap.setPointerCapture(e.pointerId);
      wrap.style.cursor = 'grabbing';
      e.preventDefault();
    };

    const onRelease = () => {
      if (!pressed) return;
      pressed = false;
      brush = null;
      wrap.style.cursor = onHead ? 'grab' : '';
    };

    window.addEventListener('pointermove', onPointerMove);
    wrap.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onRelease);
    window.addEventListener('pointercancel', onRelease);

    // Contact button magnetic reaction
    document.querySelectorAll('.contact-btn').forEach((btn) => {
      btn.addEventListener('pointerenter', () => {
        poke(0.5, 0.5, 0, -0.35, 0.2);
      });
    });

    const resizeObserver = new ResizeObserver(() => {
      const r = Math.min(window.devicePixelRatio || 1, 2);
      const b = canvas.getBoundingClientRect();
      canvas.width = b.width * r;
      canvas.height = b.height * r;
      gl.viewport(0, 0, canvas.width, canvas.height);
    });
    resizeObserver.observe(canvas);

    function frame(now: number) {
      if (cleanup) return;
      animId = requestAnimationFrame(frame);
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      if (!ready) return;

      // Natural blinking
      if (!pressed && now > nextBlink && !isBlinking) {
        isBlinking = true;
        blinkEnd = now + 120;
        if (tex['closed']) {
          faceA = 'open';
          faceB = 'closed';
          fadeT = now;
          fadeMs = 35;
        }
      } else if (isBlinking && now > blinkEnd) {
        isBlinking = false;
        nextBlink = now + 2500 + Math.random() * 3200;
        faceA = 'closed';
        faceB = 'open';
        fadeT = now;
        fadeMs = 45;
      }

      // Head lean toward cursor
      const tx = (pressed && brush ? brush.px * 0.16 : (pu - 0.5) * 0.015) + Math.sin(now * 0.001) * 0.0015;
      const ty = (pressed && brush ? brush.py * 0.16 : (pv - 0.46) * 0.01) + Math.sin(now * 0.0014) * 0.002;
      lvX += ((tx - leanX) * 70 - lvX * 8) * dt;
      lvY += ((ty - leanY) * 70 - lvY * 8) * dt;
      leanX += lvX * dt;
      leanY += lvY * dt;

      // Wave physics steps
      simLeft += dt;
      let steps = 0;
      while (simLeft >= H && steps < 9) { step(H); simLeft -= H; steps++; }
      if (steps === 9) simLeft = 0;

      for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
        const k = j * M + i, edge = i === 0 || j === 0 || i === N || j === N;
        sx[k] = edge ? ux[k] : (ux[k] * 4 + ux[k - 1] + ux[k + 1] + ux[k - M] + ux[k + M]) / 8;
        sy[k] = edge ? uy[k] : (uy[k] * 4 + uy[k - 1] + uy[k + 1] + uy[k - M] + uy[k + M]) / 8;
      }
      untangle();

      for (let k = 0, o = 0; k < count; k++) {
        dyn[o++] = sx[k]; dyn[o++] = sy[k];
        const r = k % M, c = k / M | 0;
        let sh = 1;
        if (r > 0 && r < N && c > 0 && c < N) {
          sh = Math.max(0.86, Math.min(1.16, 1 - ((sx[k + 1] - sx[k - 1]) + (sy[k + M] - sy[k - M])) * 1.8));
        }
        dyn[o++] = sh;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex[faceA] || tex['open']);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tex[faceB] || tex['open']);
      gl.uniform1f(U.fade, Math.min(1, (now - fadeT) / fadeMs));
      gl.uniform2f(U.lean, leanX, leanY);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    }

    (async () => {
      const openImg = await loadImage('./abhijeet_3d_portrait_transparent.png');
      if (!openImg || cleanup) return;
      uploadTexture('open', openImg);
      buildAlphaMap(openImg);

      if (fallback) fallback.style.visibility = 'hidden';
      ready = true;
      animId = requestAnimationFrame(frame);

      const closedImg = await loadImage('./abhijeet_3d_closed_transparent.png');
      if (closedImg && !cleanup) {
        uploadTexture('closed', closedImg);
      }
    })();

    return () => {
      cleanup = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onRelease);
      window.removeEventListener('pointercancel', onRelease);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      className="hero-portrait-wrap"
      id="magnetWrap"
      ref={wrapRef}
      style={{
        top: '54%', // Elegantly positioned so the name above is fully visible
      }}
    >
      <div className="hero-portrait-inner" id="magnetInner">
        <img
          ref={fallbackRef}
          id="faceFallback"
          src="./abhijeet_3d_portrait_transparent.png"
          alt="Abhijeet Goswami 3D Portrait"
          draggable={false}
          className="relative z-10 w-full h-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
        />

        <canvas id="faceGl" ref={canvasRef} aria-hidden="true"></canvas>

        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-[#D7E2EA]/60 flex items-center gap-1 pointer-events-none whitespace-nowrap select-none">
          <span>Interactive 3D Face • Drag to stretch • Eye-following</span>
        </div>
      </div>
    </div>
  );
};

export default LivingPortrait;
