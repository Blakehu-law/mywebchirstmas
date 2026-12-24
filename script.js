/* 所有资源已在文件内：先把内嵌数据挂到全局，应用代码随后同步启动 */
(()=>{
  const d=JSON.parse(document.getElementById('embedded-card').textContent);
  const assets={};
  for(const [k,v] of Object.entries(d.assets)) assets[k]=`data:${v.mime};base64,${v.data}`;
  window.__CARD_EMBEDDED__={card:d.card,json:d.json,assets,audio:`data:audio/mpeg;base64,${d.audio}`};
})();

/* ==== section ==== */

/* 应用代码（含 three.js）：单段普通脚本，无需本地服务器 */
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn2, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
    } catch (e2) {
      throw err = [e2], e2;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e2) {
      throw mod = 0, e2;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/music.js
  function isLocalMusic(src) {
    return typeof src === "string" && LOCAL_MUSIC.test(src) && !src.includes("..");
  }
  function syncButton(button, muted) {
    button.setAttribute("aria-pressed", String(muted));
    button.setAttribute("aria-label", muted ? "\u64AD\u653E\u80CC\u666F\u97F3\u4E50" : "\u9759\u97F3\u80CC\u666F\u97F3\u4E50");
    button.setAttribute("title", muted ? "\u64AD\u653E\u97F3\u4E50" : "\u9759\u97F3");
  }
  function fadeIn(audio) {
    const start = performance.now();
    audio.volume = 0;
    const step = (now) => {
      const t2 = Math.min(1, Math.max(0, (now - start) / FADE_MS));
      audio.volume = TARGET_VOLUME * t2;
      if (t2 < 1 && !audio.paused) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function createMusic(src, audio, button) {
    const noop = { start() {
    } };
    if (src === void 0) return noop;
    if (!isLocalMusic(src)) {
      console.warn("card.json music ignored: use a file in ./music/ (mp3, m4a, ogg, wav)");
      return noop;
    }
    let started = false;
    let muted = false;
    let resumeOnShow = false;
    const play = () => {
      audio.play().then(() => fadeIn(audio)).catch((error) => {
        console.warn("Background music could not play:", error);
      });
    };
    audio.src = window.__CARD_EMBEDDED__.audio;
    audio.loop = true;
    button.hidden = false;
    syncButton(button, muted);
    button.addEventListener("click", () => {
      muted = !muted;
      syncButton(button, muted);
      if (muted) {
        audio.pause();
      } else {
        started = true;
        play();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        resumeOnShow = !audio.paused;
        audio.pause();
      } else if (resumeOnShow && !muted) {
        play();
      }
    });
    return {
      start() {
        if (started || muted) return;
        started = true;
        play();
      }
    };
  }
  var LOCAL_MUSIC, TARGET_VOLUME, FADE_MS;
  var init_music = __esm({
    "src/music.js"() {
      LOCAL_MUSIC = /^(?:\.\/)?music\/[^/\\]+\.(?:mp3|m4a|ogg|wav)$/i;
      TARGET_VOLUME = 0.6;
      FADE_MS = 1200;
    }
  });

  // src/vendor/three.core.min.js
  function Us() {
    const t2 = 4294967295 * Math.random() | 0, e2 = 4294967295 * Math.random() | 0, s2 = 4294967295 * Math.random() | 0, i2 = 4294967295 * Math.random() | 0;
    return (Ls[255 & t2] + Ls[t2 >> 8 & 255] + Ls[t2 >> 16 & 255] + Ls[t2 >> 24 & 255] + "-" + Ls[255 & e2] + Ls[e2 >> 8 & 255] + "-" + Ls[e2 >> 16 & 15 | 64] + Ls[e2 >> 24 & 255] + "-" + Ls[63 & s2 | 128] + Ls[s2 >> 8 & 255] + "-" + Ls[s2 >> 16 & 255] + Ls[s2 >> 24 & 255] + Ls[255 & i2] + Ls[i2 >> 8 & 255] + Ls[i2 >> 16 & 255] + Ls[i2 >> 24 & 255]).toLowerCase();
  }
  function Ds(t2, e2, s2) {
    return Math.max(e2, Math.min(s2, t2));
  }
  function Hs(t2, e2) {
    return (t2 % e2 + e2) % e2;
  }
  function qs(t2, e2, s2) {
    return (1 - s2) * t2 + s2 * e2;
  }
  function Js(t2, e2) {
    switch (e2.constructor) {
      case Float32Array:
        return t2;
      case Uint32Array:
        return t2 / 4294967295;
      case Uint16Array:
        return t2 / 65535;
      case Uint8Array:
        return t2 / 255;
      case Int32Array:
        return Math.max(t2 / 2147483647, -1);
      case Int16Array:
        return Math.max(t2 / 32767, -1);
      case Int8Array:
        return Math.max(t2 / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function Xs(t2, e2) {
    switch (e2.constructor) {
      case Float32Array:
        return t2;
      case Uint32Array:
        return Math.round(4294967295 * t2);
      case Uint16Array:
        return Math.round(65535 * t2);
      case Uint8Array:
        return Math.round(255 * t2);
      case Int32Array:
        return Math.round(2147483647 * t2);
      case Int16Array:
        return Math.round(32767 * t2);
      case Int8Array:
        return Math.round(127 * t2);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function Qs(t2) {
    for (let e2 = t2.length - 1; e2 >= 0; --e2) if (t2[e2] >= 65535) return true;
    return false;
  }
  function ei(t2) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", t2);
  }
  function si() {
    const t2 = ei("canvas");
    return t2.style.display = "block", t2;
  }
  function ri(t2) {
    t2 in ii || (ii[t2] = true, console.warn(t2));
  }
  function ni(t2, e2, s2) {
    return new Promise((function(i2, r2) {
      setTimeout((function n2() {
        switch (t2.clientWaitSync(e2, t2.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case t2.WAIT_FAILED:
            r2();
            break;
          case t2.TIMEOUT_EXPIRED:
            setTimeout(n2, s2);
            break;
          default:
            i2();
        }
      }), s2);
    }));
  }
  function oi(t2) {
    const e2 = t2.elements;
    e2[2] = 0.5 * e2[2] + 0.5 * e2[3], e2[6] = 0.5 * e2[6] + 0.5 * e2[7], e2[10] = 0.5 * e2[10] + 0.5 * e2[11], e2[14] = 0.5 * e2[14] + 0.5 * e2[15];
  }
  function ai(t2) {
    const e2 = t2.elements;
    -1 === e2[11] ? (e2[10] = -e2[10] - 1, e2[14] = -e2[14]) : (e2[10] = -e2[10], e2[14] = 1 - e2[14]);
  }
  function ci() {
    const t2 = { enabled: true, workingColorSpace: $e, spaces: {}, convert: function(t3, e3, s3) {
      return false !== this.enabled && e3 !== s3 && e3 && s3 ? (this.spaces[e3].transfer === Ke && (t3.r = di(t3.r), t3.g = di(t3.g), t3.b = di(t3.b)), this.spaces[e3].primaries !== this.spaces[s3].primaries && (t3.applyMatrix3(this.spaces[e3].toXYZ), t3.applyMatrix3(this.spaces[s3].fromXYZ)), this.spaces[s3].transfer === Ke && (t3.r = pi(t3.r), t3.g = pi(t3.g), t3.b = pi(t3.b)), t3) : t3;
    }, fromWorkingColorSpace: function(t3, e3) {
      return this.convert(t3, this.workingColorSpace, e3);
    }, toWorkingColorSpace: function(t3, e3) {
      return this.convert(t3, e3, this.workingColorSpace);
    }, getPrimaries: function(t3) {
      return this.spaces[t3].primaries;
    }, getTransfer: function(t3) {
      return "" === t3 ? Qe : this.spaces[t3].transfer;
    }, getLuminanceCoefficients: function(t3, e3 = this.workingColorSpace) {
      return t3.fromArray(this.spaces[e3].luminanceCoefficients);
    }, define: function(t3) {
      Object.assign(this.spaces, t3);
    }, _getMatrix: function(t3, e3, s3) {
      return t3.copy(this.spaces[e3].toXYZ).multiply(this.spaces[s3].fromXYZ);
    }, _getDrawingBufferColorSpace: function(t3) {
      return this.spaces[t3].outputColorSpaceConfig.drawingBufferColorSpace;
    }, _getUnpackColorSpace: function(t3 = this.workingColorSpace) {
      return this.spaces[t3].workingColorSpaceConfig.unpackColorSpace;
    } }, e2 = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], s2 = [0.2126, 0.7152, 0.0722], i2 = [0.3127, 0.329];
    return t2.define({ [$e]: { primaries: e2, whitePoint: i2, transfer: Qe, toXYZ: hi, fromXYZ: li, luminanceCoefficients: s2, workingColorSpaceConfig: { unpackColorSpace: Ge }, outputColorSpaceConfig: { drawingBufferColorSpace: Ge } }, [Ge]: { primaries: e2, whitePoint: i2, transfer: Ke, toXYZ: hi, fromXYZ: li, luminanceCoefficients: s2, outputColorSpaceConfig: { drawingBufferColorSpace: Ge } } }), t2;
  }
  function di(t2) {
    return t2 < 0.04045 ? 0.0773993808 * t2 : Math.pow(0.9478672986 * t2 + 0.0521327014, 2.4);
  }
  function pi(t2) {
    return t2 < 31308e-7 ? 12.92 * t2 : 1.055 * Math.pow(t2, 0.41666) - 0.055;
  }
  function xi(t2) {
    return "undefined" != typeof HTMLImageElement && t2 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t2 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t2 instanceof ImageBitmap ? yi.getDataURL(t2) : t2.data ? { data: Array.from(t2.data), width: t2.width, height: t2.height, type: t2.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  function Ji(t2, e2, s2, i2, r2) {
    for (let n2 = 0, o2 = t2.length - 3; n2 <= o2; n2 += 3) {
      qi.fromArray(t2, n2);
      const o3 = r2.x * Math.abs(qi.x) + r2.y * Math.abs(qi.y) + r2.z * Math.abs(qi.z), a2 = e2.dot(qi), h2 = s2.dot(qi), l2 = i2.dot(qi);
      if (Math.max(-Math.max(a2, h2, l2), Math.min(a2, h2, l2)) > o3) return false;
    }
    return true;
  }
  function Gr(t2, e2, s2) {
    return s2 < 0 && (s2 += 1), s2 > 1 && (s2 -= 1), s2 < 1 / 6 ? t2 + 6 * (e2 - t2) * s2 : s2 < 0.5 ? e2 : s2 < 2 / 3 ? t2 + 6 * (e2 - t2) * (2 / 3 - s2) : t2;
  }
  function rn() {
    const t2 = new ArrayBuffer(4), e2 = new Float32Array(t2), s2 = new Uint32Array(t2), i2 = new Uint32Array(512), r2 = new Uint32Array(512);
    for (let t3 = 0; t3 < 256; ++t3) {
      const e3 = t3 - 127;
      e3 < -27 ? (i2[t3] = 0, i2[256 | t3] = 32768, r2[t3] = 24, r2[256 | t3] = 24) : e3 < -14 ? (i2[t3] = 1024 >> -e3 - 14, i2[256 | t3] = 1024 >> -e3 - 14 | 32768, r2[t3] = -e3 - 1, r2[256 | t3] = -e3 - 1) : e3 <= 15 ? (i2[t3] = e3 + 15 << 10, i2[256 | t3] = e3 + 15 << 10 | 32768, r2[t3] = 13, r2[256 | t3] = 13) : e3 < 128 ? (i2[t3] = 31744, i2[256 | t3] = 64512, r2[t3] = 24, r2[256 | t3] = 24) : (i2[t3] = 31744, i2[256 | t3] = 64512, r2[t3] = 13, r2[256 | t3] = 13);
    }
    const n2 = new Uint32Array(2048), o2 = new Uint32Array(64), a2 = new Uint32Array(64);
    for (let t3 = 1; t3 < 1024; ++t3) {
      let e3 = t3 << 13, s3 = 0;
      for (; !(8388608 & e3); ) e3 <<= 1, s3 -= 8388608;
      e3 &= -8388609, s3 += 947912704, n2[t3] = e3 | s3;
    }
    for (let t3 = 1024; t3 < 2048; ++t3) n2[t3] = 939524096 + (t3 - 1024 << 13);
    for (let t3 = 1; t3 < 31; ++t3) o2[t3] = t3 << 23;
    o2[31] = 1199570944, o2[32] = 2147483648;
    for (let t3 = 33; t3 < 63; ++t3) o2[t3] = 2147483648 + (t3 - 32 << 23);
    o2[63] = 3347054592;
    for (let t3 = 1; t3 < 64; ++t3) 32 !== t3 && (a2[t3] = 1024);
    return { floatView: e2, uint32View: s2, baseTable: i2, shiftTable: r2, mantissaTable: n2, exponentTable: o2, offsetTable: a2 };
  }
  function Wn(t2, e2, s2, i2, r2, n2, o2, a2, h2, l2) {
    t2.getVertexPosition(a2, Rn), t2.getVertexPosition(h2, En), t2.getVertexPosition(l2, Pn);
    const c2 = (function(t3, e3, s3, i3, r3, n3, o3, a3) {
      let h3;
      if (h3 = 1 === e3.side ? i3.intersectTriangle(o3, n3, r3, true, a3) : i3.intersectTriangle(r3, n3, o3, 0 === e3.side, a3), null === h3) return null;
      Ln.copy(a3), Ln.applyMatrix4(t3.matrixWorld);
      const l3 = s3.ray.origin.distanceTo(Ln);
      return l3 < s3.near || l3 > s3.far ? null : { distance: l3, point: Ln.clone(), object: t3 };
    })(t2, e2, s2, i2, Rn, En, Pn, Nn);
    if (c2) {
      const t3 = new Ii();
      Jr.getBarycoord(Nn, Rn, En, Pn, t3), r2 && (c2.uv = Jr.getInterpolatedAttribute(r2, a2, h2, l2, t3, new Zs())), n2 && (c2.uv1 = Jr.getInterpolatedAttribute(n2, a2, h2, l2, t3, new Zs())), o2 && (c2.normal = Jr.getInterpolatedAttribute(o2, a2, h2, l2, t3, new Ii()), c2.normal.dot(i2.direction) > 0 && c2.normal.multiplyScalar(-1));
      const e3 = { a: a2, b: h2, c: l2, normal: new Ii(), materialIndex: 0 };
      Jr.getNormal(Rn, En, Pn, e3.normal), c2.face = e3, c2.barycoord = t3;
    }
    return c2;
  }
  function Un(t2) {
    const e2 = {};
    for (const s2 in t2) {
      e2[s2] = {};
      for (const i2 in t2[s2]) {
        const r2 = t2[s2][i2];
        r2 && (r2.isColor || r2.isMatrix3 || r2.isMatrix4 || r2.isVector2 || r2.isVector3 || r2.isVector4 || r2.isTexture || r2.isQuaternion) ? r2.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e2[s2][i2] = null) : e2[s2][i2] = r2.clone() : Array.isArray(r2) ? e2[s2][i2] = r2.slice() : e2[s2][i2] = r2;
      }
    }
    return e2;
  }
  function Dn(t2) {
    const e2 = {};
    for (let s2 = 0; s2 < t2.length; s2++) {
      const i2 = Un(t2[s2]);
      for (const t3 in i2) e2[t3] = i2[t3];
    }
    return e2;
  }
  function Hn(t2) {
    const e2 = t2.getRenderTarget();
    return null === e2 ? t2.outputColorSpace : true === e2.isXRRenderTarget ? e2.texture.colorSpace : ui.workingColorSpace;
  }
  function _o(t2, e2, s2, i2, r2, n2) {
    mo.subVectors(t2, s2).addScalar(0.5).multiply(i2), void 0 !== r2 ? (yo.x = n2 * mo.x - r2 * mo.y, yo.y = r2 * mo.x + n2 * mo.y) : yo.copy(mo), t2.copy(e2), t2.x += yo.x, t2.y += yo.y, t2.applyMatrix4(fo);
  }
  function Da(t2, e2, s2, i2, r2, n2, o2) {
    const a2 = Va.distanceSqToPoint(t2);
    if (a2 < s2) {
      const s3 = new Ii();
      Va.closestPointToPoint(t2, s3), s3.applyMatrix4(i2);
      const h2 = r2.ray.origin.distanceTo(s3);
      if (h2 < r2.near || h2 > r2.far) return;
      n2.push({ distance: h2, distanceToRay: Math.sqrt(a2), point: s3, index: e2, face: null, faceIndex: null, barycoord: null, object: o2 });
    }
  }
  function eh() {
    let t2 = 0, e2 = 0, s2 = 0, i2 = 0;
    function r2(r3, n2, o2, a2) {
      t2 = r3, e2 = o2, s2 = -3 * r3 + 3 * n2 - 2 * o2 - a2, i2 = 2 * r3 - 2 * n2 + o2 + a2;
    }
    return { initCatmullRom: function(t3, e3, s3, i3, n2) {
      r2(e3, s3, n2 * (s3 - t3), n2 * (i3 - e3));
    }, initNonuniformCatmullRom: function(t3, e3, s3, i3, n2, o2, a2) {
      let h2 = (e3 - t3) / n2 - (s3 - t3) / (n2 + o2) + (s3 - e3) / o2, l2 = (s3 - e3) / o2 - (i3 - e3) / (o2 + a2) + (i3 - s3) / a2;
      h2 *= o2, l2 *= o2, r2(e3, s3, h2, l2);
    }, calc: function(r3) {
      const n2 = r3 * r3;
      return t2 + e2 * r3 + s2 * n2 + i2 * (n2 * r3);
    } };
  }
  function ah(t2, e2, s2, i2, r2) {
    const n2 = 0.5 * (i2 - e2), o2 = 0.5 * (r2 - s2), a2 = t2 * t2;
    return (2 * s2 - 2 * i2 + n2 + o2) * (t2 * a2) + (-3 * s2 + 3 * i2 - 2 * n2 - o2) * a2 + n2 * t2 + s2;
  }
  function hh(t2, e2, s2, i2) {
    return (function(t3, e3) {
      const s3 = 1 - t3;
      return s3 * s3 * e3;
    })(t2, e2) + (function(t3, e3) {
      return 2 * (1 - t3) * t3 * e3;
    })(t2, s2) + (function(t3, e3) {
      return t3 * t3 * e3;
    })(t2, i2);
  }
  function lh(t2, e2, s2, i2, r2) {
    return (function(t3, e3) {
      const s3 = 1 - t3;
      return s3 * s3 * s3 * e3;
    })(t2, e2) + (function(t3, e3) {
      const s3 = 1 - t3;
      return 3 * s3 * s3 * t3 * e3;
    })(t2, s2) + (function(t3, e3) {
      return 3 * (1 - t3) * t3 * t3 * e3;
    })(t2, i2) + (function(t3, e3) {
      return t3 * t3 * t3 * e3;
    })(t2, r2);
  }
  function Ph(t2, e2, s2, i2, r2) {
    let n2, o2;
    if (r2 === (function(t3, e3, s3, i3) {
      let r3 = 0;
      for (let n3 = e3, o3 = s3 - i3; n3 < s3; n3 += i3) r3 += (t3[o3] - t3[n3]) * (t3[n3 + 1] + t3[o3 + 1]), o3 = n3;
      return r3;
    })(t2, e2, s2, i2) > 0) for (n2 = e2; n2 < s2; n2 += i2) o2 = el(n2, t2[n2], t2[n2 + 1], o2);
    else for (n2 = s2 - i2; n2 >= e2; n2 -= i2) o2 = el(n2, t2[n2], t2[n2 + 1], o2);
    return o2 && Zh(o2, o2.next) && (sl(o2), o2 = o2.next), o2;
  }
  function Oh(t2, e2) {
    if (!t2) return t2;
    e2 || (e2 = t2);
    let s2, i2 = t2;
    do {
      if (s2 = false, i2.steiner || !Zh(i2, i2.next) && 0 !== Yh(i2.prev, i2, i2.next)) i2 = i2.next;
      else {
        if (sl(i2), i2 = e2 = i2.prev, i2 === i2.next) break;
        s2 = true;
      }
    } while (s2 || i2 !== e2);
    return e2;
  }
  function Fh(t2, e2, s2, i2, r2, n2, o2) {
    if (!t2) return;
    !o2 && n2 && (function(t3, e3, s3, i3) {
      let r3 = t3;
      do {
        0 === r3.z && (r3.z = Hh(r3.x, r3.y, e3, s3, i3)), r3.prevZ = r3.prev, r3.nextZ = r3.next, r3 = r3.next;
      } while (r3 !== t3);
      r3.prevZ.nextZ = null, r3.prevZ = null, (function(t4) {
        let e4, s4, i4, r4, n3, o3, a3, h3, l3 = 1;
        do {
          for (s4 = t4, t4 = null, n3 = null, o3 = 0; s4; ) {
            for (o3++, i4 = s4, a3 = 0, e4 = 0; e4 < l3 && (a3++, i4 = i4.nextZ, i4); e4++) ;
            for (h3 = l3; a3 > 0 || h3 > 0 && i4; ) 0 !== a3 && (0 === h3 || !i4 || s4.z <= i4.z) ? (r4 = s4, s4 = s4.nextZ, a3--) : (r4 = i4, i4 = i4.nextZ, h3--), n3 ? n3.nextZ = r4 : t4 = r4, r4.prevZ = n3, n3 = r4;
            s4 = i4;
          }
          n3.nextZ = null, l3 *= 2;
        } while (o3 > 1);
      })(r3);
    })(t2, i2, r2, n2);
    let a2, h2, l2 = t2;
    for (; t2.prev !== t2.next; ) if (a2 = t2.prev, h2 = t2.next, n2 ? Lh(t2, i2, r2, n2) : Nh(t2)) e2.push(a2.i / s2 | 0), e2.push(t2.i / s2 | 0), e2.push(h2.i / s2 | 0), sl(t2), t2 = h2.next, l2 = h2.next;
    else if ((t2 = h2) === l2) {
      o2 ? 1 === o2 ? Fh(t2 = Vh(Oh(t2), e2, s2), e2, s2, i2, r2, n2, 2) : 2 === o2 && Wh(t2, e2, s2, i2, r2, n2) : Fh(Oh(t2), e2, s2, i2, r2, n2, 1);
      break;
    }
  }
  function Nh(t2) {
    const e2 = t2.prev, s2 = t2, i2 = t2.next;
    if (Yh(e2, s2, i2) >= 0) return false;
    const r2 = e2.x, n2 = s2.x, o2 = i2.x, a2 = e2.y, h2 = s2.y, l2 = i2.y, c2 = r2 < n2 ? r2 < o2 ? r2 : o2 : n2 < o2 ? n2 : o2, u2 = a2 < h2 ? a2 < l2 ? a2 : l2 : h2 < l2 ? h2 : l2, d2 = r2 > n2 ? r2 > o2 ? r2 : o2 : n2 > o2 ? n2 : o2, p2 = a2 > h2 ? a2 > l2 ? a2 : l2 : h2 > l2 ? h2 : l2;
    let m2 = i2.next;
    for (; m2 !== e2; ) {
      if (m2.x >= c2 && m2.x <= d2 && m2.y >= u2 && m2.y <= p2 && Jh(r2, a2, n2, h2, o2, l2, m2.x, m2.y) && Yh(m2.prev, m2, m2.next) >= 0) return false;
      m2 = m2.next;
    }
    return true;
  }
  function Lh(t2, e2, s2, i2) {
    const r2 = t2.prev, n2 = t2, o2 = t2.next;
    if (Yh(r2, n2, o2) >= 0) return false;
    const a2 = r2.x, h2 = n2.x, l2 = o2.x, c2 = r2.y, u2 = n2.y, d2 = o2.y, p2 = a2 < h2 ? a2 < l2 ? a2 : l2 : h2 < l2 ? h2 : l2, m2 = c2 < u2 ? c2 < d2 ? c2 : d2 : u2 < d2 ? u2 : d2, y2 = a2 > h2 ? a2 > l2 ? a2 : l2 : h2 > l2 ? h2 : l2, f2 = c2 > u2 ? c2 > d2 ? c2 : d2 : u2 > d2 ? u2 : d2, g2 = Hh(p2, m2, e2, s2, i2), x2 = Hh(y2, f2, e2, s2, i2);
    let b2 = t2.prevZ, v2 = t2.nextZ;
    for (; b2 && b2.z >= g2 && v2 && v2.z <= x2; ) {
      if (b2.x >= p2 && b2.x <= y2 && b2.y >= m2 && b2.y <= f2 && b2 !== r2 && b2 !== o2 && Jh(a2, c2, h2, u2, l2, d2, b2.x, b2.y) && Yh(b2.prev, b2, b2.next) >= 0) return false;
      if (b2 = b2.prevZ, v2.x >= p2 && v2.x <= y2 && v2.y >= m2 && v2.y <= f2 && v2 !== r2 && v2 !== o2 && Jh(a2, c2, h2, u2, l2, d2, v2.x, v2.y) && Yh(v2.prev, v2, v2.next) >= 0) return false;
      v2 = v2.nextZ;
    }
    for (; b2 && b2.z >= g2; ) {
      if (b2.x >= p2 && b2.x <= y2 && b2.y >= m2 && b2.y <= f2 && b2 !== r2 && b2 !== o2 && Jh(a2, c2, h2, u2, l2, d2, b2.x, b2.y) && Yh(b2.prev, b2, b2.next) >= 0) return false;
      b2 = b2.prevZ;
    }
    for (; v2 && v2.z <= x2; ) {
      if (v2.x >= p2 && v2.x <= y2 && v2.y >= m2 && v2.y <= f2 && v2 !== r2 && v2 !== o2 && Jh(a2, c2, h2, u2, l2, d2, v2.x, v2.y) && Yh(v2.prev, v2, v2.next) >= 0) return false;
      v2 = v2.nextZ;
    }
    return true;
  }
  function Vh(t2, e2, s2) {
    let i2 = t2;
    do {
      const r2 = i2.prev, n2 = i2.next.next;
      !Zh(r2, n2) && Gh(r2, i2, i2.next, n2) && Kh(r2, n2) && Kh(n2, r2) && (e2.push(r2.i / s2 | 0), e2.push(i2.i / s2 | 0), e2.push(n2.i / s2 | 0), sl(i2), sl(i2.next), i2 = t2 = n2), i2 = i2.next;
    } while (i2 !== t2);
    return Oh(i2);
  }
  function Wh(t2, e2, s2, i2, r2, n2) {
    let o2 = t2;
    do {
      let t3 = o2.next.next;
      for (; t3 !== o2.prev; ) {
        if (o2.i !== t3.i && Xh(o2, t3)) {
          let a2 = tl(o2, t3);
          return o2 = Oh(o2, o2.next), a2 = Oh(a2, a2.next), Fh(o2, e2, s2, i2, r2, n2, 0), void Fh(a2, e2, s2, i2, r2, n2, 0);
        }
        t3 = t3.next;
      }
      o2 = o2.next;
    } while (o2 !== t2);
  }
  function jh(t2, e2) {
    return t2.x - e2.x;
  }
  function Uh(t2, e2) {
    const s2 = (function(t3, e3) {
      let s3, i3 = e3, r2 = -1 / 0;
      const n2 = t3.x, o2 = t3.y;
      do {
        if (o2 <= i3.y && o2 >= i3.next.y && i3.next.y !== i3.y) {
          const t4 = i3.x + (o2 - i3.y) * (i3.next.x - i3.x) / (i3.next.y - i3.y);
          if (t4 <= n2 && t4 > r2 && (r2 = t4, s3 = i3.x < i3.next.x ? i3 : i3.next, t4 === n2)) return s3;
        }
        i3 = i3.next;
      } while (i3 !== e3);
      if (!s3) return null;
      const a2 = s3, h2 = s3.x, l2 = s3.y;
      let c2, u2 = 1 / 0;
      i3 = s3;
      do {
        n2 >= i3.x && i3.x >= h2 && n2 !== i3.x && Jh(o2 < l2 ? n2 : r2, o2, h2, l2, o2 < l2 ? r2 : n2, o2, i3.x, i3.y) && (c2 = Math.abs(o2 - i3.y) / (n2 - i3.x), Kh(i3, t3) && (c2 < u2 || c2 === u2 && (i3.x > s3.x || i3.x === s3.x && Dh(s3, i3))) && (s3 = i3, u2 = c2)), i3 = i3.next;
      } while (i3 !== a2);
      return s3;
    })(t2, e2);
    if (!s2) return e2;
    const i2 = tl(s2, t2);
    return Oh(i2, i2.next), Oh(s2, s2.next);
  }
  function Dh(t2, e2) {
    return Yh(t2.prev, t2, e2.prev) < 0 && Yh(e2.next, t2, t2.next) < 0;
  }
  function Hh(t2, e2, s2, i2, r2) {
    return (t2 = 1431655765 & ((t2 = 858993459 & ((t2 = 252645135 & ((t2 = 16711935 & ((t2 = (t2 - s2) * r2 | 0) | t2 << 8)) | t2 << 4)) | t2 << 2)) | t2 << 1)) | (e2 = 1431655765 & ((e2 = 858993459 & ((e2 = 252645135 & ((e2 = 16711935 & ((e2 = (e2 - i2) * r2 | 0) | e2 << 8)) | e2 << 4)) | e2 << 2)) | e2 << 1)) << 1;
  }
  function qh(t2) {
    let e2 = t2, s2 = t2;
    do {
      (e2.x < s2.x || e2.x === s2.x && e2.y < s2.y) && (s2 = e2), e2 = e2.next;
    } while (e2 !== t2);
    return s2;
  }
  function Jh(t2, e2, s2, i2, r2, n2, o2, a2) {
    return (r2 - o2) * (e2 - a2) >= (t2 - o2) * (n2 - a2) && (t2 - o2) * (i2 - a2) >= (s2 - o2) * (e2 - a2) && (s2 - o2) * (n2 - a2) >= (r2 - o2) * (i2 - a2);
  }
  function Xh(t2, e2) {
    return t2.next.i !== e2.i && t2.prev.i !== e2.i && !(function(t3, e3) {
      let s2 = t3;
      do {
        if (s2.i !== t3.i && s2.next.i !== t3.i && s2.i !== e3.i && s2.next.i !== e3.i && Gh(s2, s2.next, t3, e3)) return true;
        s2 = s2.next;
      } while (s2 !== t3);
      return false;
    })(t2, e2) && (Kh(t2, e2) && Kh(e2, t2) && (function(t3, e3) {
      let s2 = t3, i2 = false;
      const r2 = (t3.x + e3.x) / 2, n2 = (t3.y + e3.y) / 2;
      do {
        s2.y > n2 != s2.next.y > n2 && s2.next.y !== s2.y && r2 < (s2.next.x - s2.x) * (n2 - s2.y) / (s2.next.y - s2.y) + s2.x && (i2 = !i2), s2 = s2.next;
      } while (s2 !== t3);
      return i2;
    })(t2, e2) && (Yh(t2.prev, t2, e2.prev) || Yh(t2, e2.prev, e2)) || Zh(t2, e2) && Yh(t2.prev, t2, t2.next) > 0 && Yh(e2.prev, e2, e2.next) > 0);
  }
  function Yh(t2, e2, s2) {
    return (e2.y - t2.y) * (s2.x - e2.x) - (e2.x - t2.x) * (s2.y - e2.y);
  }
  function Zh(t2, e2) {
    return t2.x === e2.x && t2.y === e2.y;
  }
  function Gh(t2, e2, s2, i2) {
    const r2 = Qh(Yh(t2, e2, s2)), n2 = Qh(Yh(t2, e2, i2)), o2 = Qh(Yh(s2, i2, t2)), a2 = Qh(Yh(s2, i2, e2));
    return r2 !== n2 && o2 !== a2 || (!(0 !== r2 || !$h(t2, s2, e2)) || (!(0 !== n2 || !$h(t2, i2, e2)) || (!(0 !== o2 || !$h(s2, t2, i2)) || !(0 !== a2 || !$h(s2, e2, i2)))));
  }
  function $h(t2, e2, s2) {
    return e2.x <= Math.max(t2.x, s2.x) && e2.x >= Math.min(t2.x, s2.x) && e2.y <= Math.max(t2.y, s2.y) && e2.y >= Math.min(t2.y, s2.y);
  }
  function Qh(t2) {
    return t2 > 0 ? 1 : t2 < 0 ? -1 : 0;
  }
  function Kh(t2, e2) {
    return Yh(t2.prev, t2, t2.next) < 0 ? Yh(t2, e2, t2.next) >= 0 && Yh(t2, t2.prev, e2) >= 0 : Yh(t2, e2, t2.prev) < 0 || Yh(t2, t2.next, e2) < 0;
  }
  function tl(t2, e2) {
    const s2 = new il(t2.i, t2.x, t2.y), i2 = new il(e2.i, e2.x, e2.y), r2 = t2.next, n2 = e2.prev;
    return t2.next = e2, e2.prev = t2, s2.next = r2, r2.prev = s2, i2.next = s2, s2.prev = i2, n2.next = i2, i2.prev = n2, i2;
  }
  function el(t2, e2, s2, i2) {
    const r2 = new il(t2, e2, s2);
    return i2 ? (r2.next = i2.next, r2.prev = i2, i2.next.prev = r2, i2.next = r2) : (r2.prev = r2, r2.next = r2), r2;
  }
  function sl(t2) {
    t2.next.prev = t2.prev, t2.prev.next = t2.next, t2.prevZ && (t2.prevZ.nextZ = t2.nextZ), t2.nextZ && (t2.nextZ.prevZ = t2.prevZ);
  }
  function il(t2, e2, s2) {
    this.i = t2, this.x = e2, this.y = s2, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = false;
  }
  function nl(t2) {
    const e2 = t2.length;
    e2 > 2 && t2[e2 - 1].equals(t2[0]) && t2.pop();
  }
  function ol(t2, e2) {
    for (let s2 = 0; s2 < e2.length; s2++) t2.push(e2[s2].x), t2.push(e2[s2].y);
  }
  function vl(t2, e2, s2) {
    const i2 = `${t2.x},${t2.y},${t2.z}-${e2.x},${e2.y},${e2.z}`, r2 = `${e2.x},${e2.y},${e2.z}-${t2.x},${t2.y},${t2.z}`;
    return true !== s2.has(i2) && true !== s2.has(r2) && (s2.add(i2), s2.add(r2), true);
  }
  function Pl(t2, e2, s2) {
    return !t2 || !s2 && t2.constructor === e2 ? t2 : "number" == typeof e2.BYTES_PER_ELEMENT ? new e2(t2) : Array.prototype.slice.call(t2);
  }
  function Ol(t2) {
    return ArrayBuffer.isView(t2) && !(t2 instanceof DataView);
  }
  function ku(t2, e2) {
    return t2.distance - e2.distance;
  }
  function Ru(t2, e2, s2, i2) {
    let r2 = true;
    if (t2.layers.test(e2.layers)) {
      false === t2.raycast(e2, s2) && (r2 = false);
    }
    if (true === r2 && true === i2) {
      const i3 = t2.children;
      for (let t3 = 0, r3 = i3.length; t3 < r3; t3++) Ru(i3[t3], e2, s2, true);
    }
  }
  function vd(t2, e2, s2, i2) {
    const r2 = (function(t3) {
      switch (t3) {
        case Tt:
        case zt:
          return { byteLength: 1, components: 1 };
        case It:
        case Ct:
        case Et:
          return { byteLength: 2, components: 1 };
        case Pt:
        case Ot:
          return { byteLength: 2, components: 4 };
        case kt:
        case Bt:
        case Rt:
          return { byteLength: 4, components: 1 };
        case Nt:
          return { byteLength: 4, components: 3 };
      }
      throw new Error(`Unknown texture type ${t3}.`);
    })(i2);
    switch (s2) {
      case 1021:
      case 1024:
        return t2 * e2;
      case 1025:
        return t2 * e2 * 2;
      case qt:
      case Jt:
        return t2 * e2 / r2.components * r2.byteLength;
      case 1030:
      case 1031:
        return t2 * e2 * 2 / r2.components * r2.byteLength;
      case 1022:
        return t2 * e2 * 3 / r2.components * r2.byteLength;
      case Wt:
      case 1033:
        return t2 * e2 * 4 / r2.components * r2.byteLength;
      case 33776:
      case 33777:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 8;
      case 33778:
      case 33779:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 16;
      case 35841:
      case 35843:
        return Math.max(t2, 16) * Math.max(e2, 8) / 4;
      case 35840:
      case 35842:
        return Math.max(t2, 8) * Math.max(e2, 8) / 2;
      case 36196:
      case 37492:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 8;
      case 37496:
      case 37808:
        return Math.floor((t2 + 3) / 4) * Math.floor((e2 + 3) / 4) * 16;
      case 37809:
        return Math.floor((t2 + 4) / 5) * Math.floor((e2 + 3) / 4) * 16;
      case 37810:
        return Math.floor((t2 + 4) / 5) * Math.floor((e2 + 4) / 5) * 16;
      case 37811:
        return Math.floor((t2 + 5) / 6) * Math.floor((e2 + 4) / 5) * 16;
      case 37812:
        return Math.floor((t2 + 5) / 6) * Math.floor((e2 + 5) / 6) * 16;
      case 37813:
        return Math.floor((t2 + 7) / 8) * Math.floor((e2 + 4) / 5) * 16;
      case 37814:
        return Math.floor((t2 + 7) / 8) * Math.floor((e2 + 5) / 6) * 16;
      case 37815:
        return Math.floor((t2 + 7) / 8) * Math.floor((e2 + 7) / 8) * 16;
      case 37816:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 4) / 5) * 16;
      case 37817:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 5) / 6) * 16;
      case 37818:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 7) / 8) * 16;
      case 37819:
        return Math.floor((t2 + 9) / 10) * Math.floor((e2 + 9) / 10) * 16;
      case 37820:
        return Math.floor((t2 + 11) / 12) * Math.floor((e2 + 9) / 10) * 16;
      case 37821:
        return Math.floor((t2 + 11) / 12) * Math.floor((e2 + 11) / 12) * 16;
      case 36492:
      case 36494:
      case 36495:
        return Math.ceil(t2 / 4) * Math.ceil(e2 / 4) * 16;
      case 36283:
      case 36284:
        return Math.ceil(t2 / 4) * Math.ceil(e2 / 4) * 8;
      case 36285:
      case 36286:
        return Math.ceil(t2 / 4) * Math.ceil(e2 / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${s2} format.`);
  }
  var t, i, r, n, h, l, c, u, d, p, m, y, f, g, x, b, v, w, M, S, _, A, T, z, C, I, B, k, R, E, P, O, F, N, L, V, W, j, U, D, H, q, J, X, Y, Z, G, $, Q, K, tt, et, st, it, rt, at, ht, lt, ct, ut, dt, pt, mt, yt, ft, gt, bt, wt, Mt, _t, Tt, zt, Ct, It, Bt, kt, Rt, Et, Pt, Ot, Ft, Nt, Lt, Vt, Wt, jt, Ut, Dt, Ht, qt, Jt, Xt, Yt, Gt, $t, Qt, Kt, te, ee, se, ie, re, ne, oe, ae, he, le, ce, ue, de, pe, me, ye, fe, ge, xe, be, ve, we, Me, Se, _e, Ae, Te, ze, Ce, Re, Ee, Pe, Oe, Fe, Ne, He, Xe, Ye, Ze, Ge, $e, Qe, Ke, es, fs, gs, xs, bs, vs, ws, Ms, Ss, _s, Ps, Os, Fs, Ns, Ls, Vs, Ws, js, Ys, Zs, Gs, $s, ii, hi, li, ui, mi, yi, fi, gi, bi, vi, wi, Mi, Si, _i, Ti, Ci, Ii, Bi, ki, Ri, Ei, Pi, Oi, Fi, Ni, Li, Vi, Wi, ji, Ui, Di, Hi, qi, Xi, Yi, Zi, Gi, $i, Qi, Ki, tr, er, sr, ir, rr, nr, or, ar, hr, lr, cr, ur, dr, pr, mr, yr, fr, gr, xr, br, vr, wr, Mr, Sr, _r, Ar, Tr, zr, Cr, Ir, Br, kr, Rr, Er, Pr, Or, Fr, Nr, Lr, Vr, Wr, jr, Ur, Dr, Hr, qr, Jr, Xr, Yr, Zr, $r, Qr, Kr, tn, en, sn, hn, ln, cn, yn, gn, bn, vn, wn, Mn, Sn, _n, An, Tn, zn, Cn, In, Bn, kn, Rn, En, Pn, On, Fn, Nn, Ln, Vn, jn, qn, Jn, Xn, Yn, Zn, Gn, $n, Qn, Kn, to, eo, ro, no, oo, ao, ho, lo, co, uo, po, mo, yo, fo, go, xo, bo, vo, wo, Mo, So, Ao, To, Co, Io, Bo, ko, Ro, Eo, Po, Oo, Fo, Wo, jo, Ho, qo, Xo, Yo, Zo, Go, Qo, Ko, ta, ea, sa, ia, ra, ha, la, ca, ua, da, pa, ma, ya, fa, ga, xa, _a, Aa, Ta, za, Ca, Ia, Ba, Ea, Pa, Na, La, Va, Wa, ja, Ua, Ha, Ga, $a, Qa, Ka, th, sh, ih, rh, nh, oh, ch, uh, dh, ph, mh, yh, fh, gh, xh, bh, vh, wh, Mh, Sh, _h, Ah, Th, zh, Ch, Ih, Bh, kh, Rh, Eh, rl, al, hl, ll, cl, ul, dl, pl, ml, yl, fl, gl, xl, bl, wl, _l, Al, Bl, kl, Wl, jl, Ul, Dl, Hl, ql, Jl, Xl, Yl, Zl, Gl, $l, ec, sc, ic, pc, mc, yc, fc, gc, xc, wc, Mc, Sc, _c, Ac, Tc, zc, Cc, Ic, qc, Jc, Xc, Zc, Qc, Kc, tu, eu, ru, nu, ou, au, uu, du, pu, mu, yu, fu, gu, vu, Iu, Bu, Fu, Lu, Vu, ju, Du, Hu, qu, Zu, Gu, $u, ed, sd, id, nd, od, ld, pd;
  var init_three_core_min = __esm({
    "src/vendor/three.core.min.js"() {
      t = "172";
      i = 0;
      r = 1;
      n = 2;
      h = 1;
      l = 2;
      c = 3;
      u = 0;
      d = 1;
      p = 2;
      m = 0;
      y = 1;
      f = 2;
      g = 3;
      x = 4;
      b = 5;
      v = 100;
      w = 101;
      M = 102;
      S = 103;
      _ = 104;
      A = 200;
      T = 201;
      z = 202;
      C = 203;
      I = 204;
      B = 205;
      k = 206;
      R = 207;
      E = 208;
      P = 209;
      O = 210;
      F = 211;
      N = 212;
      L = 213;
      V = 214;
      W = 0;
      j = 1;
      U = 2;
      D = 3;
      H = 4;
      q = 5;
      J = 6;
      X = 7;
      Y = 0;
      Z = 1;
      G = 2;
      $ = 0;
      Q = 1;
      K = 2;
      tt = 3;
      et = 4;
      st = 5;
      it = 6;
      rt = 7;
      at = 300;
      ht = 301;
      lt = 302;
      ct = 303;
      ut = 304;
      dt = 306;
      pt = 1e3;
      mt = 1001;
      yt = 1002;
      ft = 1003;
      gt = 1004;
      bt = 1005;
      wt = 1006;
      Mt = 1007;
      _t = 1008;
      Tt = 1009;
      zt = 1010;
      Ct = 1011;
      It = 1012;
      Bt = 1013;
      kt = 1014;
      Rt = 1015;
      Et = 1016;
      Pt = 1017;
      Ot = 1018;
      Ft = 1020;
      Nt = 35902;
      Lt = 1021;
      Vt = 1022;
      Wt = 1023;
      jt = 1024;
      Ut = 1025;
      Dt = 1026;
      Ht = 1027;
      qt = 1028;
      Jt = 1029;
      Xt = 1030;
      Yt = 1031;
      Gt = 1033;
      $t = 33776;
      Qt = 33777;
      Kt = 33778;
      te = 33779;
      ee = 35840;
      se = 35841;
      ie = 35842;
      re = 35843;
      ne = 36196;
      oe = 37492;
      ae = 37496;
      he = 37808;
      le = 37809;
      ce = 37810;
      ue = 37811;
      de = 37812;
      pe = 37813;
      me = 37814;
      ye = 37815;
      fe = 37816;
      ge = 37817;
      xe = 37818;
      be = 37819;
      ve = 37820;
      we = 37821;
      Me = 36492;
      Se = 36494;
      _e = 36495;
      Ae = 36283;
      Te = 36284;
      ze = 36285;
      Ce = 36286;
      Re = 2300;
      Ee = 2301;
      Pe = 2302;
      Oe = 2400;
      Fe = 2401;
      Ne = 2402;
      He = 3201;
      Xe = 0;
      Ye = 1;
      Ze = "";
      Ge = "srgb";
      $e = "srgb-linear";
      Qe = "linear";
      Ke = "srgb";
      es = 7680;
      fs = 512;
      gs = 513;
      xs = 514;
      bs = 515;
      vs = 516;
      ws = 517;
      Ms = 518;
      Ss = 519;
      _s = 35044;
      Ps = "300 es";
      Os = 2e3;
      Fs = 2001;
      Ns = class {
        addEventListener(t2, e2) {
          void 0 === this._listeners && (this._listeners = {});
          const s2 = this._listeners;
          void 0 === s2[t2] && (s2[t2] = []), -1 === s2[t2].indexOf(e2) && s2[t2].push(e2);
        }
        hasEventListener(t2, e2) {
          if (void 0 === this._listeners) return false;
          const s2 = this._listeners;
          return void 0 !== s2[t2] && -1 !== s2[t2].indexOf(e2);
        }
        removeEventListener(t2, e2) {
          if (void 0 === this._listeners) return;
          const s2 = this._listeners[t2];
          if (void 0 !== s2) {
            const t3 = s2.indexOf(e2);
            -1 !== t3 && s2.splice(t3, 1);
          }
        }
        dispatchEvent(t2) {
          if (void 0 === this._listeners) return;
          const e2 = this._listeners[t2.type];
          if (void 0 !== e2) {
            t2.target = this;
            const s2 = e2.slice(0);
            for (let e3 = 0, i2 = s2.length; e3 < i2; e3++) s2[e3].call(this, t2);
            t2.target = null;
          }
        }
      };
      Ls = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
      Vs = 1234567;
      Ws = Math.PI / 180;
      js = 180 / Math.PI;
      Ys = { DEG2RAD: Ws, RAD2DEG: js, generateUUID: Us, clamp: Ds, euclideanModulo: Hs, mapLinear: function(t2, e2, s2, i2, r2) {
        return i2 + (t2 - e2) * (r2 - i2) / (s2 - e2);
      }, inverseLerp: function(t2, e2, s2) {
        return t2 !== e2 ? (s2 - t2) / (e2 - t2) : 0;
      }, lerp: qs, damp: function(t2, e2, s2, i2) {
        return qs(t2, e2, 1 - Math.exp(-s2 * i2));
      }, pingpong: function(t2, e2 = 1) {
        return e2 - Math.abs(Hs(t2, 2 * e2) - e2);
      }, smoothstep: function(t2, e2, s2) {
        return t2 <= e2 ? 0 : t2 >= s2 ? 1 : (t2 = (t2 - e2) / (s2 - e2)) * t2 * (3 - 2 * t2);
      }, smootherstep: function(t2, e2, s2) {
        return t2 <= e2 ? 0 : t2 >= s2 ? 1 : (t2 = (t2 - e2) / (s2 - e2)) * t2 * t2 * (t2 * (6 * t2 - 15) + 10);
      }, randInt: function(t2, e2) {
        return t2 + Math.floor(Math.random() * (e2 - t2 + 1));
      }, randFloat: function(t2, e2) {
        return t2 + Math.random() * (e2 - t2);
      }, randFloatSpread: function(t2) {
        return t2 * (0.5 - Math.random());
      }, seededRandom: function(t2) {
        void 0 !== t2 && (Vs = t2);
        let e2 = Vs += 1831565813;
        return e2 = Math.imul(e2 ^ e2 >>> 15, 1 | e2), e2 ^= e2 + Math.imul(e2 ^ e2 >>> 7, 61 | e2), ((e2 ^ e2 >>> 14) >>> 0) / 4294967296;
      }, degToRad: function(t2) {
        return t2 * Ws;
      }, radToDeg: function(t2) {
        return t2 * js;
      }, isPowerOfTwo: function(t2) {
        return !(t2 & t2 - 1) && 0 !== t2;
      }, ceilPowerOfTwo: function(t2) {
        return Math.pow(2, Math.ceil(Math.log(t2) / Math.LN2));
      }, floorPowerOfTwo: function(t2) {
        return Math.pow(2, Math.floor(Math.log(t2) / Math.LN2));
      }, setQuaternionFromProperEuler: function(t2, e2, s2, i2, r2) {
        const n2 = Math.cos, o2 = Math.sin, a2 = n2(s2 / 2), h2 = o2(s2 / 2), l2 = n2((e2 + i2) / 2), c2 = o2((e2 + i2) / 2), u2 = n2((e2 - i2) / 2), d2 = o2((e2 - i2) / 2), p2 = n2((i2 - e2) / 2), m2 = o2((i2 - e2) / 2);
        switch (r2) {
          case "XYX":
            t2.set(a2 * c2, h2 * u2, h2 * d2, a2 * l2);
            break;
          case "YZY":
            t2.set(h2 * d2, a2 * c2, h2 * u2, a2 * l2);
            break;
          case "ZXZ":
            t2.set(h2 * u2, h2 * d2, a2 * c2, a2 * l2);
            break;
          case "XZX":
            t2.set(a2 * c2, h2 * m2, h2 * p2, a2 * l2);
            break;
          case "YXY":
            t2.set(h2 * p2, a2 * c2, h2 * m2, a2 * l2);
            break;
          case "ZYZ":
            t2.set(h2 * m2, h2 * p2, a2 * c2, a2 * l2);
            break;
          default:
            console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + r2);
        }
      }, normalize: Xs, denormalize: Js };
      Zs = class _Zs {
        constructor(t2 = 0, e2 = 0) {
          _Zs.prototype.isVector2 = true, this.x = t2, this.y = e2;
        }
        get width() {
          return this.x;
        }
        set width(t2) {
          this.x = t2;
        }
        get height() {
          return this.y;
        }
        set height(t2) {
          this.y = t2;
        }
        set(t2, e2) {
          return this.x = t2, this.y = e2, this;
        }
        setScalar(t2) {
          return this.x = t2, this.y = t2, this;
        }
        setX(t2) {
          return this.x = t2, this;
        }
        setY(t2) {
          return this.y = t2, this;
        }
        setComponent(t2, e2) {
          switch (t2) {
            case 0:
              this.x = e2;
              break;
            case 1:
              this.y = e2;
              break;
            default:
              throw new Error("index is out of range: " + t2);
          }
          return this;
        }
        getComponent(t2) {
          switch (t2) {
            case 0:
              return this.x;
            case 1:
              return this.y;
            default:
              throw new Error("index is out of range: " + t2);
          }
        }
        clone() {
          return new this.constructor(this.x, this.y);
        }
        copy(t2) {
          return this.x = t2.x, this.y = t2.y, this;
        }
        add(t2) {
          return this.x += t2.x, this.y += t2.y, this;
        }
        addScalar(t2) {
          return this.x += t2, this.y += t2, this;
        }
        addVectors(t2, e2) {
          return this.x = t2.x + e2.x, this.y = t2.y + e2.y, this;
        }
        addScaledVector(t2, e2) {
          return this.x += t2.x * e2, this.y += t2.y * e2, this;
        }
        sub(t2) {
          return this.x -= t2.x, this.y -= t2.y, this;
        }
        subScalar(t2) {
          return this.x -= t2, this.y -= t2, this;
        }
        subVectors(t2, e2) {
          return this.x = t2.x - e2.x, this.y = t2.y - e2.y, this;
        }
        multiply(t2) {
          return this.x *= t2.x, this.y *= t2.y, this;
        }
        multiplyScalar(t2) {
          return this.x *= t2, this.y *= t2, this;
        }
        divide(t2) {
          return this.x /= t2.x, this.y /= t2.y, this;
        }
        divideScalar(t2) {
          return this.multiplyScalar(1 / t2);
        }
        applyMatrix3(t2) {
          const e2 = this.x, s2 = this.y, i2 = t2.elements;
          return this.x = i2[0] * e2 + i2[3] * s2 + i2[6], this.y = i2[1] * e2 + i2[4] * s2 + i2[7], this;
        }
        min(t2) {
          return this.x = Math.min(this.x, t2.x), this.y = Math.min(this.y, t2.y), this;
        }
        max(t2) {
          return this.x = Math.max(this.x, t2.x), this.y = Math.max(this.y, t2.y), this;
        }
        clamp(t2, e2) {
          return this.x = Ds(this.x, t2.x, e2.x), this.y = Ds(this.y, t2.y, e2.y), this;
        }
        clampScalar(t2, e2) {
          return this.x = Ds(this.x, t2, e2), this.y = Ds(this.y, t2, e2), this;
        }
        clampLength(t2, e2) {
          const s2 = this.length();
          return this.divideScalar(s2 || 1).multiplyScalar(Ds(s2, t2, e2));
        }
        floor() {
          return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
        }
        ceil() {
          return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
        }
        round() {
          return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
        }
        roundToZero() {
          return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
        }
        negate() {
          return this.x = -this.x, this.y = -this.y, this;
        }
        dot(t2) {
          return this.x * t2.x + this.y * t2.y;
        }
        cross(t2) {
          return this.x * t2.y - this.y * t2.x;
        }
        lengthSq() {
          return this.x * this.x + this.y * this.y;
        }
        length() {
          return Math.sqrt(this.x * this.x + this.y * this.y);
        }
        manhattanLength() {
          return Math.abs(this.x) + Math.abs(this.y);
        }
        normalize() {
          return this.divideScalar(this.length() || 1);
        }
        angle() {
          return Math.atan2(-this.y, -this.x) + Math.PI;
        }
        angleTo(t2) {
          const e2 = Math.sqrt(this.lengthSq() * t2.lengthSq());
          if (0 === e2) return Math.PI / 2;
          const s2 = this.dot(t2) / e2;
          return Math.acos(Ds(s2, -1, 1));
        }
        distanceTo(t2) {
          return Math.sqrt(this.distanceToSquared(t2));
        }
        distanceToSquared(t2) {
          const e2 = this.x - t2.x, s2 = this.y - t2.y;
          return e2 * e2 + s2 * s2;
        }
        manhattanDistanceTo(t2) {
          return Math.abs(this.x - t2.x) + Math.abs(this.y - t2.y);
        }
        setLength(t2) {
          return this.normalize().multiplyScalar(t2);
        }
        lerp(t2, e2) {
          return this.x += (t2.x - this.x) * e2, this.y += (t2.y - this.y) * e2, this;
        }
        lerpVectors(t2, e2, s2) {
          return this.x = t2.x + (e2.x - t2.x) * s2, this.y = t2.y + (e2.y - t2.y) * s2, this;
        }
        equals(t2) {
          return t2.x === this.x && t2.y === this.y;
        }
        fromArray(t2, e2 = 0) {
          return this.x = t2[e2], this.y = t2[e2 + 1], this;
        }
        toArray(t2 = [], e2 = 0) {
          return t2[e2] = this.x, t2[e2 + 1] = this.y, t2;
        }
        fromBufferAttribute(t2, e2) {
          return this.x = t2.getX(e2), this.y = t2.getY(e2), this;
        }
        rotateAround(t2, e2) {
          const s2 = Math.cos(e2), i2 = Math.sin(e2), r2 = this.x - t2.x, n2 = this.y - t2.y;
          return this.x = r2 * s2 - n2 * i2 + t2.x, this.y = r2 * i2 + n2 * s2 + t2.y, this;
        }
        random() {
          return this.x = Math.random(), this.y = Math.random(), this;
        }
        *[Symbol.iterator]() {
          yield this.x, yield this.y;
        }
      };
      Gs = class _Gs {
        constructor(t2, e2, s2, i2, r2, n2, o2, a2, h2) {
          _Gs.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], void 0 !== t2 && this.set(t2, e2, s2, i2, r2, n2, o2, a2, h2);
        }
        set(t2, e2, s2, i2, r2, n2, o2, a2, h2) {
          const l2 = this.elements;
          return l2[0] = t2, l2[1] = i2, l2[2] = o2, l2[3] = e2, l2[4] = r2, l2[5] = a2, l2[6] = s2, l2[7] = n2, l2[8] = h2, this;
        }
        identity() {
          return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
        }
        copy(t2) {
          const e2 = this.elements, s2 = t2.elements;
          return e2[0] = s2[0], e2[1] = s2[1], e2[2] = s2[2], e2[3] = s2[3], e2[4] = s2[4], e2[5] = s2[5], e2[6] = s2[6], e2[7] = s2[7], e2[8] = s2[8], this;
        }
        extractBasis(t2, e2, s2) {
          return t2.setFromMatrix3Column(this, 0), e2.setFromMatrix3Column(this, 1), s2.setFromMatrix3Column(this, 2), this;
        }
        setFromMatrix4(t2) {
          const e2 = t2.elements;
          return this.set(e2[0], e2[4], e2[8], e2[1], e2[5], e2[9], e2[2], e2[6], e2[10]), this;
        }
        multiply(t2) {
          return this.multiplyMatrices(this, t2);
        }
        premultiply(t2) {
          return this.multiplyMatrices(t2, this);
        }
        multiplyMatrices(t2, e2) {
          const s2 = t2.elements, i2 = e2.elements, r2 = this.elements, n2 = s2[0], o2 = s2[3], a2 = s2[6], h2 = s2[1], l2 = s2[4], c2 = s2[7], u2 = s2[2], d2 = s2[5], p2 = s2[8], m2 = i2[0], y2 = i2[3], f2 = i2[6], g2 = i2[1], x2 = i2[4], b2 = i2[7], v2 = i2[2], w2 = i2[5], M2 = i2[8];
          return r2[0] = n2 * m2 + o2 * g2 + a2 * v2, r2[3] = n2 * y2 + o2 * x2 + a2 * w2, r2[6] = n2 * f2 + o2 * b2 + a2 * M2, r2[1] = h2 * m2 + l2 * g2 + c2 * v2, r2[4] = h2 * y2 + l2 * x2 + c2 * w2, r2[7] = h2 * f2 + l2 * b2 + c2 * M2, r2[2] = u2 * m2 + d2 * g2 + p2 * v2, r2[5] = u2 * y2 + d2 * x2 + p2 * w2, r2[8] = u2 * f2 + d2 * b2 + p2 * M2, this;
        }
        multiplyScalar(t2) {
          const e2 = this.elements;
          return e2[0] *= t2, e2[3] *= t2, e2[6] *= t2, e2[1] *= t2, e2[4] *= t2, e2[7] *= t2, e2[2] *= t2, e2[5] *= t2, e2[8] *= t2, this;
        }
        determinant() {
          const t2 = this.elements, e2 = t2[0], s2 = t2[1], i2 = t2[2], r2 = t2[3], n2 = t2[4], o2 = t2[5], a2 = t2[6], h2 = t2[7], l2 = t2[8];
          return e2 * n2 * l2 - e2 * o2 * h2 - s2 * r2 * l2 + s2 * o2 * a2 + i2 * r2 * h2 - i2 * n2 * a2;
        }
        invert() {
          const t2 = this.elements, e2 = t2[0], s2 = t2[1], i2 = t2[2], r2 = t2[3], n2 = t2[4], o2 = t2[5], a2 = t2[6], h2 = t2[7], l2 = t2[8], c2 = l2 * n2 - o2 * h2, u2 = o2 * a2 - l2 * r2, d2 = h2 * r2 - n2 * a2, p2 = e2 * c2 + s2 * u2 + i2 * d2;
          if (0 === p2) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
          const m2 = 1 / p2;
          return t2[0] = c2 * m2, t2[1] = (i2 * h2 - l2 * s2) * m2, t2[2] = (o2 * s2 - i2 * n2) * m2, t2[3] = u2 * m2, t2[4] = (l2 * e2 - i2 * a2) * m2, t2[5] = (i2 * r2 - o2 * e2) * m2, t2[6] = d2 * m2, t2[7] = (s2 * a2 - h2 * e2) * m2, t2[8] = (n2 * e2 - s2 * r2) * m2, this;
        }
        transpose() {
          let t2;
          const e2 = this.elements;
          return t2 = e2[1], e2[1] = e2[3], e2[3] = t2, t2 = e2[2], e2[2] = e2[6], e2[6] = t2, t2 = e2[5], e2[5] = e2[7], e2[7] = t2, this;
        }
        getNormalMatrix(t2) {
          return this.setFromMatrix4(t2).invert().transpose();
        }
        transposeIntoArray(t2) {
          const e2 = this.elements;
          return t2[0] = e2[0], t2[1] = e2[3], t2[2] = e2[6], t2[3] = e2[1], t2[4] = e2[4], t2[5] = e2[7], t2[6] = e2[2], t2[7] = e2[5], t2[8] = e2[8], this;
        }
        setUvTransform(t2, e2, s2, i2, r2, n2, o2) {
          const a2 = Math.cos(r2), h2 = Math.sin(r2);
          return this.set(s2 * a2, s2 * h2, -s2 * (a2 * n2 + h2 * o2) + n2 + t2, -i2 * h2, i2 * a2, -i2 * (-h2 * n2 + a2 * o2) + o2 + e2, 0, 0, 1), this;
        }
        scale(t2, e2) {
          return this.premultiply($s.makeScale(t2, e2)), this;
        }
        rotate(t2) {
          return this.premultiply($s.makeRotation(-t2)), this;
        }
        translate(t2, e2) {
          return this.premultiply($s.makeTranslation(t2, e2)), this;
        }
        makeTranslation(t2, e2) {
          return t2.isVector2 ? this.set(1, 0, t2.x, 0, 1, t2.y, 0, 0, 1) : this.set(1, 0, t2, 0, 1, e2, 0, 0, 1), this;
        }
        makeRotation(t2) {
          const e2 = Math.cos(t2), s2 = Math.sin(t2);
          return this.set(e2, -s2, 0, s2, e2, 0, 0, 0, 1), this;
        }
        makeScale(t2, e2) {
          return this.set(t2, 0, 0, 0, e2, 0, 0, 0, 1), this;
        }
        equals(t2) {
          const e2 = this.elements, s2 = t2.elements;
          for (let t3 = 0; t3 < 9; t3++) if (e2[t3] !== s2[t3]) return false;
          return true;
        }
        fromArray(t2, e2 = 0) {
          for (let s2 = 0; s2 < 9; s2++) this.elements[s2] = t2[s2 + e2];
          return this;
        }
        toArray(t2 = [], e2 = 0) {
          const s2 = this.elements;
          return t2[e2] = s2[0], t2[e2 + 1] = s2[1], t2[e2 + 2] = s2[2], t2[e2 + 3] = s2[3], t2[e2 + 4] = s2[4], t2[e2 + 5] = s2[5], t2[e2 + 6] = s2[6], t2[e2 + 7] = s2[7], t2[e2 + 8] = s2[8], t2;
        }
        clone() {
          return new this.constructor().fromArray(this.elements);
        }
      };
      $s = new Gs();
      ii = {};
      hi = new Gs().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322);
      li = new Gs().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
      ui = ci();
      yi = class {
        static getDataURL(t2) {
          if (/^data:/i.test(t2.src)) return t2.src;
          if ("undefined" == typeof HTMLCanvasElement) return t2.src;
          let e2;
          if (t2 instanceof HTMLCanvasElement) e2 = t2;
          else {
            void 0 === mi && (mi = ei("canvas")), mi.width = t2.width, mi.height = t2.height;
            const s2 = mi.getContext("2d");
            t2 instanceof ImageData ? s2.putImageData(t2, 0, 0) : s2.drawImage(t2, 0, 0, t2.width, t2.height), e2 = mi;
          }
          return e2.width > 2048 || e2.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t2), e2.toDataURL("image/jpeg", 0.6)) : e2.toDataURL("image/png");
        }
        static sRGBToLinear(t2) {
          if ("undefined" != typeof HTMLImageElement && t2 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t2 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t2 instanceof ImageBitmap) {
            const e2 = ei("canvas");
            e2.width = t2.width, e2.height = t2.height;
            const s2 = e2.getContext("2d");
            s2.drawImage(t2, 0, 0, t2.width, t2.height);
            const i2 = s2.getImageData(0, 0, t2.width, t2.height), r2 = i2.data;
            for (let t3 = 0; t3 < r2.length; t3++) r2[t3] = 255 * di(r2[t3] / 255);
            return s2.putImageData(i2, 0, 0), e2;
          }
          if (t2.data) {
            const e2 = t2.data.slice(0);
            for (let t3 = 0; t3 < e2.length; t3++) e2 instanceof Uint8Array || e2 instanceof Uint8ClampedArray ? e2[t3] = Math.floor(255 * di(e2[t3] / 255)) : e2[t3] = di(e2[t3]);
            return { data: e2, width: t2.width, height: t2.height };
          }
          return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t2;
        }
      };
      fi = 0;
      gi = class {
        constructor(t2 = null) {
          this.isSource = true, Object.defineProperty(this, "id", { value: fi++ }), this.uuid = Us(), this.data = t2, this.dataReady = true, this.version = 0;
        }
        set needsUpdate(t2) {
          true === t2 && this.version++;
        }
        toJSON(t2) {
          const e2 = void 0 === t2 || "string" == typeof t2;
          if (!e2 && void 0 !== t2.images[this.uuid]) return t2.images[this.uuid];
          const s2 = { uuid: this.uuid, url: "" }, i2 = this.data;
          if (null !== i2) {
            let t3;
            if (Array.isArray(i2)) {
              t3 = [];
              for (let e3 = 0, s3 = i2.length; e3 < s3; e3++) i2[e3].isDataTexture ? t3.push(xi(i2[e3].image)) : t3.push(xi(i2[e3]));
            } else t3 = xi(i2);
            s2.url = t3;
          }
          return e2 || (t2.images[this.uuid] = s2), s2;
        }
      };
      bi = 0;
      vi = class _vi extends Ns {
        constructor(t2 = _vi.DEFAULT_IMAGE, e2 = _vi.DEFAULT_MAPPING, s2 = 1001, i2 = 1001, r2 = 1006, n2 = 1008, o2 = 1023, a2 = 1009, h2 = _vi.DEFAULT_ANISOTROPY, l2 = "") {
          super(), this.isTexture = true, Object.defineProperty(this, "id", { value: bi++ }), this.uuid = Us(), this.name = "", this.source = new gi(t2), this.mipmaps = [], this.mapping = e2, this.channel = 0, this.wrapS = s2, this.wrapT = i2, this.magFilter = r2, this.minFilter = n2, this.anisotropy = h2, this.format = o2, this.internalFormat = null, this.type = a2, this.offset = new Zs(0, 0), this.repeat = new Zs(1, 1), this.center = new Zs(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Gs(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = l2, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.pmremVersion = 0;
        }
        get image() {
          return this.source.data;
        }
        set image(t2 = null) {
          this.source.data = t2;
        }
        updateMatrix() {
          this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
        }
        clone() {
          return new this.constructor().copy(this);
        }
        copy(t2) {
          return this.name = t2.name, this.source = t2.source, this.mipmaps = t2.mipmaps.slice(0), this.mapping = t2.mapping, this.channel = t2.channel, this.wrapS = t2.wrapS, this.wrapT = t2.wrapT, this.magFilter = t2.magFilter, this.minFilter = t2.minFilter, this.anisotropy = t2.anisotropy, this.format = t2.format, this.internalFormat = t2.internalFormat, this.type = t2.type, this.offset.copy(t2.offset), this.repeat.copy(t2.repeat), this.center.copy(t2.center), this.rotation = t2.rotation, this.matrixAutoUpdate = t2.matrixAutoUpdate, this.matrix.copy(t2.matrix), this.generateMipmaps = t2.generateMipmaps, this.premultiplyAlpha = t2.premultiplyAlpha, this.flipY = t2.flipY, this.unpackAlignment = t2.unpackAlignment, this.colorSpace = t2.colorSpace, this.renderTarget = t2.renderTarget, this.isRenderTargetTexture = t2.isRenderTargetTexture, this.userData = JSON.parse(JSON.stringify(t2.userData)), this.needsUpdate = true, this;
        }
        toJSON(t2) {
          const e2 = void 0 === t2 || "string" == typeof t2;
          if (!e2 && void 0 !== t2.textures[this.uuid]) return t2.textures[this.uuid];
          const s2 = { metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t2).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
          return Object.keys(this.userData).length > 0 && (s2.userData = this.userData), e2 || (t2.textures[this.uuid] = s2), s2;
        }
        dispose() {
          this.dispatchEvent({ type: "dispose" });
        }
        transformUv(t2) {
          if (this.mapping !== at) return t2;
          if (t2.applyMatrix3(this.matrix), t2.x < 0 || t2.x > 1) switch (this.wrapS) {
            case pt:
              t2.x = t2.x - Math.floor(t2.x);
              break;
            case mt:
              t2.x = t2.x < 0 ? 0 : 1;
              break;
            case yt:
              1 === Math.abs(Math.floor(t2.x) % 2) ? t2.x = Math.ceil(t2.x) - t2.x : t2.x = t2.x - Math.floor(t2.x);
          }
          if (t2.y < 0 || t2.y > 1) switch (this.wrapT) {
            case pt:
              t2.y = t2.y - Math.floor(t2.y);
              break;
            case mt:
              t2.y = t2.y < 0 ? 0 : 1;
              break;
            case yt:
              1 === Math.abs(Math.floor(t2.y) % 2) ? t2.y = Math.ceil(t2.y) - t2.y : t2.y = t2.y - Math.floor(t2.y);
          }
          return this.flipY && (t2.y = 1 - t2.y), t2;
        }
        set needsUpdate(t2) {
          true === t2 && (this.version++, this.source.needsUpdate = true);
        }
        set needsPMREMUpdate(t2) {
          true === t2 && this.pmremVersion++;
        }
      };
      vi.DEFAULT_IMAGE = null, vi.DEFAULT_MAPPING = at, vi.DEFAULT_ANISOTROPY = 1;
      wi = class _wi {
        constructor(t2 = 0, e2 = 0, s2 = 0, i2 = 1) {
          _wi.prototype.isVector4 = true, this.x = t2, this.y = e2, this.z = s2, this.w = i2;
        }
        get width() {
          return this.z;
        }
        set width(t2) {
          this.z = t2;
        }
        get height() {
          return this.w;
        }
        set height(t2) {
          this.w = t2;
        }
        set(t2, e2, s2, i2) {
          return this.x = t2, this.y = e2, this.z = s2, this.w = i2, this;
        }
        setScalar(t2) {
          return this.x = t2, this.y = t2, this.z = t2, this.w = t2, this;
        }
        setX(t2) {
          return this.x = t2, this;
        }
        setY(t2) {
          return this.y = t2, this;
        }
        setZ(t2) {
          return this.z = t2, this;
        }
        setW(t2) {
          return this.w = t2, this;
        }
        setComponent(t2, e2) {
          switch (t2) {
            case 0:
              this.x = e2;
              break;
            case 1:
              this.y = e2;
              break;
            case 2:
              this.z = e2;
              break;
            case 3:
              this.w = e2;
              break;
            default:
              throw new Error("index is out of range: " + t2);
          }
          return this;
        }
        getComponent(t2) {
          switch (t2) {
            case 0:
              return this.x;
            case 1:
              return this.y;
            case 2:
              return this.z;
            case 3:
              return this.w;
            default:
              throw new Error("index is out of range: " + t2);
          }
        }
        clone() {
          return new this.constructor(this.x, this.y, this.z, this.w);
        }
        copy(t2) {
          return this.x = t2.x, this.y = t2.y, this.z = t2.z, this.w = void 0 !== t2.w ? t2.w : 1, this;
        }
        add(t2) {
          return this.x += t2.x, this.y += t2.y, this.z += t2.z, this.w += t2.w, this;
        }
        addScalar(t2) {
          return this.x += t2, this.y += t2, this.z += t2, this.w += t2, this;
        }
        addVectors(t2, e2) {
          return this.x = t2.x + e2.x, this.y = t2.y + e2.y, this.z = t2.z + e2.z, this.w = t2.w + e2.w, this;
        }
        addScaledVector(t2, e2) {
          return this.x += t2.x * e2, this.y += t2.y * e2, this.z += t2.z * e2, this.w += t2.w * e2, this;
        }
        sub(t2) {
          return this.x -= t2.x, this.y -= t2.y, this.z -= t2.z, this.w -= t2.w, this;
        }
        subScalar(t2) {
          return this.x -= t2, this.y -= t2, this.z -= t2, this.w -= t2, this;
        }
        subVectors(t2, e2) {
          return this.x = t2.x - e2.x, this.y = t2.y - e2.y, this.z = t2.z - e2.z, this.w = t2.w - e2.w, this;
        }
        multiply(t2) {
          return this.x *= t2.x, this.y *= t2.y, this.z *= t2.z, this.w *= t2.w, this;
        }
        multiplyScalar(t2) {
          return this.x *= t2, this.y *= t2, this.z *= t2, this.w *= t2, this;
        }
        applyMatrix4(t2) {
          const e2 = this.x, s2 = this.y, i2 = this.z, r2 = this.w, n2 = t2.elements;
          return this.x = n2[0] * e2 + n2[4] * s2 + n2[8] * i2 + n2[12] * r2, this.y = n2[1] * e2 + n2[5] * s2 + n2[9] * i2 + n2[13] * r2, this.z = n2[2] * e2 + n2[6] * s2 + n2[10] * i2 + n2[14] * r2, this.w = n2[3] * e2 + n2[7] * s2 + n2[11] * i2 + n2[15] * r2, this;
        }
        divide(t2) {
          return this.x /= t2.x, this.y /= t2.y, this.z /= t2.z, this.w /= t2.w, this;
        }
        divideScalar(t2) {
          return this.multiplyScalar(1 / t2);
        }
        setAxisAngleFromQuaternion(t2) {
          this.w = 2 * Math.acos(t2.w);
          const e2 = Math.sqrt(1 - t2.w * t2.w);
          return e2 < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t2.x / e2, this.y = t2.y / e2, this.z = t2.z / e2), this;
        }
        setAxisAngleFromRotationMatrix(t2) {
          let e2, s2, i2, r2;
          const n2 = 0.01, o2 = 0.1, a2 = t2.elements, h2 = a2[0], l2 = a2[4], c2 = a2[8], u2 = a2[1], d2 = a2[5], p2 = a2[9], m2 = a2[2], y2 = a2[6], f2 = a2[10];
          if (Math.abs(l2 - u2) < n2 && Math.abs(c2 - m2) < n2 && Math.abs(p2 - y2) < n2) {
            if (Math.abs(l2 + u2) < o2 && Math.abs(c2 + m2) < o2 && Math.abs(p2 + y2) < o2 && Math.abs(h2 + d2 + f2 - 3) < o2) return this.set(1, 0, 0, 0), this;
            e2 = Math.PI;
            const t3 = (h2 + 1) / 2, a3 = (d2 + 1) / 2, g3 = (f2 + 1) / 2, x2 = (l2 + u2) / 4, b2 = (c2 + m2) / 4, v2 = (p2 + y2) / 4;
            return t3 > a3 && t3 > g3 ? t3 < n2 ? (s2 = 0, i2 = 0.707106781, r2 = 0.707106781) : (s2 = Math.sqrt(t3), i2 = x2 / s2, r2 = b2 / s2) : a3 > g3 ? a3 < n2 ? (s2 = 0.707106781, i2 = 0, r2 = 0.707106781) : (i2 = Math.sqrt(a3), s2 = x2 / i2, r2 = v2 / i2) : g3 < n2 ? (s2 = 0.707106781, i2 = 0.707106781, r2 = 0) : (r2 = Math.sqrt(g3), s2 = b2 / r2, i2 = v2 / r2), this.set(s2, i2, r2, e2), this;
          }
          let g2 = Math.sqrt((y2 - p2) * (y2 - p2) + (c2 - m2) * (c2 - m2) + (u2 - l2) * (u2 - l2));
          return Math.abs(g2) < 1e-3 && (g2 = 1), this.x = (y2 - p2) / g2, this.y = (c2 - m2) / g2, this.z = (u2 - l2) / g2, this.w = Math.acos((h2 + d2 + f2 - 1) / 2), this;
        }
        setFromMatrixPosition(t2) {
          const e2 = t2.elements;
          return this.x = e2[12], this.y = e2[13], this.z = e2[14], this.w = e2[15], this;
        }
        min(t2) {
          return this.x = Math.min(this.x, t2.x), this.y = Math.min(this.y, t2.y), this.z = Math.min(this.z, t2.z), this.w = Math.min(this.w, t2.w), this;
        }
        max(t2) {
          return this.x = Math.max(this.x, t2.x), this.y = Math.max(this.y, t2.y), this.z = Math.max(this.z, t2.z), this.w = Math.max(this.w, t2.w), this;
        }
        clamp(t2, e2) {
          return this.x = Ds(this.x, t2.x, e2.x), this.y = Ds(this.y, t2.y, e2.y), this.z = Ds(this.z, t2.z, e2.z), this.w = Ds(this.w, t2.w, e2.w), this;
        }
        clampScalar(t2, e2) {
          return this.x = Ds(this.x, t2, e2), this.y = Ds(this.y, t2, e2), this.z = Ds(this.z, t2, e2), this.w = Ds(this.w, t2, e2), this;
        }
        clampLength(t2, e2) {
          const s2 = this.length();
          return this.divideScalar(s2 || 1).multiplyScalar(Ds(s2, t2, e2));
        }
        floor() {
          return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
        }
        ceil() {
          return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
        }
        round() {
          return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
        }
        roundToZero() {
          return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
        }
        negate() {
          return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
        }
        dot(t2) {
          return this.x * t2.x + this.y * t2.y + this.z * t2.z + this.w * t2.w;
        }
        lengthSq() {
          return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
        }
        length() {
          return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
        }
        manhattanLength() {
          return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
        }
        normalize() {
          return this.divideScalar(this.length() || 1);
        }
        setLength(t2) {
          return this.normalize().multiplyScalar(t2);
        }
        lerp(t2, e2) {
          return this.x += (t2.x - this.x) * e2, this.y += (t2.y - this.y) * e2, this.z += (t2.z - this.z) * e2, this.w += (t2.w - this.w) * e2, this;
        }
        lerpVectors(t2, e2, s2) {
          return this.x = t2.x + (e2.x - t2.x) * s2, this.y = t2.y + (e2.y - t2.y) * s2, this.z = t2.z + (e2.z - t2.z) * s2, this.w = t2.w + (e2.w - t2.w) * s2, this;
        }
        equals(t2) {
          return t2.x === this.x && t2.y === this.y && t2.z === this.z && t2.w === this.w;
        }
        fromArray(t2, e2 = 0) {
          return this.x = t2[e2], this.y = t2[e2 + 1], this.z = t2[e2 + 2], this.w = t2[e2 + 3], this;
        }
        toArray(t2 = [], e2 = 0) {
          return t2[e2] = this.x, t2[e2 + 1] = this.y, t2[e2 + 2] = this.z, t2[e2 + 3] = this.w, t2;
        }
        fromBufferAttribute(t2, e2) {
          return this.x = t2.getX(e2), this.y = t2.getY(e2), this.z = t2.getZ(e2), this.w = t2.getW(e2), this;
        }
        random() {
          return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
        }
        *[Symbol.iterator]() {
          yield this.x, yield this.y, yield this.z, yield this.w;
        }
      };
      Mi = class extends Ns {
        constructor(t2 = 1, e2 = 1, s2 = {}) {
          super(), this.isRenderTarget = true, this.width = t2, this.height = e2, this.depth = 1, this.scissor = new wi(0, 0, t2, e2), this.scissorTest = false, this.viewport = new wi(0, 0, t2, e2);
          const i2 = { width: t2, height: e2, depth: 1 };
          s2 = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: wt, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1 }, s2);
          const r2 = new vi(i2, s2.mapping, s2.wrapS, s2.wrapT, s2.magFilter, s2.minFilter, s2.format, s2.type, s2.anisotropy, s2.colorSpace);
          r2.flipY = false, r2.generateMipmaps = s2.generateMipmaps, r2.internalFormat = s2.internalFormat, this.textures = [];
          const n2 = s2.count;
          for (let t3 = 0; t3 < n2; t3++) this.textures[t3] = r2.clone(), this.textures[t3].isRenderTargetTexture = true, this.textures[t3].renderTarget = this;
          this.depthBuffer = s2.depthBuffer, this.stencilBuffer = s2.stencilBuffer, this.resolveDepthBuffer = s2.resolveDepthBuffer, this.resolveStencilBuffer = s2.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = s2.depthTexture, this.samples = s2.samples;
        }
        get texture() {
          return this.textures[0];
        }
        set texture(t2) {
          this.textures[0] = t2;
        }
        set depthTexture(t2) {
          null !== this._depthTexture && (this._depthTexture.renderTarget = null), null !== t2 && (t2.renderTarget = this), this._depthTexture = t2;
        }
        get depthTexture() {
          return this._depthTexture;
        }
        setSize(t2, e2, s2 = 1) {
          if (this.width !== t2 || this.height !== e2 || this.depth !== s2) {
            this.width = t2, this.height = e2, this.depth = s2;
            for (let i2 = 0, r2 = this.textures.length; i2 < r2; i2++) this.textures[i2].image.width = t2, this.textures[i2].image.height = e2, this.textures[i2].image.depth = s2;
            this.dispose();
          }
          this.viewport.set(0, 0, t2, e2), this.scissor.set(0, 0, t2, e2);
        }
        clone() {
          return new this.constructor().copy(this);
        }
        copy(t2) {
          this.width = t2.width, this.height = t2.height, this.depth = t2.depth, this.scissor.copy(t2.scissor), this.scissorTest = t2.scissorTest, this.viewport.copy(t2.viewport), this.textures.length = 0;
          for (let e3 = 0, s2 = t2.textures.length; e3 < s2; e3++) this.textures[e3] = t2.textures[e3].clone(), this.textures[e3].isRenderTargetTexture = true, this.textures[e3].renderTarget = this;
          const e2 = Object.assign({}, t2.texture.image);
          return this.texture.source = new gi(e2), this.depthBuffer = t2.depthBuffer, this.stencilBuffer = t2.stencilBuffer, this.resolveDepthBuffer = t2.resolveDepthBuffer, this.resolveStencilBuffer = t2.resolveStencilBuffer, null !== t2.depthTexture && (this.depthTexture = t2.depthTexture.clone()), this.samples = t2.samples, this;
        }
        dispose() {
          this.dispatchEvent({ type: "dispose" });
        }
      };
      Si = class extends Mi {
        constructor(t2 = 1, e2 = 1, s2 = {}) {
          super(t2, e2, s2), this.isWebGLRenderTarget = true;
        }
      };
      _i = class extends vi {
        constructor(t2 = null, e2 = 1, s2 = 1, i2 = 1) {
          super(null), this.isDataArrayTexture = true, this.image = { data: t2, width: e2, height: s2, depth: i2 }, this.magFilter = ft, this.minFilter = ft, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
        }
        addLayerUpdate(t2) {
          this.layerUpdates.add(t2);
        }
        clearLayerUpdates() {
          this.layerUpdates.clear();
        }
      };
      Ti = class extends vi {
        constructor(t2 = null, e2 = 1, s2 = 1, i2 = 1) {
          super(null), this.isData3DTexture = true, this.image = { data: t2, width: e2, height: s2, depth: i2 }, this.magFilter = ft, this.minFilter = ft, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
        }
      };
      Ci = class {
        constructor(t2 = 0, e2 = 0, s2 = 0, i2 = 1) {
          this.isQuaternion = true, this._x = t2, this._y = e2, this._z = s2, this._w = i2;
        }
        static slerpFlat(t2, e2, s2, i2, r2, n2, o2) {
          let a2 = s2[i2 + 0], h2 = s2[i2 + 1], l2 = s2[i2 + 2], c2 = s2[i2 + 3];
          const u2 = r2[n2 + 0], d2 = r2[n2 + 1], p2 = r2[n2 + 2], m2 = r2[n2 + 3];
          if (0 === o2) return t2[e2 + 0] = a2, t2[e2 + 1] = h2, t2[e2 + 2] = l2, void (t2[e2 + 3] = c2);
          if (1 === o2) return t2[e2 + 0] = u2, t2[e2 + 1] = d2, t2[e2 + 2] = p2, void (t2[e2 + 3] = m2);
          if (c2 !== m2 || a2 !== u2 || h2 !== d2 || l2 !== p2) {
            let t3 = 1 - o2;
            const e3 = a2 * u2 + h2 * d2 + l2 * p2 + c2 * m2, s3 = e3 >= 0 ? 1 : -1, i3 = 1 - e3 * e3;
            if (i3 > Number.EPSILON) {
              const r4 = Math.sqrt(i3), n3 = Math.atan2(r4, e3 * s3);
              t3 = Math.sin(t3 * n3) / r4, o2 = Math.sin(o2 * n3) / r4;
            }
            const r3 = o2 * s3;
            if (a2 = a2 * t3 + u2 * r3, h2 = h2 * t3 + d2 * r3, l2 = l2 * t3 + p2 * r3, c2 = c2 * t3 + m2 * r3, t3 === 1 - o2) {
              const t4 = 1 / Math.sqrt(a2 * a2 + h2 * h2 + l2 * l2 + c2 * c2);
              a2 *= t4, h2 *= t4, l2 *= t4, c2 *= t4;
            }
          }
          t2[e2] = a2, t2[e2 + 1] = h2, t2[e2 + 2] = l2, t2[e2 + 3] = c2;
        }
        static multiplyQuaternionsFlat(t2, e2, s2, i2, r2, n2) {
          const o2 = s2[i2], a2 = s2[i2 + 1], h2 = s2[i2 + 2], l2 = s2[i2 + 3], c2 = r2[n2], u2 = r2[n2 + 1], d2 = r2[n2 + 2], p2 = r2[n2 + 3];
          return t2[e2] = o2 * p2 + l2 * c2 + a2 * d2 - h2 * u2, t2[e2 + 1] = a2 * p2 + l2 * u2 + h2 * c2 - o2 * d2, t2[e2 + 2] = h2 * p2 + l2 * d2 + o2 * u2 - a2 * c2, t2[e2 + 3] = l2 * p2 - o2 * c2 - a2 * u2 - h2 * d2, t2;
        }
        get x() {
          return this._x;
        }
        set x(t2) {
          this._x = t2, this._onChangeCallback();
        }
        get y() {
          return this._y;
        }
        set y(t2) {
          this._y = t2, this._onChangeCallback();
        }
        get z() {
          return this._z;
        }
        set z(t2) {
          this._z = t2, this._onChangeCallback();
        }
        get w() {
          return this._w;
        }
        set w(t2) {
          this._w = t2, this._onChangeCallback();
        }
        set(t2, e2, s2, i2) {
          return this._x = t2, this._y = e2, this._z = s2, this._w = i2, this._onChangeCallback(), this;
        }
        clone() {
          return new this.constructor(this._x, this._y, this._z, this._w);
        }
        copy(t2) {
          return this._x = t2.x, this._y = t2.y, this._z = t2.z, this._w = t2.w, this._onChangeCallback(), this;
        }
        setFromEuler(t2, e2 = true) {
          const s2 = t2._x, i2 = t2._y, r2 = t2._z, n2 = t2._order, o2 = Math.cos, a2 = Math.sin, h2 = o2(s2 / 2), l2 = o2(i2 / 2), c2 = o2(r2 / 2), u2 = a2(s2 / 2), d2 = a2(i2 / 2), p2 = a2(r2 / 2);
          switch (n2) {
            case "XYZ":
              this._x = u2 * l2 * c2 + h2 * d2 * p2, this._y = h2 * d2 * c2 - u2 * l2 * p2, this._z = h2 * l2 * p2 + u2 * d2 * c2, this._w = h2 * l2 * c2 - u2 * d2 * p2;
              break;
            case "YXZ":
              this._x = u2 * l2 * c2 + h2 * d2 * p2, this._y = h2 * d2 * c2 - u2 * l2 * p2, this._z = h2 * l2 * p2 - u2 * d2 * c2, this._w = h2 * l2 * c2 + u2 * d2 * p2;
              break;
            case "ZXY":
              this._x = u2 * l2 * c2 - h2 * d2 * p2, this._y = h2 * d2 * c2 + u2 * l2 * p2, this._z = h2 * l2 * p2 + u2 * d2 * c2, this._w = h2 * l2 * c2 - u2 * d2 * p2;
              break;
            case "ZYX":
              this._x = u2 * l2 * c2 - h2 * d2 * p2, this._y = h2 * d2 * c2 + u2 * l2 * p2, this._z = h2 * l2 * p2 - u2 * d2 * c2, this._w = h2 * l2 * c2 + u2 * d2 * p2;
              break;
            case "YZX":
              this._x = u2 * l2 * c2 + h2 * d2 * p2, this._y = h2 * d2 * c2 + u2 * l2 * p2, this._z = h2 * l2 * p2 - u2 * d2 * c2, this._w = h2 * l2 * c2 - u2 * d2 * p2;
              break;
            case "XZY":
              this._x = u2 * l2 * c2 - h2 * d2 * p2, this._y = h2 * d2 * c2 - u2 * l2 * p2, this._z = h2 * l2 * p2 + u2 * d2 * c2, this._w = h2 * l2 * c2 + u2 * d2 * p2;
              break;
            default:
              console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + n2);
          }
          return true === e2 && this._onChangeCallback(), this;
        }
        setFromAxisAngle(t2, e2) {
          const s2 = e2 / 2, i2 = Math.sin(s2);
          return this._x = t2.x * i2, this._y = t2.y * i2, this._z = t2.z * i2, this._w = Math.cos(s2), this._onChangeCallback(), this;
        }
        setFromRotationMatrix(t2) {
          const e2 = t2.elements, s2 = e2[0], i2 = e2[4], r2 = e2[8], n2 = e2[1], o2 = e2[5], a2 = e2[9], h2 = e2[2], l2 = e2[6], c2 = e2[10], u2 = s2 + o2 + c2;
          if (u2 > 0) {
            const t3 = 0.5 / Math.sqrt(u2 + 1);
            this._w = 0.25 / t3, this._x = (l2 - a2) * t3, this._y = (r2 - h2) * t3, this._z = (n2 - i2) * t3;
          } else if (s2 > o2 && s2 > c2) {
            const t3 = 2 * Math.sqrt(1 + s2 - o2 - c2);
            this._w = (l2 - a2) / t3, this._x = 0.25 * t3, this._y = (i2 + n2) / t3, this._z = (r2 + h2) / t3;
          } else if (o2 > c2) {
            const t3 = 2 * Math.sqrt(1 + o2 - s2 - c2);
            this._w = (r2 - h2) / t3, this._x = (i2 + n2) / t3, this._y = 0.25 * t3, this._z = (a2 + l2) / t3;
          } else {
            const t3 = 2 * Math.sqrt(1 + c2 - s2 - o2);
            this._w = (n2 - i2) / t3, this._x = (r2 + h2) / t3, this._y = (a2 + l2) / t3, this._z = 0.25 * t3;
          }
          return this._onChangeCallback(), this;
        }
        setFromUnitVectors(t2, e2) {
          let s2 = t2.dot(e2) + 1;
          return s2 < Number.EPSILON ? (s2 = 0, Math.abs(t2.x) > Math.abs(t2.z) ? (this._x = -t2.y, this._y = t2.x, this._z = 0, this._w = s2) : (this._x = 0, this._y = -t2.z, this._z = t2.y, this._w = s2)) : (this._x = t2.y * e2.z - t2.z * e2.y, this._y = t2.z * e2.x - t2.x * e2.z, this._z = t2.x * e2.y - t2.y * e2.x, this._w = s2), this.normalize();
        }
        angleTo(t2) {
          return 2 * Math.acos(Math.abs(Ds(this.dot(t2), -1, 1)));
        }
        rotateTowards(t2, e2) {
          const s2 = this.angleTo(t2);
          if (0 === s2) return this;
          const i2 = Math.min(1, e2 / s2);
          return this.slerp(t2, i2), this;
        }
        identity() {
          return this.set(0, 0, 0, 1);
        }
        invert() {
          return this.conjugate();
        }
        conjugate() {
          return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
        }
        dot(t2) {
          return this._x * t2._x + this._y * t2._y + this._z * t2._z + this._w * t2._w;
        }
        lengthSq() {
          return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
        }
        length() {
          return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
        }
        normalize() {
          let t2 = this.length();
          return 0 === t2 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t2 = 1 / t2, this._x = this._x * t2, this._y = this._y * t2, this._z = this._z * t2, this._w = this._w * t2), this._onChangeCallback(), this;
        }
        multiply(t2) {
          return this.multiplyQuaternions(this, t2);
        }
        premultiply(t2) {
          return this.multiplyQuaternions(t2, this);
        }
        multiplyQuaternions(t2, e2) {
          const s2 = t2._x, i2 = t2._y, r2 = t2._z, n2 = t2._w, o2 = e2._x, a2 = e2._y, h2 = e2._z, l2 = e2._w;
          return this._x = s2 * l2 + n2 * o2 + i2 * h2 - r2 * a2, this._y = i2 * l2 + n2 * a2 + r2 * o2 - s2 * h2, this._z = r2 * l2 + n2 * h2 + s2 * a2 - i2 * o2, this._w = n2 * l2 - s2 * o2 - i2 * a2 - r2 * h2, this._onChangeCallback(), this;
        }
        slerp(t2, e2) {
          if (0 === e2) return this;
          if (1 === e2) return this.copy(t2);
          const s2 = this._x, i2 = this._y, r2 = this._z, n2 = this._w;
          let o2 = n2 * t2._w + s2 * t2._x + i2 * t2._y + r2 * t2._z;
          if (o2 < 0 ? (this._w = -t2._w, this._x = -t2._x, this._y = -t2._y, this._z = -t2._z, o2 = -o2) : this.copy(t2), o2 >= 1) return this._w = n2, this._x = s2, this._y = i2, this._z = r2, this;
          const a2 = 1 - o2 * o2;
          if (a2 <= Number.EPSILON) {
            const t3 = 1 - e2;
            return this._w = t3 * n2 + e2 * this._w, this._x = t3 * s2 + e2 * this._x, this._y = t3 * i2 + e2 * this._y, this._z = t3 * r2 + e2 * this._z, this.normalize(), this;
          }
          const h2 = Math.sqrt(a2), l2 = Math.atan2(h2, o2), c2 = Math.sin((1 - e2) * l2) / h2, u2 = Math.sin(e2 * l2) / h2;
          return this._w = n2 * c2 + this._w * u2, this._x = s2 * c2 + this._x * u2, this._y = i2 * c2 + this._y * u2, this._z = r2 * c2 + this._z * u2, this._onChangeCallback(), this;
        }
        slerpQuaternions(t2, e2, s2) {
          return this.copy(t2).slerp(e2, s2);
        }
        random() {
          const t2 = 2 * Math.PI * Math.random(), e2 = 2 * Math.PI * Math.random(), s2 = Math.random(), i2 = Math.sqrt(1 - s2), r2 = Math.sqrt(s2);
          return this.set(i2 * Math.sin(t2), i2 * Math.cos(t2), r2 * Math.sin(e2), r2 * Math.cos(e2));
        }
        equals(t2) {
          return t2._x === this._x && t2._y === this._y && t2._z === this._z && t2._w === this._w;
        }
        fromArray(t2, e2 = 0) {
          return this._x = t2[e2], this._y = t2[e2 + 1], this._z = t2[e2 + 2], this._w = t2[e2 + 3], this._onChangeCallback(), this;
        }
        toArray(t2 = [], e2 = 0) {
          return t2[e2] = this._x, t2[e2 + 1] = this._y, t2[e2 + 2] = this._z, t2[e2 + 3] = this._w, t2;
        }
        fromBufferAttribute(t2, e2) {
          return this._x = t2.getX(e2), this._y = t2.getY(e2), this._z = t2.getZ(e2), this._w = t2.getW(e2), this._onChangeCallback(), this;
        }
        toJSON() {
          return this.toArray();
        }
        _onChange(t2) {
          return this._onChangeCallback = t2, this;
        }
        _onChangeCallback() {
        }
        *[Symbol.iterator]() {
          yield this._x, yield this._y, yield this._z, yield this._w;
        }
      };
      Ii = class _Ii {
        constructor(t2 = 0, e2 = 0, s2 = 0) {
          _Ii.prototype.isVector3 = true, this.x = t2, this.y = e2, this.z = s2;
        }
        set(t2, e2, s2) {
          return void 0 === s2 && (s2 = this.z), this.x = t2, this.y = e2, this.z = s2, this;
        }
        setScalar(t2) {
          return this.x = t2, this.y = t2, this.z = t2, this;
        }
        setX(t2) {
          return this.x = t2, this;
        }
        setY(t2) {
          return this.y = t2, this;
        }
        setZ(t2) {
          return this.z = t2, this;
        }
        setComponent(t2, e2) {
          switch (t2) {
            case 0:
              this.x = e2;
              break;
            case 1:
              this.y = e2;
              break;
            case 2:
              this.z = e2;
              break;
            default:
              throw new Error("index is out of range: " + t2);
          }
          return this;
        }
        getComponent(t2) {
          switch (t2) {
            case 0:
              return this.x;
            case 1:
              return this.y;
            case 2:
              return this.z;
            default:
              throw new Error("index is out of range: " + t2);
          }
        }
        clone() {
          return new this.constructor(this.x, this.y, this.z);
        }
        copy(t2) {
          return this.x = t2.x, this.y = t2.y, this.z = t2.z, this;
        }
        add(t2) {
          return this.x += t2.x, this.y += t2.y, this.z += t2.z, this;
        }
        addScalar(t2) {
          return this.x += t2, this.y += t2, this.z += t2, this;
        }
        addVectors(t2, e2) {
          return this.x = t2.x + e2.x, this.y = t2.y + e2.y, this.z = t2.z + e2.z, this;
        }
        addScaledVector(t2, e2) {
          return this.x += t2.x * e2, this.y += t2.y * e2, this.z += t2.z * e2, this;
        }
        sub(t2) {
          return this.x -= t2.x, this.y -= t2.y, this.z -= t2.z, this;
        }
        subScalar(t2) {
          return this.x -= t2, this.y -= t2, this.z -= t2, this;
        }
        subVectors(t2, e2) {
          return this.x = t2.x - e2.x, this.y = t2.y - e2.y, this.z = t2.z - e2.z, this;
        }
        multiply(t2) {
          return this.x *= t2.x, this.y *= t2.y, this.z *= t2.z, this;
        }
        multiplyScalar(t2) {
          return this.x *= t2, this.y *= t2, this.z *= t2, this;
        }
        multiplyVectors(t2, e2) {
          return this.x = t2.x * e2.x, this.y = t2.y * e2.y, this.z = t2.z * e2.z, this;
        }
        applyEuler(t2) {
          return this.applyQuaternion(ki.setFromEuler(t2));
        }
        applyAxisAngle(t2, e2) {
          return this.applyQuaternion(ki.setFromAxisAngle(t2, e2));
        }
        applyMatrix3(t2) {
          const e2 = this.x, s2 = this.y, i2 = this.z, r2 = t2.elements;
          return this.x = r2[0] * e2 + r2[3] * s2 + r2[6] * i2, this.y = r2[1] * e2 + r2[4] * s2 + r2[7] * i2, this.z = r2[2] * e2 + r2[5] * s2 + r2[8] * i2, this;
        }
        applyNormalMatrix(t2) {
          return this.applyMatrix3(t2).normalize();
        }
        applyMatrix4(t2) {
          const e2 = this.x, s2 = this.y, i2 = this.z, r2 = t2.elements, n2 = 1 / (r2[3] * e2 + r2[7] * s2 + r2[11] * i2 + r2[15]);
          return this.x = (r2[0] * e2 + r2[4] * s2 + r2[8] * i2 + r2[12]) * n2, this.y = (r2[1] * e2 + r2[5] * s2 + r2[9] * i2 + r2[13]) * n2, this.z = (r2[2] * e2 + r2[6] * s2 + r2[10] * i2 + r2[14]) * n2, this;
        }
        applyQuaternion(t2) {
          const e2 = this.x, s2 = this.y, i2 = this.z, r2 = t2.x, n2 = t2.y, o2 = t2.z, a2 = t2.w, h2 = 2 * (n2 * i2 - o2 * s2), l2 = 2 * (o2 * e2 - r2 * i2), c2 = 2 * (r2 * s2 - n2 * e2);
          return this.x = e2 + a2 * h2 + n2 * c2 - o2 * l2, this.y = s2 + a2 * l2 + o2 * h2 - r2 * c2, this.z = i2 + a2 * c2 + r2 * l2 - n2 * h2, this;
        }
        project(t2) {
          return this.applyMatrix4(t2.matrixWorldInverse).applyMatrix4(t2.projectionMatrix);
        }
        unproject(t2) {
          return this.applyMatrix4(t2.projectionMatrixInverse).applyMatrix4(t2.matrixWorld);
        }
        transformDirection(t2) {
          const e2 = this.x, s2 = this.y, i2 = this.z, r2 = t2.elements;
          return this.x = r2[0] * e2 + r2[4] * s2 + r2[8] * i2, this.y = r2[1] * e2 + r2[5] * s2 + r2[9] * i2, this.z = r2[2] * e2 + r2[6] * s2 + r2[10] * i2, this.normalize();
        }
        divide(t2) {
          return this.x /= t2.x, this.y /= t2.y, this.z /= t2.z, this;
        }
        divideScalar(t2) {
          return this.multiplyScalar(1 / t2);
        }
        min(t2) {
          return this.x = Math.min(this.x, t2.x), this.y = Math.min(this.y, t2.y), this.z = Math.min(this.z, t2.z), this;
        }
        max(t2) {
          return this.x = Math.max(this.x, t2.x), this.y = Math.max(this.y, t2.y), this.z = Math.max(this.z, t2.z), this;
        }
        clamp(t2, e2) {
          return this.x = Ds(this.x, t2.x, e2.x), this.y = Ds(this.y, t2.y, e2.y), this.z = Ds(this.z, t2.z, e2.z), this;
        }
        clampScalar(t2, e2) {
          return this.x = Ds(this.x, t2, e2), this.y = Ds(this.y, t2, e2), this.z = Ds(this.z, t2, e2), this;
        }
        clampLength(t2, e2) {
          const s2 = this.length();
          return this.divideScalar(s2 || 1).multiplyScalar(Ds(s2, t2, e2));
        }
        floor() {
          return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
        }
        ceil() {
          return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
        }
        round() {
          return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
        }
        roundToZero() {
          return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
        }
        negate() {
          return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
        }
        dot(t2) {
          return this.x * t2.x + this.y * t2.y + this.z * t2.z;
        }
        lengthSq() {
          return this.x * this.x + this.y * this.y + this.z * this.z;
        }
        length() {
          return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
        }
        manhattanLength() {
          return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
        }
        normalize() {
          return this.divideScalar(this.length() || 1);
        }
        setLength(t2) {
          return this.normalize().multiplyScalar(t2);
        }
        lerp(t2, e2) {
          return this.x += (t2.x - this.x) * e2, this.y += (t2.y - this.y) * e2, this.z += (t2.z - this.z) * e2, this;
        }
        lerpVectors(t2, e2, s2) {
          return this.x = t2.x + (e2.x - t2.x) * s2, this.y = t2.y + (e2.y - t2.y) * s2, this.z = t2.z + (e2.z - t2.z) * s2, this;
        }
        cross(t2) {
          return this.crossVectors(this, t2);
        }
        crossVectors(t2, e2) {
          const s2 = t2.x, i2 = t2.y, r2 = t2.z, n2 = e2.x, o2 = e2.y, a2 = e2.z;
          return this.x = i2 * a2 - r2 * o2, this.y = r2 * n2 - s2 * a2, this.z = s2 * o2 - i2 * n2, this;
        }
        projectOnVector(t2) {
          const e2 = t2.lengthSq();
          if (0 === e2) return this.set(0, 0, 0);
          const s2 = t2.dot(this) / e2;
          return this.copy(t2).multiplyScalar(s2);
        }
        projectOnPlane(t2) {
          return Bi.copy(this).projectOnVector(t2), this.sub(Bi);
        }
        reflect(t2) {
          return this.sub(Bi.copy(t2).multiplyScalar(2 * this.dot(t2)));
        }
        angleTo(t2) {
          const e2 = Math.sqrt(this.lengthSq() * t2.lengthSq());
          if (0 === e2) return Math.PI / 2;
          const s2 = this.dot(t2) / e2;
          return Math.acos(Ds(s2, -1, 1));
        }
        distanceTo(t2) {
          return Math.sqrt(this.distanceToSquared(t2));
        }
        distanceToSquared(t2) {
          const e2 = this.x - t2.x, s2 = this.y - t2.y, i2 = this.z - t2.z;
          return e2 * e2 + s2 * s2 + i2 * i2;
        }
        manhattanDistanceTo(t2) {
          return Math.abs(this.x - t2.x) + Math.abs(this.y - t2.y) + Math.abs(this.z - t2.z);
        }
        setFromSpherical(t2) {
          return this.setFromSphericalCoords(t2.radius, t2.phi, t2.theta);
        }
        setFromSphericalCoords(t2, e2, s2) {
          const i2 = Math.sin(e2) * t2;
          return this.x = i2 * Math.sin(s2), this.y = Math.cos(e2) * t2, this.z = i2 * Math.cos(s2), this;
        }
        setFromCylindrical(t2) {
          return this.setFromCylindricalCoords(t2.radius, t2.theta, t2.y);
        }
        setFromCylindricalCoords(t2, e2, s2) {
          return this.x = t2 * Math.sin(e2), this.y = s2, this.z = t2 * Math.cos(e2), this;
        }
        setFromMatrixPosition(t2) {
          const e2 = t2.elements;
          return this.x = e2[12], this.y = e2[13], this.z = e2[14], this;
        }
        setFromMatrixScale(t2) {
          const e2 = this.setFromMatrixColumn(t2, 0).length(), s2 = this.setFromMatrixColumn(t2, 1).length(), i2 = this.setFromMatrixColumn(t2, 2).length();
          return this.x = e2, this.y = s2, this.z = i2, this;
        }
        setFromMatrixColumn(t2, e2) {
          return this.fromArray(t2.elements, 4 * e2);
        }
        setFromMatrix3Column(t2, e2) {
          return this.fromArray(t2.elements, 3 * e2);
        }
        setFromEuler(t2) {
          return this.x = t2._x, this.y = t2._y, this.z = t2._z, this;
        }
        setFromColor(t2) {
          return this.x = t2.r, this.y = t2.g, this.z = t2.b, this;
        }
        equals(t2) {
          return t2.x === this.x && t2.y === this.y && t2.z === this.z;
        }
        fromArray(t2, e2 = 0) {
          return this.x = t2[e2], this.y = t2[e2 + 1], this.z = t2[e2 + 2], this;
        }
        toArray(t2 = [], e2 = 0) {
          return t2[e2] = this.x, t2[e2 + 1] = this.y, t2[e2 + 2] = this.z, t2;
        }
        fromBufferAttribute(t2, e2) {
          return this.x = t2.getX(e2), this.y = t2.getY(e2), this.z = t2.getZ(e2), this;
        }
        random() {
          return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
        }
        randomDirection() {
          const t2 = Math.random() * Math.PI * 2, e2 = 2 * Math.random() - 1, s2 = Math.sqrt(1 - e2 * e2);
          return this.x = s2 * Math.cos(t2), this.y = e2, this.z = s2 * Math.sin(t2), this;
        }
        *[Symbol.iterator]() {
          yield this.x, yield this.y, yield this.z;
        }
      };
      Bi = new Ii();
      ki = new Ci();
      Ri = class {
        constructor(t2 = new Ii(1 / 0, 1 / 0, 1 / 0), e2 = new Ii(-1 / 0, -1 / 0, -1 / 0)) {
          this.isBox3 = true, this.min = t2, this.max = e2;
        }
        set(t2, e2) {
          return this.min.copy(t2), this.max.copy(e2), this;
        }
        setFromArray(t2) {
          this.makeEmpty();
          for (let e2 = 0, s2 = t2.length; e2 < s2; e2 += 3) this.expandByPoint(Pi.fromArray(t2, e2));
          return this;
        }
        setFromBufferAttribute(t2) {
          this.makeEmpty();
          for (let e2 = 0, s2 = t2.count; e2 < s2; e2++) this.expandByPoint(Pi.fromBufferAttribute(t2, e2));
          return this;
        }
        setFromPoints(t2) {
          this.makeEmpty();
          for (let e2 = 0, s2 = t2.length; e2 < s2; e2++) this.expandByPoint(t2[e2]);
          return this;
        }
        setFromCenterAndSize(t2, e2) {
          const s2 = Pi.copy(e2).multiplyScalar(0.5);
          return this.min.copy(t2).sub(s2), this.max.copy(t2).add(s2), this;
        }
        setFromObject(t2, e2 = false) {
          return this.makeEmpty(), this.expandByObject(t2, e2);
        }
        clone() {
          return new this.constructor().copy(this);
        }
        copy(t2) {
          return this.min.copy(t2.min), this.max.copy(t2.max), this;
        }
        makeEmpty() {
          return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
        }
        isEmpty() {
          return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
        }
        getCenter(t2) {
          return this.isEmpty() ? t2.set(0, 0, 0) : t2.addVectors(this.min, this.max).multiplyScalar(0.5);
        }
        getSize(t2) {
          return this.isEmpty() ? t2.set(0, 0, 0) : t2.subVectors(this.max, this.min);
        }
        expandByPoint(t2) {
          return this.min.min(t2), this.max.max(t2), this;
        }
        expandByVector(t2) {
          return this.min.sub(t2), this.max.add(t2), this;
        }
        expandByScalar(t2) {
          return this.min.addScalar(-t2), this.max.addScalar(t2), this;
        }
        expandByObject(t2, e2 = false) {
          t2.updateWorldMatrix(false, false);
          const s2 = t2.geometry;
          if (void 0 !== s2) {
            const i3 = s2.getAttribute("position");
            if (true === e2 && void 0 !== i3 && true !== t2.isInstancedMesh) for (let e3 = 0, s3 = i3.count; e3 < s3; e3++) true === t2.isMesh ? t2.getVertexPosition(e3, Pi) : Pi.fromBufferAttribute(i3, e3), Pi.applyMatrix4(t2.matrixWorld), this.expandByPoint(Pi);
            else void 0 !== t2.boundingBox ? (null === t2.boundingBox && t2.computeBoundingBox(), Oi.copy(t2.boundingBox)) : (null === s2.boundingBox && s2.computeBoundingBox(), Oi.copy(s2.boundingBox)), Oi.applyMatrix4(t2.matrixWorld), this.union(Oi);
          }
          const i2 = t2.children;
          for (let t3 = 0, s3 = i2.length; t3 < s3; t3++) this.expandByObject(i2[t3], e2);
          return this;
        }
        containsPoint(t2) {
          return t2.x >= this.min.x && t2.x <= this.max.x && t2.y >= this.min.y && t2.y <= this.max.y && t2.z >= this.min.z && t2.z <= this.max.z;
        }
        containsBox(t2) {
          return this.min.x <= t2.min.x && t2.max.x <= this.max.x && this.min.y <= t2.min.y && t2.max.y <= this.max.y && this.min.z <= t2.min.z && t2.max.z <= this.max.z;
        }
        getParameter(t2, e2) {
          return e2.set((t2.x - this.min.x) / (this.max.x - this.min.x), (t2.y - this.min.y) / (this.max.y - this.min.y), (t2.z - this.min.z) / (this.max.z - this.min.z));
        }
        intersectsBox(t2) {
          return t2.max.x >= this.min.x && t2.min.x <= this.max.x && t2.max.y >= this.min.y && t2.min.y <= this.max.y && t2.max.z >= this.min.z && t2.min.z <= this.max.z;
        }
        intersectsSphere(t2) {
          return this.clampPoint(t2.center, Pi), Pi.distanceToSquared(t2.center) <= t2.radius * t2.radius;
        }
        intersectsPlane(t2) {
          let e2, s2;
          return t2.normal.x > 0 ? (e2 = t2.normal.x * this.min.x, s2 = t2.normal.x * this.max.x) : (e2 = t2.normal.x * this.max.x, s2 = t2.normal.x * this.min.x), t2.normal.y > 0 ? (e2 += t2.normal.y * this.min.y, s2 += t2.normal.y * this.max.y) : (e2 += t2.normal.y * this.max.y, s2 += t2.normal.y * this.min.y), t2.normal.z > 0 ? (e2 += t2.normal.z * this.min.z, s2 += t2.normal.z * this.max.z) : (e2 += t2.normal.z * this.max.z, s2 += t2.normal.z * this.min.z), e2 <= -t2.constant && s2 >= -t2.constant;
        }
        intersectsTriangle(t2) {
          if (this.isEmpty()) return false;
          this.getCenter(Ui), Di.subVectors(this.max, Ui), Fi.subVectors(t2.a, Ui), Ni.subVectors(t2.b, Ui), Li.subVectors(t2.c, Ui), Vi.subVectors(Ni, Fi), Wi.subVectors(Li, Ni), ji.subVectors(Fi, Li);
          let e2 = [0, -Vi.z, Vi.y, 0, -Wi.z, Wi.y, 0, -ji.z, ji.y, Vi.z, 0, -Vi.x, Wi.z, 0, -Wi.x, ji.z, 0, -ji.x, -Vi.y, Vi.x, 0, -Wi.y, Wi.x, 0, -ji.y, ji.x, 0];
          return !!Ji(e2, Fi, Ni, Li, Di) && (e2 = [1, 0, 0, 0, 1, 0, 0, 0, 1], !!Ji(e2, Fi, Ni, Li, Di) && (Hi.crossVectors(Vi, Wi), e2 = [Hi.x, Hi.y, Hi.z], Ji(e2, Fi, Ni, Li, Di)));
        }
        clampPoint(t2, e2) {
          return e2.copy(t2).clamp(this.min, this.max);
        }
        distanceToPoint(t2) {
          return this.clampPoint(t2, Pi).distanceTo(t2);
        }
        getBoundingSphere(t2) {
          return this.isEmpty() ? t2.makeEmpty() : (this.getCenter(t2.center), t2.radius = 0.5 * this.getSize(Pi).length()), t2;
        }
        intersect(t2) {
          return this.min.max(t2.min), this.max.min(t2.max), this.isEmpty() && this.makeEmpty(), this;
        }
        union(t2) {
          return this.min.min(t2.min), this.max.max(t2.max), this;
        }
        applyMatrix4(t2) {
          return this.isEmpty() || (Ei[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t2), Ei[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t2), Ei[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t2), Ei[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t2), Ei[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t2), Ei[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t2), Ei[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t2), Ei[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t2), this.setFromPoints(Ei)), this;
        }
        translate(t2) {
          return this.min.add(t2), this.max.add(t2), this;
        }
        equals(t2) {
          return t2.min.equals(this.min) && t2.max.equals(this.max);
        }
      };
      Ei = [new Ii(), new Ii(), new Ii(), new Ii(), new Ii(), new Ii(), new Ii(), new Ii()];
      Pi = new Ii();
      Oi = new Ri();
      Fi = new Ii();
      Ni = new Ii();
      Li = new Ii();
      Vi = new Ii();
      Wi = new Ii();
      ji = new Ii();
      Ui = new Ii();
      Di = new Ii();
      Hi = new Ii();
      qi = new Ii();
      Xi = new Ri();
      Yi = new Ii();
      Zi = new Ii();
      Gi = class {
        constructor(t2 = new Ii(), e2 = -1) {
          this.isSphere = true, this.center = t2, this.radius = e2;
        }
        set(t2, e2) {
          return this.center.copy(t2), this.radius = e2, this;
        }
        setFromPoints(t2, e2) {
          const s2 = this.center;
          void 0 !== e2 ? s2.copy(e2) : Xi.setFromPoints(t2).getCenter(s2);
          let i2 = 0;
          for (let e3 = 0, r2 = t2.length; e3 < r2; e3++) i2 = Math.max(i2, s2.distanceToSquared(t2[e3]));
          return this.radius = Math.sqrt(i2), this;
        }
        copy(t2) {
          return this.center.copy(t2.center), this.radius = t2.radius, this;
        }
        isEmpty() {
          return this.radius < 0;
        }
        makeEmpty() {
          return this.center.set(0, 0, 0), this.radius = -1, this;
        }
        containsPoint(t2) {
          return t2.distanceToSquared(this.center) <= this.radius * this.radius;
        }
        distanceToPoint(t2) {
          return t2.distanceTo(this.center) - this.radius;
        }
        intersectsSphere(t2) {
          const e2 = this.radius + t2.radius;
          return t2.center.distanceToSquared(this.center) <= e2 * e2;
        }
        intersectsBox(t2) {
          return t2.intersectsSphere(this);
        }
        intersectsPlane(t2) {
          return Math.abs(t2.distanceToPoint(this.center)) <= this.radius;
        }
        clampPoint(t2, e2) {
          const s2 = this.center.distanceToSquared(t2);
          return e2.copy(t2), s2 > this.radius * this.radius && (e2.sub(this.center).normalize(), e2.multiplyScalar(this.radius).add(this.center)), e2;
        }
        getBoundingBox(t2) {
          return this.isEmpty() ? (t2.makeEmpty(), t2) : (t2.set(this.center, this.center), t2.expandByScalar(this.radius), t2);
        }
        applyMatrix4(t2) {
          return this.center.applyMatrix4(t2), this.radius = this.radius * t2.getMaxScaleOnAxis(), this;
        }
        translate(t2) {
          return this.center.add(t2), this;
        }
        expandByPoint(t2) {
          if (this.isEmpty()) return this.center.copy(t2), this.radius = 0, this;
          Yi.subVectors(t2, this.center);
          const e2 = Yi.lengthSq();
          if (e2 > this.radius * this.radius) {
            const t3 = Math.sqrt(e2), s2 = 0.5 * (t3 - this.radius);
            this.center.addScaledVector(Yi, s2 / t3), this.radius += s2;
          }
          return this;
        }
        union(t2) {
          return t2.isEmpty() ? this : this.isEmpty() ? (this.copy(t2), this) : (true === this.center.equals(t2.center) ? this.radius = Math.max(this.radius, t2.radius) : (Zi.subVectors(t2.center, this.center).setLength(t2.radius), this.expandByPoint(Yi.copy(t2.center).add(Zi)), this.expandByPoint(Yi.copy(t2.center).sub(Zi))), this);
        }
        equals(t2) {
          return t2.center.equals(this.center) && t2.radius === this.radius;
        }
        clone() {
          return new this.constructor().copy(this);
        }
      };
      $i = new Ii();
      Qi = new Ii();
      Ki = new Ii();
      tr = new Ii();
      er = new Ii();
      sr = new Ii();
      ir = new Ii();
      rr = class {
        constructor(t2 = new Ii(), e2 = new Ii(0, 0, -1)) {
          this.origin = t2, this.direction = e2;
        }
        set(t2, e2) {
          return this.origin.copy(t2), this.direction.copy(e2), this;
        }
        copy(t2) {
          return this.origin.copy(t2.origin), this.direction.copy(t2.direction), this;
        }
        at(t2, e2) {
          return e2.copy(this.origin).addScaledVector(this.direction, t2);
        }
        lookAt(t2) {
          return this.direction.copy(t2).sub(this.origin).normalize(), this;
        }
        recast(t2) {
          return this.origin.copy(this.at(t2, $i)), this;
        }
        closestPointToPoint(t2, e2) {
          e2.subVectors(t2, this.origin);
          const s2 = e2.dot(this.direction);
          return s2 < 0 ? e2.copy(this.origin) : e2.copy(this.origin).addScaledVector(this.direction, s2);
        }
        distanceToPoint(t2) {
          return Math.sqrt(this.distanceSqToPoint(t2));
        }
        distanceSqToPoint(t2) {
          const e2 = $i.subVectors(t2, this.origin).dot(this.direction);
          return e2 < 0 ? this.origin.distanceToSquared(t2) : ($i.copy(this.origin).addScaledVector(this.direction, e2), $i.distanceToSquared(t2));
        }
        distanceSqToSegment(t2, e2, s2, i2) {
          Qi.copy(t2).add(e2).multiplyScalar(0.5), Ki.copy(e2).sub(t2).normalize(), tr.copy(this.origin).sub(Qi);
          const r2 = 0.5 * t2.distanceTo(e2), n2 = -this.direction.dot(Ki), o2 = tr.dot(this.direction), a2 = -tr.dot(Ki), h2 = tr.lengthSq(), l2 = Math.abs(1 - n2 * n2);
          let c2, u2, d2, p2;
          if (l2 > 0) if (c2 = n2 * a2 - o2, u2 = n2 * o2 - a2, p2 = r2 * l2, c2 >= 0) if (u2 >= -p2) if (u2 <= p2) {
            const t3 = 1 / l2;
            c2 *= t3, u2 *= t3, d2 = c2 * (c2 + n2 * u2 + 2 * o2) + u2 * (n2 * c2 + u2 + 2 * a2) + h2;
          } else u2 = r2, c2 = Math.max(0, -(n2 * u2 + o2)), d2 = -c2 * c2 + u2 * (u2 + 2 * a2) + h2;
          else u2 = -r2, c2 = Math.max(0, -(n2 * u2 + o2)), d2 = -c2 * c2 + u2 * (u2 + 2 * a2) + h2;
          else u2 <= -p2 ? (c2 = Math.max(0, -(-n2 * r2 + o2)), u2 = c2 > 0 ? -r2 : Math.min(Math.max(-r2, -a2), r2), d2 = -c2 * c2 + u2 * (u2 + 2 * a2) + h2) : u2 <= p2 ? (c2 = 0, u2 = Math.min(Math.max(-r2, -a2), r2), d2 = u2 * (u2 + 2 * a2) + h2) : (c2 = Math.max(0, -(n2 * r2 + o2)), u2 = c2 > 0 ? r2 : Math.min(Math.max(-r2, -a2), r2), d2 = -c2 * c2 + u2 * (u2 + 2 * a2) + h2);
          else u2 = n2 > 0 ? -r2 : r2, c2 = Math.max(0, -(n2 * u2 + o2)), d2 = -c2 * c2 + u2 * (u2 + 2 * a2) + h2;
          return s2 && s2.copy(this.origin).addScaledVector(this.direction, c2), i2 && i2.copy(Qi).addScaledVector(Ki, u2), d2;
        }
        intersectSphere(t2, e2) {
          $i.subVectors(t2.center, this.origin);
          const s2 = $i.dot(this.direction), i2 = $i.dot($i) - s2 * s2, r2 = t2.radius * t2.radius;
          if (i2 > r2) return null;
          const n2 = Math.sqrt(r2 - i2), o2 = s2 - n2, a2 = s2 + n2;
          return a2 < 0 ? null : o2 < 0 ? this.at(a2, e2) : this.at(o2, e2);
        }
        intersectsSphere(t2) {
          return this.distanceSqToPoint(t2.center) <= t2.radius * t2.radius;
        }
        distanceToPlane(t2) {
          const e2 = t2.normal.dot(this.direction);
          if (0 === e2) return 0 === t2.distanceToPoint(this.origin) ? 0 : null;
          const s2 = -(this.origin.dot(t2.normal) + t2.constant) / e2;
          return s2 >= 0 ? s2 : null;
        }
        intersectPlane(t2, e2) {
          const s2 = this.distanceToPlane(t2);
          return null === s2 ? null : this.at(s2, e2);
        }
        intersectsPlane(t2) {
          const e2 = t2.distanceToPoint(this.origin);
          if (0 === e2) return true;
          return t2.normal.dot(this.direction) * e2 < 0;
        }
        intersectBox(t2, e2) {
          let s2, i2, r2, n2, o2, a2;
          const h2 = 1 / this.direction.x, l2 = 1 / this.direction.y, c2 = 1 / this.direction.z, u2 = this.origin;
          return h2 >= 0 ? (s2 = (t2.min.x - u2.x) * h2, i2 = (t2.max.x - u2.x) * h2) : (s2 = (t2.max.x - u2.x) * h2, i2 = (t2.min.x - u2.x) * h2), l2 >= 0 ? (r2 = (t2.min.y - u2.y) * l2, n2 = (t2.max.y - u2.y) * l2) : (r2 = (t2.max.y - u2.y) * l2, n2 = (t2.min.y - u2.y) * l2), s2 > n2 || r2 > i2 ? null : ((r2 > s2 || isNaN(s2)) && (s2 = r2), (n2 < i2 || isNaN(i2)) && (i2 = n2), c2 >= 0 ? (o2 = (t2.min.z - u2.z) * c2, a2 = (t2.max.z - u2.z) * c2) : (o2 = (t2.max.z - u2.z) * c2, a2 = (t2.min.z - u2.z) * c2), s2 > a2 || o2 > i2 ? null : ((o2 > s2 || s2 != s2) && (s2 = o2), (a2 < i2 || i2 != i2) && (i2 = a2), i2 < 0 ? null : this.at(s2 >= 0 ? s2 : i2, e2)));
        }
        intersectsBox(t2) {
          return null !== this.intersectBox(t2, $i);
        }
        intersectTriangle(t2, e2, s2, i2, r2) {
          er.subVectors(e2, t2), sr.subVectors(s2, t2), ir.crossVectors(er, sr);
          let n2, o2 = this.direction.dot(ir);
          if (o2 > 0) {
            if (i2) return null;
            n2 = 1;
          } else {
            if (!(o2 < 0)) return null;
            n2 = -1, o2 = -o2;
          }
          tr.subVectors(this.origin, t2);
          const a2 = n2 * this.direction.dot(sr.crossVectors(tr, sr));
          if (a2 < 0) return null;
          const h2 = n2 * this.direction.dot(er.cross(tr));
          if (h2 < 0) return null;
          if (a2 + h2 > o2) return null;
          const l2 = -n2 * tr.dot(ir);
          return l2 < 0 ? null : this.at(l2 / o2, r2);
        }
        applyMatrix4(t2) {
          return this.origin.applyMatrix4(t2), this.direction.transformDirection(t2), this;
        }
        equals(t2) {
          return t2.origin.equals(this.origin) && t2.direction.equals(this.direction);
        }
        clone() {
          return new this.constructor().copy(this);
        }
      };
      nr = class _nr {
        constructor(t2, e2, s2, i2, r2, n2, o2, a2, h2, l2, c2, u2, d2, p2, m2, y2) {
          _nr.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], void 0 !== t2 && this.set(t2, e2, s2, i2, r2, n2, o2, a2, h2, l2, c2, u2, d2, p2, m2, y2);
        }
        set(t2, e2, s2, i2, r2, n2, o2, a2, h2, l2, c2, u2, d2, p2, m2, y2) {
          const f2 = this.elements;
          return f2[0] = t2, f2[4] = e2, f2[8] = s2, f2[12] = i2, f2[1] = r2, f2[5] = n2, f2[9] = o2, f2[13] = a2, f2[2] = h2, f2[6] = l2, f2[10] = c2, f2[14] = u2, f2[3] = d2, f2[7] = p2, f2[11] = m2, f2[15] = y2, this;
        }
        identity() {
          return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
        }
        clone() {
          return new _nr().fromArray(this.elements);
        }
        copy(t2) {
          const e2 = this.elements, s2 = t2.elements;
          return e2[0] = s2[0], e2[1] = s2[1], e2[2] = s2[2], e2[3] = s2[3], e2[4] = s2[4], e2[5] = s2[5], e2[6] = s2[6], e2[7] = s2[7], e2[8] = s2[8], e2[9] = s2[9], e2[10] = s2[10], e2[11] = s2[11], e2[12] = s2[12], e2[13] = s2[13], e2[14] = s2[14], e2[15] = s2[15], this;
        }
        copyPosition(t2) {
          const e2 = this.elements, s2 = t2.elements;
          return e2[12] = s2[12], e2[13] = s2[13], e2[14] = s2[14], this;
        }
        setFromMatrix3(t2) {
          const e2 = t2.elements;
          return this.set(e2[0], e2[3], e2[6], 0, e2[1], e2[4], e2[7], 0, e2[2], e2[5], e2[8], 0, 0, 0, 0, 1), this;
        }
        extractBasis(t2, e2, s2) {
          return t2.setFromMatrixColumn(this, 0), e2.setFromMatrixColumn(this, 1), s2.setFromMatrixColumn(this, 2), this;
        }
        makeBasis(t2, e2, s2) {
          return this.set(t2.x, e2.x, s2.x, 0, t2.y, e2.y, s2.y, 0, t2.z, e2.z, s2.z, 0, 0, 0, 0, 1), this;
        }
        extractRotation(t2) {
          const e2 = this.elements, s2 = t2.elements, i2 = 1 / or.setFromMatrixColumn(t2, 0).length(), r2 = 1 / or.setFromMatrixColumn(t2, 1).length(), n2 = 1 / or.setFromMatrixColumn(t2, 2).length();
          return e2[0] = s2[0] * i2, e2[1] = s2[1] * i2, e2[2] = s2[2] * i2, e2[3] = 0, e2[4] = s2[4] * r2, e2[5] = s2[5] * r2, e2[6] = s2[6] * r2, e2[7] = 0, e2[8] = s2[8] * n2, e2[9] = s2[9] * n2, e2[10] = s2[10] * n2, e2[11] = 0, e2[12] = 0, e2[13] = 0, e2[14] = 0, e2[15] = 1, this;
        }
        makeRotationFromEuler(t2) {
          const e2 = this.elements, s2 = t2.x, i2 = t2.y, r2 = t2.z, n2 = Math.cos(s2), o2 = Math.sin(s2), a2 = Math.cos(i2), h2 = Math.sin(i2), l2 = Math.cos(r2), c2 = Math.sin(r2);
          if ("XYZ" === t2.order) {
            const t3 = n2 * l2, s3 = n2 * c2, i3 = o2 * l2, r3 = o2 * c2;
            e2[0] = a2 * l2, e2[4] = -a2 * c2, e2[8] = h2, e2[1] = s3 + i3 * h2, e2[5] = t3 - r3 * h2, e2[9] = -o2 * a2, e2[2] = r3 - t3 * h2, e2[6] = i3 + s3 * h2, e2[10] = n2 * a2;
          } else if ("YXZ" === t2.order) {
            const t3 = a2 * l2, s3 = a2 * c2, i3 = h2 * l2, r3 = h2 * c2;
            e2[0] = t3 + r3 * o2, e2[4] = i3 * o2 - s3, e2[8] = n2 * h2, e2[1] = n2 * c2, e2[5] = n2 * l2, e2[9] = -o2, e2[2] = s3 * o2 - i3, e2[6] = r3 + t3 * o2, e2[10] = n2 * a2;
          } else if ("ZXY" === t2.order) {
            const t3 = a2 * l2, s3 = a2 * c2, i3 = h2 * l2, r3 = h2 * c2;
            e2[0] = t3 - r3 * o2, e2[4] = -n2 * c2, e2[8] = i3 + s3 * o2, e2[1] = s3 + i3 * o2, e2[5] = n2 * l2, e2[9] = r3 - t3 * o2, e2[2] = -n2 * h2, e2[6] = o2, e2[10] = n2 * a2;
          } else if ("ZYX" === t2.order) {
            const t3 = n2 * l2, s3 = n2 * c2, i3 = o2 * l2, r3 = o2 * c2;
            e2[0] = a2 * l2, e2[4] = i3 * h2 - s3, e2[8] = t3 * h2 + r3, e2[1] = a2 * c2, e2[5] = r3 * h2 + t3, e2[9] = s3 * h2 - i3, e2[2] = -h2, e2[6] = o2 * a2, e2[10] = n2 * a2;
          } else if ("YZX" === t2.order) {
            const t3 = n2 * a2, s3 = n2 * h2, i3 = o2 * a2, r3 = o2 * h2;
            e2[0] = a2 * l2, e2[4] = r3 - t3 * c2, e2[8] = i3 * c2 + s3, e2[1] = c2, e2[5] = n2 * l2, e2[9] = -o2 * l2, e2[2] = -h2 * l2, e2[6] = s3 * c2 + i3, e2[10] = t3 - r3 * c2;
          } else if ("XZY" === t2.order) {
            const t3 = n2 * a2, s3 = n2 * h2, i3 = o2 * a2, r3 = o2 * h2;
            e2[0] = a2 * l2, e2[4] = -c2, e2[8] = h2 * l2, e2[1] = t3 * c2 + r3, e2[5] = n2 * l2, e2[9] = s3 * c2 - i3, e2[2] = i3 * c2 - s3, e2[6] = o2 * l2, e2[10] = r3 * c2 + t3;
          }
          return e2[3] = 0, e2[7] = 0, e2[11] = 0, e2[12] = 0, e2[13] = 0, e2[14] = 0, e2[15] = 1, this;
        }
        makeRotationFromQuaternion(t2) {
          return this.compose(hr, t2, lr);
        }
        lookAt(t2, e2, s2) {
          const i2 = this.elements;
          return dr.subVectors(t2, e2), 0 === dr.lengthSq() && (dr.z = 1), dr.normalize(), cr.crossVectors(s2, dr), 0 === cr.lengthSq() && (1 === Math.abs(s2.z) ? dr.x += 1e-4 : dr.z += 1e-4, dr.normalize(), cr.crossVectors(s2, dr)), cr.normalize(), ur.crossVectors(dr, cr), i2[0] = cr.x, i2[4] = ur.x, i2[8] = dr.x, i2[1] = cr.y, i2[5] = ur.y, i2[9] = dr.y, i2[2] = cr.z, i2[6] = ur.z, i2[10] = dr.z, this;
        }
        multiply(t2) {
          return this.multiplyMatrices(this, t2);
        }
        premultiply(t2) {
          return this.multiplyMatrices(t2, this);
        }
        multiplyMatrices(t2, e2) {
          const s2 = t2.elements, i2 = e2.elements, r2 = this.elements, n2 = s2[0], o2 = s2[4], a2 = s2[8], h2 = s2[12], l2 = s2[1], c2 = s2[5], u2 = s2[9], d2 = s2[13], p2 = s2[2], m2 = s2[6], y2 = s2[10], f2 = s2[14], g2 = s2[3], x2 = s2[7], b2 = s2[11], v2 = s2[15], w2 = i2[0], M2 = i2[4], S2 = i2[8], _2 = i2[12], A2 = i2[1], T2 = i2[5], z2 = i2[9], C2 = i2[13], I2 = i2[2], B2 = i2[6], k2 = i2[10], R2 = i2[14], E2 = i2[3], P2 = i2[7], O2 = i2[11], F2 = i2[15];
          return r2[0] = n2 * w2 + o2 * A2 + a2 * I2 + h2 * E2, r2[4] = n2 * M2 + o2 * T2 + a2 * B2 + h2 * P2, r2[8] = n2 * S2 + o2 * z2 + a2 * k2 + h2 * O2, r2[12] = n2 * _2 + o2 * C2 + a2 * R2 + h2 * F2, r2[1] = l2 * w2 + c2 * A2 + u2 * I2 + d2 * E2, r2[5] = l2 * M2 + c2 * T2 + u2 * B2 + d2 * P2, r2[9] = l2 * S2 + c2 * z2 + u2 * k2 + d2 * O2, r2[13] = l2 * _2 + c2 * C2 + u2 * R2 + d2 * F2, r2[2] = p2 * w2 + m2 * A2 + y2 * I2 + f2 * E2, r2[6] = p2 * M2 + m2 * T2 + y2 * B2 + f2 * P2, r2[10] = p2 * S2 + m2 * z2 + y2 * k2 + f2 * O2, r2[14] = p2 * _2 + m2 * C2 + y2 * R2 + f2 * F2, r2[3] = g2 * w2 + x2 * A2 + b2 * I2 + v2 * E2, r2[7] = g2 * M2 + x2 * T2 + b2 * B2 + v2 * P2, r2[11] = g2 * S2 + x2 * z2 + b2 * k2 + v2 * O2, r2[15] = g2 * _2 + x2 * C2 + b2 * R2 + v2 * F2, this;
        }
        multiplyScalar(t2) {
          const e2 = this.elements;
          return e2[0] *= t2, e2[4] *= t2, e2[8] *= t2, e2[12] *= t2, e2[1] *= t2, e2[5] *= t2, e2[9] *= t2, e2[13] *= t2, e2[2] *= t2, e2[6] *= t2, e2[10] *= t2, e2[14] *= t2, e2[3] *= t2, e2[7] *= t2, e2[11] *= t2, e2[15] *= t2, this;
        }
        determinant() {
          const t2 = this.elements, e2 = t2[0], s2 = t2[4], i2 = t2[8], r2 = t2[12], n2 = t2[1], o2 = t2[5], a2 = t2[9], h2 = t2[13], l2 = t2[2], c2 = t2[6], u2 = t2[10], d2 = t2[14];
          return t2[3] * (+r2 * a2 * c2 - i2 * h2 * c2 - r2 * o2 * u2 + s2 * h2 * u2 + i2 * o2 * d2 - s2 * a2 * d2) + t2[7] * (+e2 * a2 * d2 - e2 * h2 * u2 + r2 * n2 * u2 - i2 * n2 * d2 + i2 * h2 * l2 - r2 * a2 * l2) + t2[11] * (+e2 * h2 * c2 - e2 * o2 * d2 - r2 * n2 * c2 + s2 * n2 * d2 + r2 * o2 * l2 - s2 * h2 * l2) + t2[15] * (-i2 * o2 * l2 - e2 * a2 * c2 + e2 * o2 * u2 + i2 * n2 * c2 - s2 * n2 * u2 + s2 * a2 * l2);
        }
        transpose() {
          const t2 = this.elements;
          let e2;
          return e2 = t2[1], t2[1] = t2[4], t2[4] = e2, e2 = t2[2], t2[2] = t2[8], t2[8] = e2, e2 = t2[6], t2[6] = t2[9], t2[9] = e2, e2 = t2[3], t2[3] = t2[12], t2[12] = e2, e2 = t2[7], t2[7] = t2[13], t2[13] = e2, e2 = t2[11], t2[11] = t2[14], t2[14] = e2, this;
        }
        setPosition(t2, e2, s2) {
          const i2 = this.elements;
          return t2.isVector3 ? (i2[12] = t2.x, i2[13] = t2.y, i2[14] = t2.z) : (i2[12] = t2, i2[13] = e2, i2[14] = s2), this;
        }
        invert() {
          const t2 = this.elements, e2 = t2[0], s2 = t2[1], i2 = t2[2], r2 = t2[3], n2 = t2[4], o2 = t2[5], a2 = t2[6], h2 = t2[7], l2 = t2[8], c2 = t2[9], u2 = t2[10], d2 = t2[11], p2 = t2[12], m2 = t2[13], y2 = t2[14], f2 = t2[15], g2 = c2 * y2 * h2 - m2 * u2 * h2 + m2 * a2 * d2 - o2 * y2 * d2 - c2 * a2 * f2 + o2 * u2 * f2, x2 = p2 * u2 * h2 - l2 * y2 * h2 - p2 * a2 * d2 + n2 * y2 * d2 + l2 * a2 * f2 - n2 * u2 * f2, b2 = l2 * m2 * h2 - p2 * c2 * h2 + p2 * o2 * d2 - n2 * m2 * d2 - l2 * o2 * f2 + n2 * c2 * f2, v2 = p2 * c2 * a2 - l2 * m2 * a2 - p2 * o2 * u2 + n2 * m2 * u2 + l2 * o2 * y2 - n2 * c2 * y2, w2 = e2 * g2 + s2 * x2 + i2 * b2 + r2 * v2;
          if (0 === w2) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
          const M2 = 1 / w2;
          return t2[0] = g2 * M2, t2[1] = (m2 * u2 * r2 - c2 * y2 * r2 - m2 * i2 * d2 + s2 * y2 * d2 + c2 * i2 * f2 - s2 * u2 * f2) * M2, t2[2] = (o2 * y2 * r2 - m2 * a2 * r2 + m2 * i2 * h2 - s2 * y2 * h2 - o2 * i2 * f2 + s2 * a2 * f2) * M2, t2[3] = (c2 * a2 * r2 - o2 * u2 * r2 - c2 * i2 * h2 + s2 * u2 * h2 + o2 * i2 * d2 - s2 * a2 * d2) * M2, t2[4] = x2 * M2, t2[5] = (l2 * y2 * r2 - p2 * u2 * r2 + p2 * i2 * d2 - e2 * y2 * d2 - l2 * i2 * f2 + e2 * u2 * f2) * M2, t2[6] = (p2 * a2 * r2 - n2 * y2 * r2 - p2 * i2 * h2 + e2 * y2 * h2 + n2 * i2 * f2 - e2 * a2 * f2) * M2, t2[7] = (n2 * u2 * r2 - l2 * a2 * r2 + l2 * i2 * h2 - e2 * u2 * h2 - n2 * i2 * d2 + e2 * a2 * d2) * M2, t2[8] = b2 * M2, t2[9] = (p2 * c2 * r2 - l2 * m2 * r2 - p2 * s2 * d2 + e2 * m2 * d2 + l2 * s2 * f2 - e2 * c2 * f2) * M2, t2[10] = (n2 * m2 * r2 - p2 * o2 * r2 + p2 * s2 * h2 - e2 * m2 * h2 - n2 * s2 * f2 + e2 * o2 * f2) * M2, t2[11] = (l2 * o2 * r2 - n2 * c2 * r2 - l2 * s2 * h2 + e2 * c2 * h2 + n2 * s2 * d2 - e2 * o2 * d2) * M2, t2[12] = v2 * M2, t2[13] = (l2 * m2 * i2 - p2 * c2 * i2 + p2 * s2 * u2 - e2 * m2 * u2 - l2 * s2 * y2 + e2 * c2 * y2) * M2, t2[14] = (p2 * o2 * i2 - n2 * m2 * i2 - p2 * s2 * a2 + e2 * m2 * a2 + n2 * s2 * y2 - e2 * o2 * y2) * M2, t2[15] = (n2 * c2 * i2 - l2 * o2 * i2 + l2 * s2 * a2 - e2 * c2 * a2 - n2 * s2 * u2 + e2 * o2 * u2) * M2, this;
        }
        scale(t2) {
          const e2 = this.elements, s2 = t2.x, i2 = t2.y, r2 = t2.z;
          return e2[0] *= s2, e2[4] *= i2, e2[8] *= r2, e2[1] *= s2, e2[5] *= i2, e2[9] *= r2, e2[2] *= s2, e2[6] *= i2, e2[10] *= r2, e2[3] *= s2, e2[7] *= i2, e2[11] *= r2, this;
        }
        getMaxScaleOnAxis() {
          const t2 = this.elements, e2 = t2[0] * t2[0] + t2[1] * t2[1] + t2[2] * t2[2], s2 = t2[4] * t2[4] + t2[5] * t2[5] + t2[6] * t2[6], i2 = t2[8] * t2[8] + t2[9] * t2[9] + t2[10] * t2[10];
          return Math.sqrt(Math.max(e2, s2, i2));
        }
        makeTranslation(t2, e2, s2) {
          return t2.isVector3 ? this.set(1, 0, 0, t2.x, 0, 1, 0, t2.y, 0, 0, 1, t2.z, 0, 0, 0, 1) : this.set(1, 0, 0, t2, 0, 1, 0, e2, 0, 0, 1, s2, 0, 0, 0, 1), this;
        }
        makeRotationX(t2) {
          const e2 = Math.cos(t2), s2 = Math.sin(t2);
          return this.set(1, 0, 0, 0, 0, e2, -s2, 0, 0, s2, e2, 0, 0, 0, 0, 1), this;
        }
        makeRotationY(t2) {
          const e2 = Math.cos(t2), s2 = Math.sin(t2);
          return this.set(e2, 0, s2, 0, 0, 1, 0, 0, -s2, 0, e2, 0, 0, 0, 0, 1), this;
        }
        makeRotationZ(t2) {
          const e2 = Math.cos(t2), s2 = Math.sin(t2);
          return this.set(e2, -s2, 0, 0, s2, e2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
        }
        makeRotationAxis(t2, e2) {
          const s2 = Math.cos(e2), i2 = Math.sin(e2), r2 = 1 - s2, n2 = t2.x, o2 = t2.y, a2 = t2.z, h2 = r2 * n2, l2 = r2 * o2;
          return this.set(h2 * n2 + s2, h2 * o2 - i2 * a2, h2 * a2 + i2 * o2, 0, h2 * o2 + i2 * a2, l2 * o2 + s2, l2 * a2 - i2 * n2, 0, h2 * a2 - i2 * o2, l2 * a2 + i2 * n2, r2 * a2 * a2 + s2, 0, 0, 0, 0, 1), this;
        }
        makeScale(t2, e2, s2) {
          return this.set(t2, 0, 0, 0, 0, e2, 0, 0, 0, 0, s2, 0, 0, 0, 0, 1), this;
        }
        makeShear(t2, e2, s2, i2, r2, n2) {
          return this.set(1, s2, r2, 0, t2, 1, n2, 0, e2, i2, 1, 0, 0, 0, 0, 1), this;
        }
        compose(t2, e2, s2) {
          const i2 = this.elements, r2 = e2._x, n2 = e2._y, o2 = e2._z, a2 = e2._w, h2 = r2 + r2, l2 = n2 + n2, c2 = o2 + o2, u2 = r2 * h2, d2 = r2 * l2, p2 = r2 * c2, m2 = n2 * l2, y2 = n2 * c2, f2 = o2 * c2, g2 = a2 * h2, x2 = a2 * l2, b2 = a2 * c2, v2 = s2.x, w2 = s2.y, M2 = s2.z;
          return i2[0] = (1 - (m2 + f2)) * v2, i2[1] = (d2 + b2) * v2, i2[2] = (p2 - x2) * v2, i2[3] = 0, i2[4] = (d2 - b2) * w2, i2[5] = (1 - (u2 + f2)) * w2, i2[6] = (y2 + g2) * w2, i2[7] = 0, i2[8] = (p2 + x2) * M2, i2[9] = (y2 - g2) * M2, i2[10] = (1 - (u2 + m2)) * M2, i2[11] = 0, i2[12] = t2.x, i2[13] = t2.y, i2[14] = t2.z, i2[15] = 1, this;
        }
        decompose(t2, e2, s2) {
          const i2 = this.elements;
          let r2 = or.set(i2[0], i2[1], i2[2]).length();
          const n2 = or.set(i2[4], i2[5], i2[6]).length(), o2 = or.set(i2[8], i2[9], i2[10]).length();
          this.determinant() < 0 && (r2 = -r2), t2.x = i2[12], t2.y = i2[13], t2.z = i2[14], ar.copy(this);
          const a2 = 1 / r2, h2 = 1 / n2, l2 = 1 / o2;
          return ar.elements[0] *= a2, ar.elements[1] *= a2, ar.elements[2] *= a2, ar.elements[4] *= h2, ar.elements[5] *= h2, ar.elements[6] *= h2, ar.elements[8] *= l2, ar.elements[9] *= l2, ar.elements[10] *= l2, e2.setFromRotationMatrix(ar), s2.x = r2, s2.y = n2, s2.z = o2, this;
        }
        makePerspective(t2, e2, s2, i2, r2, n2, o2 = 2e3) {
          const a2 = this.elements, h2 = 2 * r2 / (e2 - t2), l2 = 2 * r2 / (s2 - i2), c2 = (e2 + t2) / (e2 - t2), u2 = (s2 + i2) / (s2 - i2);
          let d2, p2;
          if (o2 === Os) d2 = -(n2 + r2) / (n2 - r2), p2 = -2 * n2 * r2 / (n2 - r2);
          else {
            if (o2 !== Fs) throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o2);
            d2 = -n2 / (n2 - r2), p2 = -n2 * r2 / (n2 - r2);
          }
          return a2[0] = h2, a2[4] = 0, a2[8] = c2, a2[12] = 0, a2[1] = 0, a2[5] = l2, a2[9] = u2, a2[13] = 0, a2[2] = 0, a2[6] = 0, a2[10] = d2, a2[14] = p2, a2[3] = 0, a2[7] = 0, a2[11] = -1, a2[15] = 0, this;
        }
        makeOrthographic(t2, e2, s2, i2, r2, n2, o2 = 2e3) {
          const a2 = this.elements, h2 = 1 / (e2 - t2), l2 = 1 / (s2 - i2), c2 = 1 / (n2 - r2), u2 = (e2 + t2) * h2, d2 = (s2 + i2) * l2;
          let p2, m2;
          if (o2 === Os) p2 = (n2 + r2) * c2, m2 = -2 * c2;
          else {
            if (o2 !== Fs) throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o2);
            p2 = r2 * c2, m2 = -1 * c2;
          }
          return a2[0] = 2 * h2, a2[4] = 0, a2[8] = 0, a2[12] = -u2, a2[1] = 0, a2[5] = 2 * l2, a2[9] = 0, a2[13] = -d2, a2[2] = 0, a2[6] = 0, a2[10] = m2, a2[14] = -p2, a2[3] = 0, a2[7] = 0, a2[11] = 0, a2[15] = 1, this;
        }
        equals(t2) {
          const e2 = this.elements, s2 = t2.elements;
          for (let t3 = 0; t3 < 16; t3++) if (e2[t3] !== s2[t3]) return false;
          return true;
        }
        fromArray(t2, e2 = 0) {
          for (let s2 = 0; s2 < 16; s2++) this.elements[s2] = t2[s2 + e2];
          return this;
        }
        toArray(t2 = [], e2 = 0) {
          const s2 = this.elements;
          return t2[e2] = s2[0], t2[e2 + 1] = s2[1], t2[e2 + 2] = s2[2], t2[e2 + 3] = s2[3], t2[e2 + 4] = s2[4], t2[e2 + 5] = s2[5], t2[e2 + 6] = s2[6], t2[e2 + 7] = s2[7], t2[e2 + 8] = s2[8], t2[e2 + 9] = s2[9], t2[e2 + 10] = s2[10], t2[e2 + 11] = s2[11], t2[e2 + 12] = s2[12], t2[e2 + 13] = s2[13], t2[e2 + 14] = s2[14], t2[e2 + 15] = s2[15], t2;
        }
      };
      or = new Ii();
      ar = new nr();
      hr = new Ii(0, 0, 0);
      lr = new Ii(1, 1, 1);
      cr = new Ii();
      ur = new Ii();
      dr = new Ii();
      pr = new nr();
      mr = new Ci();
      yr = class _yr {
        constructor(t2 = 0, e2 = 0, s2 = 0, i2 = _yr.DEFAULT_ORDER) {
          this.isEuler = true, this._x = t2, this._y = e2, this._z = s2, this._order = i2;
        }
        get x() {
          return this._x;
        }
        set x(t2) {
          this._x = t2, this._onChangeCallback();
        }
        get y() {
          return this._y;
        }
        set y(t2) {
          this._y = t2, this._onChangeCallback();
        }
        get z() {
          return this._z;
        }
        set z(t2) {
          this._z = t2, this._onChangeCallback();
        }
        get order() {
          return this._order;
        }
        set order(t2) {
          this._order = t2, this._onChangeCallback();
        }
        set(t2, e2, s2, i2 = this._order) {
          return this._x = t2, this._y = e2, this._z = s2, this._order = i2, this._onChangeCallback(), this;
        }
        clone() {
          return new this.constructor(this._x, this._y, this._z, this._order);
        }
        copy(t2) {
          return this._x = t2._x, this._y = t2._y, this._z = t2._z, this._order = t2._order, this._onChangeCallback(), this;
        }
        setFromRotationMatrix(t2, e2 = this._order, s2 = true) {
          const i2 = t2.elements, r2 = i2[0], n2 = i2[4], o2 = i2[8], a2 = i2[1], h2 = i2[5], l2 = i2[9], c2 = i2[2], u2 = i2[6], d2 = i2[10];
          switch (e2) {
            case "XYZ":
              this._y = Math.asin(Ds(o2, -1, 1)), Math.abs(o2) < 0.9999999 ? (this._x = Math.atan2(-l2, d2), this._z = Math.atan2(-n2, r2)) : (this._x = Math.atan2(u2, h2), this._z = 0);
              break;
            case "YXZ":
              this._x = Math.asin(-Ds(l2, -1, 1)), Math.abs(l2) < 0.9999999 ? (this._y = Math.atan2(o2, d2), this._z = Math.atan2(a2, h2)) : (this._y = Math.atan2(-c2, r2), this._z = 0);
              break;
            case "ZXY":
              this._x = Math.asin(Ds(u2, -1, 1)), Math.abs(u2) < 0.9999999 ? (this._y = Math.atan2(-c2, d2), this._z = Math.atan2(-n2, h2)) : (this._y = 0, this._z = Math.atan2(a2, r2));
              break;
            case "ZYX":
              this._y = Math.asin(-Ds(c2, -1, 1)), Math.abs(c2) < 0.9999999 ? (this._x = Math.atan2(u2, d2), this._z = Math.atan2(a2, r2)) : (this._x = 0, this._z = Math.atan2(-n2, h2));
              break;
            case "YZX":
              this._z = Math.asin(Ds(a2, -1, 1)), Math.abs(a2) < 0.9999999 ? (this._x = Math.atan2(-l2, h2), this._y = Math.atan2(-c2, r2)) : (this._x = 0, this._y = Math.atan2(o2, d2));
              break;
            case "XZY":
              this._z = Math.asin(-Ds(n2, -1, 1)), Math.abs(n2) < 0.9999999 ? (this._x = Math.atan2(u2, h2), this._y = Math.atan2(o2, r2)) : (this._x = Math.atan2(-l2, d2), this._y = 0);
              break;
            default:
              console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e2);
          }
          return this._order = e2, true === s2 && this._onChangeCallback(), this;
        }
        setFromQuaternion(t2, e2, s2) {
          return pr.makeRotationFromQuaternion(t2), this.setFromRotationMatrix(pr, e2, s2);
        }
        setFromVector3(t2, e2 = this._order) {
          return this.set(t2.x, t2.y, t2.z, e2);
        }
        reorder(t2) {
          return mr.setFromEuler(this), this.setFromQuaternion(mr, t2);
        }
        equals(t2) {
          return t2._x === this._x && t2._y === this._y && t2._z === this._z && t2._order === this._order;
        }
        fromArray(t2) {
          return this._x = t2[0], this._y = t2[1], this._z = t2[2], void 0 !== t2[3] && (this._order = t2[3]), this._onChangeCallback(), this;
        }
        toArray(t2 = [], e2 = 0) {
          return t2[e2] = this._x, t2[e2 + 1] = this._y, t2[e2 + 2] = this._z, t2[e2 + 3] = this._order, t2;
        }
        _onChange(t2) {
          return this._onChangeCallback = t2, this;
        }
        _onChangeCallback() {
        }
        *[Symbol.iterator]() {
          yield this._x, yield this._y, yield this._z, yield this._order;
        }
      };
      yr.DEFAULT_ORDER = "XYZ";
      fr = class {
        constructor() {
          this.mask = 1;
        }
        set(t2) {
          this.mask = 1 << t2 >>> 0;
        }
        enable(t2) {
          this.mask |= 1 << t2;
        }
        enableAll() {
          this.mask = -1;
        }
        toggle(t2) {
          this.mask ^= 1 << t2;
        }
        disable(t2) {
          this.mask &= ~(1 << t2);
        }
        disableAll() {
          this.mask = 0;
        }
        test(t2) {
          return !!(this.mask & t2.mask);
        }
        isEnabled(t2) {
          return !!(this.mask & 1 << t2);
        }
      };
      gr = 0;
      xr = new Ii();
      br = new Ci();
      vr = new nr();
      wr = new Ii();
      Mr = new Ii();
      Sr = new Ii();
      _r = new Ci();
      Ar = new Ii(1, 0, 0);
      Tr = new Ii(0, 1, 0);
      zr = new Ii(0, 0, 1);
      Cr = { type: "added" };
      Ir = { type: "removed" };
      Br = { type: "childadded", child: null };
      kr = { type: "childremoved", child: null };
      Rr = class _Rr extends Ns {
        constructor() {
          super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: gr++ }), this.uuid = Us(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _Rr.DEFAULT_UP.clone();
          const t2 = new Ii(), e2 = new yr(), s2 = new Ci(), i2 = new Ii(1, 1, 1);
          e2._onChange((function() {
            s2.setFromEuler(e2, false);
          })), s2._onChange((function() {
            e2.setFromQuaternion(s2, void 0, false);
          })), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t2 }, rotation: { configurable: true, enumerable: true, value: e2 }, quaternion: { configurable: true, enumerable: true, value: s2 }, scale: { configurable: true, enumerable: true, value: i2 }, modelViewMatrix: { value: new nr() }, normalMatrix: { value: new Gs() } }), this.matrix = new nr(), this.matrixWorld = new nr(), this.matrixAutoUpdate = _Rr.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _Rr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new fr(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
        }
        onBeforeShadow() {
        }
        onAfterShadow() {
        }
        onBeforeRender() {
        }
        onAfterRender() {
        }
        applyMatrix4(t2) {
          this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t2), this.matrix.decompose(this.position, this.quaternion, this.scale);
        }
        applyQuaternion(t2) {
          return this.quaternion.premultiply(t2), this;
        }
        setRotationFromAxisAngle(t2, e2) {
          this.quaternion.setFromAxisAngle(t2, e2);
        }
        setRotationFromEuler(t2) {
          this.quaternion.setFromEuler(t2, true);
        }
        setRotationFromMatrix(t2) {
          this.quaternion.setFromRotationMatrix(t2);
        }
        setRotationFromQuaternion(t2) {
          this.quaternion.copy(t2);
        }
        rotateOnAxis(t2, e2) {
          return br.setFromAxisAngle(t2, e2), this.quaternion.multiply(br), this;
        }
        rotateOnWorldAxis(t2, e2) {
          return br.setFromAxisAngle(t2, e2), this.quaternion.premultiply(br), this;
        }
        rotateX(t2) {
          return this.rotateOnAxis(Ar, t2);
        }
        rotateY(t2) {
          return this.rotateOnAxis(Tr, t2);
        }
        rotateZ(t2) {
          return this.rotateOnAxis(zr, t2);
        }
        translateOnAxis(t2, e2) {
          return xr.copy(t2).applyQuaternion(this.quaternion), this.position.add(xr.multiplyScalar(e2)), this;
        }
        translateX(t2) {
          return this.translateOnAxis(Ar, t2);
        }
        translateY(t2) {
          return this.translateOnAxis(Tr, t2);
        }
        translateZ(t2) {
          return this.translateOnAxis(zr, t2);
        }
        localToWorld(t2) {
          return this.updateWorldMatrix(true, false), t2.applyMatrix4(this.matrixWorld);
        }
        worldToLocal(t2) {
          return this.updateWorldMatrix(true, false), t2.applyMatrix4(vr.copy(this.matrixWorld).invert());
        }
        lookAt(t2, e2, s2) {
          t2.isVector3 ? wr.copy(t2) : wr.set(t2, e2, s2);
          const i2 = this.parent;
          this.updateWorldMatrix(true, false), Mr.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? vr.lookAt(Mr, wr, this.up) : vr.lookAt(wr, Mr, this.up), this.quaternion.setFromRotationMatrix(vr), i2 && (vr.extractRotation(i2.matrixWorld), br.setFromRotationMatrix(vr), this.quaternion.premultiply(br.invert()));
        }
        add(t2) {
          if (arguments.length > 1) {
            for (let t3 = 0; t3 < arguments.length; t3++) this.add(arguments[t3]);
            return this;
          }
          return t2 === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t2), this) : (t2 && t2.isObject3D ? (t2.removeFromParent(), t2.parent = this, this.children.push(t2), t2.dispatchEvent(Cr), Br.child = t2, this.dispatchEvent(Br), Br.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t2), this);
        }
        remove(t2) {
          if (arguments.length > 1) {
            for (let t3 = 0; t3 < arguments.length; t3++) this.remove(arguments[t3]);
            return this;
          }
          const e2 = this.children.indexOf(t2);
          return -1 !== e2 && (t2.parent = null, this.children.splice(e2, 1), t2.dispatchEvent(Ir), kr.child = t2, this.dispatchEvent(kr), kr.child = null), this;
        }
        removeFromParent() {
          const t2 = this.parent;
          return null !== t2 && t2.remove(this), this;
        }
        clear() {
          return this.remove(...this.children);
        }
        attach(t2) {
          return this.updateWorldMatrix(true, false), vr.copy(this.matrixWorld).invert(), null !== t2.parent && (t2.parent.updateWorldMatrix(true, false), vr.multiply(t2.parent.matrixWorld)), t2.applyMatrix4(vr), t2.removeFromParent(), t2.parent = this, this.children.push(t2), t2.updateWorldMatrix(false, true), t2.dispatchEvent(Cr), Br.child = t2, this.dispatchEvent(Br), Br.child = null, this;
        }
        getObjectById(t2) {
          return this.getObjectByProperty("id", t2);
        }
        getObjectByName(t2) {
          return this.getObjectByProperty("name", t2);
        }
        getObjectByProperty(t2, e2) {
          if (this[t2] === e2) return this;
          for (let s2 = 0, i2 = this.children.length; s2 < i2; s2++) {
            const i3 = this.children[s2].getObjectByProperty(t2, e2);
            if (void 0 !== i3) return i3;
          }
        }
        getObjectsByProperty(t2, e2, s2 = []) {
          this[t2] === e2 && s2.push(this);
          const i2 = this.children;
          for (let r2 = 0, n2 = i2.length; r2 < n2; r2++) i2[r2].getObjectsByProperty(t2, e2, s2);
          return s2;
        }
        getWorldPosition(t2) {
          return this.updateWorldMatrix(true, false), t2.setFromMatrixPosition(this.matrixWorld);
        }
        getWorldQuaternion(t2) {
          return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Mr, t2, Sr), t2;
        }
        getWorldScale(t2) {
          return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Mr, _r, t2), t2;
        }
        getWorldDirection(t2) {
          this.updateWorldMatrix(true, false);
          const e2 = this.matrixWorld.elements;
          return t2.set(e2[8], e2[9], e2[10]).normalize();
        }
        raycast() {
        }
        traverse(t2) {
          t2(this);
          const e2 = this.children;
          for (let s2 = 0, i2 = e2.length; s2 < i2; s2++) e2[s2].traverse(t2);
        }
        traverseVisible(t2) {
          if (false === this.visible) return;
          t2(this);
          const e2 = this.children;
          for (let s2 = 0, i2 = e2.length; s2 < i2; s2++) e2[s2].traverseVisible(t2);
        }
        traverseAncestors(t2) {
          const e2 = this.parent;
          null !== e2 && (t2(e2), e2.traverseAncestors(t2));
        }
        updateMatrix() {
          this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
        }
        updateMatrixWorld(t2) {
          this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t2) && (true === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, t2 = true);
          const e2 = this.children;
          for (let s2 = 0, i2 = e2.length; s2 < i2; s2++) {
            e2[s2].updateMatrixWorld(t2);
          }
        }
        updateWorldMatrix(t2, e2) {
          const s2 = this.parent;
          if (true === t2 && null !== s2 && s2.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), true === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), true === e2) {
            const t3 = this.children;
            for (let e3 = 0, s3 = t3.length; e3 < s3; e3++) {
              t3[e3].updateWorldMatrix(false, true);
            }
          }
        }
        toJSON(t2) {
          const e2 = void 0 === t2 || "string" == typeof t2, s2 = {};
          e2 && (t2 = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, s2.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" });
          const i2 = {};
          function r2(e3, s3) {
            return void 0 === e3[s3.uuid] && (e3[s3.uuid] = s3.toJSON(t2)), s3.uuid;
          }
          if (i2.uuid = this.uuid, i2.type = this.type, "" !== this.name && (i2.name = this.name), true === this.castShadow && (i2.castShadow = true), true === this.receiveShadow && (i2.receiveShadow = true), false === this.visible && (i2.visible = false), false === this.frustumCulled && (i2.frustumCulled = false), 0 !== this.renderOrder && (i2.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i2.userData = this.userData), i2.layers = this.layers.mask, i2.matrix = this.matrix.toArray(), i2.up = this.up.toArray(), false === this.matrixAutoUpdate && (i2.matrixAutoUpdate = false), this.isInstancedMesh && (i2.type = "InstancedMesh", i2.count = this.count, i2.instanceMatrix = this.instanceMatrix.toJSON(), null !== this.instanceColor && (i2.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i2.type = "BatchedMesh", i2.perObjectFrustumCulled = this.perObjectFrustumCulled, i2.sortObjects = this.sortObjects, i2.drawRanges = this._drawRanges, i2.reservedRanges = this._reservedRanges, i2.visibility = this._visibility, i2.active = this._active, i2.bounds = this._bounds.map(((t3) => ({ boxInitialized: t3.boxInitialized, boxMin: t3.box.min.toArray(), boxMax: t3.box.max.toArray(), sphereInitialized: t3.sphereInitialized, sphereRadius: t3.sphere.radius, sphereCenter: t3.sphere.center.toArray() }))), i2.maxInstanceCount = this._maxInstanceCount, i2.maxVertexCount = this._maxVertexCount, i2.maxIndexCount = this._maxIndexCount, i2.geometryInitialized = this._geometryInitialized, i2.geometryCount = this._geometryCount, i2.matricesTexture = this._matricesTexture.toJSON(t2), null !== this._colorsTexture && (i2.colorsTexture = this._colorsTexture.toJSON(t2)), null !== this.boundingSphere && (i2.boundingSphere = { center: i2.boundingSphere.center.toArray(), radius: i2.boundingSphere.radius }), null !== this.boundingBox && (i2.boundingBox = { min: i2.boundingBox.min.toArray(), max: i2.boundingBox.max.toArray() })), this.isScene) this.background && (this.background.isColor ? i2.background = this.background.toJSON() : this.background.isTexture && (i2.background = this.background.toJSON(t2).uuid)), this.environment && this.environment.isTexture && true !== this.environment.isRenderTargetTexture && (i2.environment = this.environment.toJSON(t2).uuid);
          else if (this.isMesh || this.isLine || this.isPoints) {
            i2.geometry = r2(t2.geometries, this.geometry);
            const e3 = this.geometry.parameters;
            if (void 0 !== e3 && void 0 !== e3.shapes) {
              const s3 = e3.shapes;
              if (Array.isArray(s3)) for (let e4 = 0, i3 = s3.length; e4 < i3; e4++) {
                const i4 = s3[e4];
                r2(t2.shapes, i4);
              }
              else r2(t2.shapes, s3);
            }
          }
          if (this.isSkinnedMesh && (i2.bindMode = this.bindMode, i2.bindMatrix = this.bindMatrix.toArray(), void 0 !== this.skeleton && (r2(t2.skeletons, this.skeleton), i2.skeleton = this.skeleton.uuid)), void 0 !== this.material) if (Array.isArray(this.material)) {
            const e3 = [];
            for (let s3 = 0, i3 = this.material.length; s3 < i3; s3++) e3.push(r2(t2.materials, this.material[s3]));
            i2.material = e3;
          } else i2.material = r2(t2.materials, this.material);
          if (this.children.length > 0) {
            i2.children = [];
            for (let e3 = 0; e3 < this.children.length; e3++) i2.children.push(this.children[e3].toJSON(t2).object);
          }
          if (this.animations.length > 0) {
            i2.animations = [];
            for (let e3 = 0; e3 < this.animations.length; e3++) {
              const s3 = this.animations[e3];
              i2.animations.push(r2(t2.animations, s3));
            }
          }
          if (e2) {
            const e3 = n2(t2.geometries), i3 = n2(t2.materials), r3 = n2(t2.textures), o2 = n2(t2.images), a2 = n2(t2.shapes), h2 = n2(t2.skeletons), l2 = n2(t2.animations), c2 = n2(t2.nodes);
            e3.length > 0 && (s2.geometries = e3), i3.length > 0 && (s2.materials = i3), r3.length > 0 && (s2.textures = r3), o2.length > 0 && (s2.images = o2), a2.length > 0 && (s2.shapes = a2), h2.length > 0 && (s2.skeletons = h2), l2.length > 0 && (s2.animations = l2), c2.length > 0 && (s2.nodes = c2);
          }
          return s2.object = i2, s2;
          function n2(t3) {
            const e3 = [];
            for (const s3 in t3) {
              const i3 = t3[s3];
              delete i3.metadata, e3.push(i3);
            }
            return e3;
          }
        }
        clone(t2) {
          return new this.constructor().copy(this, t2);
        }
        copy(t2, e2 = true) {
          if (this.name = t2.name, this.up.copy(t2.up), this.position.copy(t2.position), this.rotation.order = t2.rotation.order, this.quaternion.copy(t2.quaternion), this.scale.copy(t2.scale), this.matrix.copy(t2.matrix), this.matrixWorld.copy(t2.matrixWorld), this.matrixAutoUpdate = t2.matrixAutoUpdate, this.matrixWorldAutoUpdate = t2.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t2.matrixWorldNeedsUpdate, this.layers.mask = t2.layers.mask, this.visible = t2.visible, this.castShadow = t2.castShadow, this.receiveShadow = t2.receiveShadow, this.frustumCulled = t2.frustumCulled, this.renderOrder = t2.renderOrder, this.animations = t2.animations.slice(), this.userData = JSON.parse(JSON.stringify(t2.userData)), true === e2) for (let e3 = 0; e3 < t2.children.length; e3++) {
            const s2 = t2.children[e3];
            this.add(s2.clone());
          }
          return this;
        }
      };
      Rr.DEFAULT_UP = new Ii(0, 1, 0), Rr.DEFAULT_MATRIX_AUTO_UPDATE = true, Rr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
      Er = new Ii();
      Pr = new Ii();
      Or = new Ii();
      Fr = new Ii();
      Nr = new Ii();
      Lr = new Ii();
      Vr = new Ii();
      Wr = new Ii();
      jr = new Ii();
      Ur = new Ii();
      Dr = new wi();
      Hr = new wi();
      qr = new wi();
      Jr = class _Jr {
        constructor(t2 = new Ii(), e2 = new Ii(), s2 = new Ii()) {
          this.a = t2, this.b = e2, this.c = s2;
        }
        static getNormal(t2, e2, s2, i2) {
          i2.subVectors(s2, e2), Er.subVectors(t2, e2), i2.cross(Er);
          const r2 = i2.lengthSq();
          return r2 > 0 ? i2.multiplyScalar(1 / Math.sqrt(r2)) : i2.set(0, 0, 0);
        }
        static getBarycoord(t2, e2, s2, i2, r2) {
          Er.subVectors(i2, e2), Pr.subVectors(s2, e2), Or.subVectors(t2, e2);
          const n2 = Er.dot(Er), o2 = Er.dot(Pr), a2 = Er.dot(Or), h2 = Pr.dot(Pr), l2 = Pr.dot(Or), c2 = n2 * h2 - o2 * o2;
          if (0 === c2) return r2.set(0, 0, 0), null;
          const u2 = 1 / c2, d2 = (h2 * a2 - o2 * l2) * u2, p2 = (n2 * l2 - o2 * a2) * u2;
          return r2.set(1 - d2 - p2, p2, d2);
        }
        static containsPoint(t2, e2, s2, i2) {
          return null !== this.getBarycoord(t2, e2, s2, i2, Fr) && (Fr.x >= 0 && Fr.y >= 0 && Fr.x + Fr.y <= 1);
        }
        static getInterpolation(t2, e2, s2, i2, r2, n2, o2, a2) {
          return null === this.getBarycoord(t2, e2, s2, i2, Fr) ? (a2.x = 0, a2.y = 0, "z" in a2 && (a2.z = 0), "w" in a2 && (a2.w = 0), null) : (a2.setScalar(0), a2.addScaledVector(r2, Fr.x), a2.addScaledVector(n2, Fr.y), a2.addScaledVector(o2, Fr.z), a2);
        }
        static getInterpolatedAttribute(t2, e2, s2, i2, r2, n2) {
          return Dr.setScalar(0), Hr.setScalar(0), qr.setScalar(0), Dr.fromBufferAttribute(t2, e2), Hr.fromBufferAttribute(t2, s2), qr.fromBufferAttribute(t2, i2), n2.setScalar(0), n2.addScaledVector(Dr, r2.x), n2.addScaledVector(Hr, r2.y), n2.addScaledVector(qr, r2.z), n2;
        }
        static isFrontFacing(t2, e2, s2, i2) {
          return Er.subVectors(s2, e2), Pr.subVectors(t2, e2), Er.cross(Pr).dot(i2) < 0;
        }
        set(t2, e2, s2) {
          return this.a.copy(t2), this.b.copy(e2), this.c.copy(s2), this;
        }
        setFromPointsAndIndices(t2, e2, s2, i2) {
          return this.a.copy(t2[e2]), this.b.copy(t2[s2]), this.c.copy(t2[i2]), this;
        }
        setFromAttributeAndIndices(t2, e2, s2, i2) {
          return this.a.fromBufferAttribute(t2, e2), this.b.fromBufferAttribute(t2, s2), this.c.fromBufferAttribute(t2, i2), this;
        }
        clone() {
          return new this.constructor().copy(this);
        }
        copy(t2) {
          return this.a.copy(t2.a), this.b.copy(t2.b), this.c.copy(t2.c), this;
        }
        getArea() {
          return Er.subVectors(this.c, this.b), Pr.subVectors(this.a, this.b), 0.5 * Er.cross(Pr).length();
        }
        getMidpoint(t2) {
          return t2.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
        }
        getNormal(t2) {
          return _Jr.getNormal(this.a, this.b, this.c, t2);
        }
        getPlane(t2) {
          return t2.setFromCoplanarPoints(this.a, this.b, this.c);
        }
        getBarycoord(t2, e2) {
          return _Jr.getBarycoord(t2, this.a, this.b, this.c, e2);
        }
        getInterpolation(t2, e2, s2, i2, r2) {
          return _Jr.getInterpolation(t2, this.a, this.b, this.c, e2, s2, i2, r2);
        }
        containsPoint(t2) {
          return _Jr.containsPoint(t2, this.a, this.b, this.c);
        }
        isFrontFacing(t2) {
          return _Jr.isFrontFacing(this.a, this.b, this.c, t2);
        }
        intersectsBox(t2) {
          return t2.intersectsTriangle(this);
        }
        closestPointToPoint(t2, e2) {
          const s2 = this.a, i2 = this.b, r2 = this.c;
          let n2, o2;
          Nr.subVectors(i2, s2), Lr.subVectors(r2, s2), Wr.subVectors(t2, s2);
          const a2 = Nr.dot(Wr), h2 = Lr.dot(Wr);
          if (a2 <= 0 && h2 <= 0) return e2.copy(s2);
          jr.subVectors(t2, i2);
          const l2 = Nr.dot(jr), c2 = Lr.dot(jr);
          if (l2 >= 0 && c2 <= l2) return e2.copy(i2);
          const u2 = a2 * c2 - l2 * h2;
          if (u2 <= 0 && a2 >= 0 && l2 <= 0) return n2 = a2 / (a2 - l2), e2.copy(s2).addScaledVector(Nr, n2);
          Ur.subVectors(t2, r2);
          const d2 = Nr.dot(Ur), p2 = Lr.dot(Ur);
          if (p2 >= 0 && d2 <= p2) return e2.copy(r2);
          const m2 = d2 * h2 - a2 * p2;
          if (m2 <= 0 && h2 >= 0 && p2 <= 0) return o2 = h2 / (h2 - p2), e2.copy(s2).addScaledVector(Lr, o2);
          const y2 = l2 * p2 - d2 * c2;
          if (y2 <= 0 && c2 - l2 >= 0 && d2 - p2 >= 0) return Vr.subVectors(r2, i2), o2 = (c2 - l2) / (c2 - l2 + (d2 - p2)), e2.copy(i2).addScaledVector(Vr, o2);
          const f2 = 1 / (y2 + m2 + u2);
          return n2 = m2 * f2, o2 = u2 * f2, e2.copy(s2).addScaledVector(Nr, n2).addScaledVector(Lr, o2);
        }
        equals(t2) {
          return t2.a.equals(this.a) && t2.b.equals(this.b) && t2.c.equals(this.c);
        }
      };
      Xr = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
      Yr = { h: 0, s: 0, l: 0 };
      Zr = { h: 0, s: 0, l: 0 };
      $r = class {
        constructor(t2, e2, s2) {
          return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t2, e2, s2);
        }
        set(t2, e2, s2) {
          if (void 0 === e2 && void 0 === s2) {
            const e3 = t2;
            e3 && e3.isColor ? this.copy(e3) : "number" == typeof e3 ? this.setHex(e3) : "string" == typeof e3 && this.setStyle(e3);
          } else this.setRGB(t2, e2, s2);
          return this;
        }
        setScalar(t2) {
          return this.r = t2, this.g = t2, this.b = t2, this;
        }
        setHex(t2, e2 = Ge) {
          return t2 = Math.floor(t2), this.r = (t2 >> 16 & 255) / 255, this.g = (t2 >> 8 & 255) / 255, this.b = (255 & t2) / 255, ui.toWorkingColorSpace(this, e2), this;
        }
        setRGB(t2, e2, s2, i2 = ui.workingColorSpace) {
          return this.r = t2, this.g = e2, this.b = s2, ui.toWorkingColorSpace(this, i2), this;
        }
        setHSL(t2, e2, s2, i2 = ui.workingColorSpace) {
          if (t2 = Hs(t2, 1), e2 = Ds(e2, 0, 1), s2 = Ds(s2, 0, 1), 0 === e2) this.r = this.g = this.b = s2;
          else {
            const i3 = s2 <= 0.5 ? s2 * (1 + e2) : s2 + e2 - s2 * e2, r2 = 2 * s2 - i3;
            this.r = Gr(r2, i3, t2 + 1 / 3), this.g = Gr(r2, i3, t2), this.b = Gr(r2, i3, t2 - 1 / 3);
          }
          return ui.toWorkingColorSpace(this, i2), this;
        }
        setStyle(t2, e2 = Ge) {
          function s2(e3) {
            void 0 !== e3 && parseFloat(e3) < 1 && console.warn("THREE.Color: Alpha component of " + t2 + " will be ignored.");
          }
          let i2;
          if (i2 = /^(\w+)\(([^\)]*)\)/.exec(t2)) {
            let r2;
            const n2 = i2[1], o2 = i2[2];
            switch (n2) {
              case "rgb":
              case "rgba":
                if (r2 = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o2)) return s2(r2[4]), this.setRGB(Math.min(255, parseInt(r2[1], 10)) / 255, Math.min(255, parseInt(r2[2], 10)) / 255, Math.min(255, parseInt(r2[3], 10)) / 255, e2);
                if (r2 = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o2)) return s2(r2[4]), this.setRGB(Math.min(100, parseInt(r2[1], 10)) / 100, Math.min(100, parseInt(r2[2], 10)) / 100, Math.min(100, parseInt(r2[3], 10)) / 100, e2);
                break;
              case "hsl":
              case "hsla":
                if (r2 = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o2)) return s2(r2[4]), this.setHSL(parseFloat(r2[1]) / 360, parseFloat(r2[2]) / 100, parseFloat(r2[3]) / 100, e2);
                break;
              default:
                console.warn("THREE.Color: Unknown color model " + t2);
            }
          } else if (i2 = /^\#([A-Fa-f\d]+)$/.exec(t2)) {
            const s3 = i2[1], r2 = s3.length;
            if (3 === r2) return this.setRGB(parseInt(s3.charAt(0), 16) / 15, parseInt(s3.charAt(1), 16) / 15, parseInt(s3.charAt(2), 16) / 15, e2);
            if (6 === r2) return this.setHex(parseInt(s3, 16), e2);
            console.warn("THREE.Color: Invalid hex color " + t2);
          } else if (t2 && t2.length > 0) return this.setColorName(t2, e2);
          return this;
        }
        setColorName(t2, e2 = Ge) {
          const s2 = Xr[t2.toLowerCase()];
          return void 0 !== s2 ? this.setHex(s2, e2) : console.warn("THREE.Color: Unknown color " + t2), this;
        }
        clone() {
          return new this.constructor(this.r, this.g, this.b);
        }
        copy(t2) {
          return this.r = t2.r, this.g = t2.g, this.b = t2.b, this;
        }
        copySRGBToLinear(t2) {
          return this.r = di(t2.r), this.g = di(t2.g), this.b = di(t2.b), this;
        }
        copyLinearToSRGB(t2) {
          return this.r = pi(t2.r), this.g = pi(t2.g), this.b = pi(t2.b), this;
        }
        convertSRGBToLinear() {
          return this.copySRGBToLinear(this), this;
        }
        convertLinearToSRGB() {
          return this.copyLinearToSRGB(this), this;
        }
        getHex(t2 = Ge) {
          return ui.fromWorkingColorSpace(Qr.copy(this), t2), 65536 * Math.round(Ds(255 * Qr.r, 0, 255)) + 256 * Math.round(Ds(255 * Qr.g, 0, 255)) + Math.round(Ds(255 * Qr.b, 0, 255));
        }
        getHexString(t2 = Ge) {
          return ("000000" + this.getHex(t2).toString(16)).slice(-6);
        }
        getHSL(t2, e2 = ui.workingColorSpace) {
          ui.fromWorkingColorSpace(Qr.copy(this), e2);
          const s2 = Qr.r, i2 = Qr.g, r2 = Qr.b, n2 = Math.max(s2, i2, r2), o2 = Math.min(s2, i2, r2);
          let a2, h2;
          const l2 = (o2 + n2) / 2;
          if (o2 === n2) a2 = 0, h2 = 0;
          else {
            const t3 = n2 - o2;
            switch (h2 = l2 <= 0.5 ? t3 / (n2 + o2) : t3 / (2 - n2 - o2), n2) {
              case s2:
                a2 = (i2 - r2) / t3 + (i2 < r2 ? 6 : 0);
                break;
              case i2:
                a2 = (r2 - s2) / t3 + 2;
                break;
              case r2:
                a2 = (s2 - i2) / t3 + 4;
            }
            a2 /= 6;
          }
          return t2.h = a2, t2.s = h2, t2.l = l2, t2;
        }
        getRGB(t2, e2 = ui.workingColorSpace) {
          return ui.fromWorkingColorSpace(Qr.copy(this), e2), t2.r = Qr.r, t2.g = Qr.g, t2.b = Qr.b, t2;
        }
        getStyle(t2 = Ge) {
          ui.fromWorkingColorSpace(Qr.copy(this), t2);
          const e2 = Qr.r, s2 = Qr.g, i2 = Qr.b;
          return t2 !== Ge ? `color(${t2} ${e2.toFixed(3)} ${s2.toFixed(3)} ${i2.toFixed(3)})` : `rgb(${Math.round(255 * e2)},${Math.round(255 * s2)},${Math.round(255 * i2)})`;
        }
        offsetHSL(t2, e2, s2) {
          return this.getHSL(Yr), this.setHSL(Yr.h + t2, Yr.s + e2, Yr.l + s2);
        }
        add(t2) {
          return this.r += t2.r, this.g += t2.g, this.b += t2.b, this;
        }
        addColors(t2, e2) {
          return this.r = t2.r + e2.r, this.g = t2.g + e2.g, this.b = t2.b + e2.b, this;
        }
        addScalar(t2) {
          return this.r += t2, this.g += t2, this.b += t2, this;
        }
        sub(t2) {
          return this.r = Math.max(0, this.r - t2.r), this.g = Math.max(0, this.g - t2.g), this.b = Math.max(0, this.b - t2.b), this;
        }
        multiply(t2) {
          return this.r *= t2.r, this.g *= t2.g, this.b *= t2.b, this;
        }
        multiplyScalar(t2) {
          return this.r *= t2, this.g *= t2, this.b *= t2, this;
        }
        lerp(t2, e2) {
          return this.r += (t2.r - this.r) * e2, this.g += (t2.g - this.g) * e2, this.b += (t2.b - this.b) * e2, this;
        }
        lerpColors(t2, e2, s2) {
          return this.r = t2.r + (e2.r - t2.r) * s2, this.g = t2.g + (e2.g - t2.g) * s2, this.b = t2.b + (e2.b - t2.b) * s2, this;
        }
        lerpHSL(t2, e2) {
          this.getHSL(Yr), t2.getHSL(Zr);
          const s2 = qs(Yr.h, Zr.h, e2), i2 = qs(Yr.s, Zr.s, e2), r2 = qs(Yr.l, Zr.l, e2);
          return this.setHSL(s2, i2, r2), this;
        }
        setFromVector3(t2) {
          return this.r = t2.x, this.g = t2.y, this.b = t2.z, this;
        }
        applyMatrix3(t2) {
          const e2 = this.r, s2 = this.g, i2 = this.b, r2 = t2.elements;
          return this.r = r2[0] * e2 + r2[3] * s2 + r2[6] * i2, this.g = r2[1] * e2 + r2[4] * s2 + r2[7] * i2, this.b = r2[2] * e2 + r2[5] * s2 + r2[8] * i2, this;
        }
        equals(t2) {
          return t2.r === this.r && t2.g === this.g && t2.b === this.b;
        }
        fromArray(t2, e2 = 0) {
          return this.r = t2[e2], this.g = t2[e2 + 1], this.b = t2[e2 + 2], this;
        }
        toArray(t2 = [], e2 = 0) {
          return t2[e2] = this.r, t2[e2 + 1] = this.g, t2[e2 + 2] = this.b, t2;
        }
        fromBufferAttribute(t2, e2) {
          return this.r = t2.getX(e2), this.g = t2.getY(e2), this.b = t2.getZ(e2), this;
        }
        toJSON() {
          return this.getHex();
        }
        *[Symbol.iterator]() {
          yield this.r, yield this.g, yield this.b;
        }
      };
      Qr = new $r();
      $r.NAMES = Xr;
      Kr = 0;
      tn = class extends Ns {
        constructor() {
          super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: Kr++ }), this.uuid = Us(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new $r(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = es, this.stencilZFail = es, this.stencilZPass = es, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
        }
        get alphaTest() {
          return this._alphaTest;
        }
        set alphaTest(t2) {
          this._alphaTest > 0 != t2 > 0 && this.version++, this._alphaTest = t2;
        }
        onBeforeRender() {
        }
        onBeforeCompile() {
        }
        customProgramCacheKey() {
          return this.onBeforeCompile.toString();
        }
        setValues(t2) {
          if (void 0 !== t2) for (const e2 in t2) {
            const s2 = t2[e2];
            if (void 0 === s2) {
              console.warn(`THREE.Material: parameter '${e2}' has value of undefined.`);
              continue;
            }
            const i2 = this[e2];
            void 0 !== i2 ? i2 && i2.isColor ? i2.set(s2) : i2 && i2.isVector3 && s2 && s2.isVector3 ? i2.copy(s2) : this[e2] = s2 : console.warn(`THREE.Material: '${e2}' is not a property of THREE.${this.type}.`);
          }
        }
        toJSON(t2) {
          const e2 = void 0 === t2 || "string" == typeof t2;
          e2 && (t2 = { textures: {}, images: {} });
          const s2 = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
          function i2(t3) {
            const e3 = [];
            for (const s3 in t3) {
              const i3 = t3[s3];
              delete i3.metadata, e3.push(i3);
            }
            return e3;
          }
          if (s2.uuid = this.uuid, s2.type = this.type, "" !== this.name && (s2.name = this.name), this.color && this.color.isColor && (s2.color = this.color.getHex()), void 0 !== this.roughness && (s2.roughness = this.roughness), void 0 !== this.metalness && (s2.metalness = this.metalness), void 0 !== this.sheen && (s2.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (s2.sheenColor = this.sheenColor.getHex()), void 0 !== this.sheenRoughness && (s2.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (s2.emissive = this.emissive.getHex()), void 0 !== this.emissiveIntensity && 1 !== this.emissiveIntensity && (s2.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (s2.specular = this.specular.getHex()), void 0 !== this.specularIntensity && (s2.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (s2.specularColor = this.specularColor.getHex()), void 0 !== this.shininess && (s2.shininess = this.shininess), void 0 !== this.clearcoat && (s2.clearcoat = this.clearcoat), void 0 !== this.clearcoatRoughness && (s2.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (s2.clearcoatMap = this.clearcoatMap.toJSON(t2).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (s2.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t2).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (s2.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t2).uuid, s2.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), void 0 !== this.dispersion && (s2.dispersion = this.dispersion), void 0 !== this.iridescence && (s2.iridescence = this.iridescence), void 0 !== this.iridescenceIOR && (s2.iridescenceIOR = this.iridescenceIOR), void 0 !== this.iridescenceThicknessRange && (s2.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (s2.iridescenceMap = this.iridescenceMap.toJSON(t2).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (s2.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t2).uuid), void 0 !== this.anisotropy && (s2.anisotropy = this.anisotropy), void 0 !== this.anisotropyRotation && (s2.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (s2.anisotropyMap = this.anisotropyMap.toJSON(t2).uuid), this.map && this.map.isTexture && (s2.map = this.map.toJSON(t2).uuid), this.matcap && this.matcap.isTexture && (s2.matcap = this.matcap.toJSON(t2).uuid), this.alphaMap && this.alphaMap.isTexture && (s2.alphaMap = this.alphaMap.toJSON(t2).uuid), this.lightMap && this.lightMap.isTexture && (s2.lightMap = this.lightMap.toJSON(t2).uuid, s2.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (s2.aoMap = this.aoMap.toJSON(t2).uuid, s2.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (s2.bumpMap = this.bumpMap.toJSON(t2).uuid, s2.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (s2.normalMap = this.normalMap.toJSON(t2).uuid, s2.normalMapType = this.normalMapType, s2.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (s2.displacementMap = this.displacementMap.toJSON(t2).uuid, s2.displacementScale = this.displacementScale, s2.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (s2.roughnessMap = this.roughnessMap.toJSON(t2).uuid), this.metalnessMap && this.metalnessMap.isTexture && (s2.metalnessMap = this.metalnessMap.toJSON(t2).uuid), this.emissiveMap && this.emissiveMap.isTexture && (s2.emissiveMap = this.emissiveMap.toJSON(t2).uuid), this.specularMap && this.specularMap.isTexture && (s2.specularMap = this.specularMap.toJSON(t2).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (s2.specularIntensityMap = this.specularIntensityMap.toJSON(t2).uuid), this.specularColorMap && this.specularColorMap.isTexture && (s2.specularColorMap = this.specularColorMap.toJSON(t2).uuid), this.envMap && this.envMap.isTexture && (s2.envMap = this.envMap.toJSON(t2).uuid, void 0 !== this.combine && (s2.combine = this.combine)), void 0 !== this.envMapRotation && (s2.envMapRotation = this.envMapRotation.toArray()), void 0 !== this.envMapIntensity && (s2.envMapIntensity = this.envMapIntensity), void 0 !== this.reflectivity && (s2.reflectivity = this.reflectivity), void 0 !== this.refractionRatio && (s2.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (s2.gradientMap = this.gradientMap.toJSON(t2).uuid), void 0 !== this.transmission && (s2.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (s2.transmissionMap = this.transmissionMap.toJSON(t2).uuid), void 0 !== this.thickness && (s2.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (s2.thicknessMap = this.thicknessMap.toJSON(t2).uuid), void 0 !== this.attenuationDistance && this.attenuationDistance !== 1 / 0 && (s2.attenuationDistance = this.attenuationDistance), void 0 !== this.attenuationColor && (s2.attenuationColor = this.attenuationColor.getHex()), void 0 !== this.size && (s2.size = this.size), null !== this.shadowSide && (s2.shadowSide = this.shadowSide), void 0 !== this.sizeAttenuation && (s2.sizeAttenuation = this.sizeAttenuation), 1 !== this.blending && (s2.blending = this.blending), 0 !== this.side && (s2.side = this.side), true === this.vertexColors && (s2.vertexColors = true), this.opacity < 1 && (s2.opacity = this.opacity), true === this.transparent && (s2.transparent = true), 204 !== this.blendSrc && (s2.blendSrc = this.blendSrc), 205 !== this.blendDst && (s2.blendDst = this.blendDst), 100 !== this.blendEquation && (s2.blendEquation = this.blendEquation), null !== this.blendSrcAlpha && (s2.blendSrcAlpha = this.blendSrcAlpha), null !== this.blendDstAlpha && (s2.blendDstAlpha = this.blendDstAlpha), null !== this.blendEquationAlpha && (s2.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (s2.blendColor = this.blendColor.getHex()), 0 !== this.blendAlpha && (s2.blendAlpha = this.blendAlpha), 3 !== this.depthFunc && (s2.depthFunc = this.depthFunc), false === this.depthTest && (s2.depthTest = this.depthTest), false === this.depthWrite && (s2.depthWrite = this.depthWrite), false === this.colorWrite && (s2.colorWrite = this.colorWrite), 255 !== this.stencilWriteMask && (s2.stencilWriteMask = this.stencilWriteMask), 519 !== this.stencilFunc && (s2.stencilFunc = this.stencilFunc), 0 !== this.stencilRef && (s2.stencilRef = this.stencilRef), 255 !== this.stencilFuncMask && (s2.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== es && (s2.stencilFail = this.stencilFail), this.stencilZFail !== es && (s2.stencilZFail = this.stencilZFail), this.stencilZPass !== es && (s2.stencilZPass = this.stencilZPass), true === this.stencilWrite && (s2.stencilWrite = this.stencilWrite), void 0 !== this.rotation && 0 !== this.rotation && (s2.rotation = this.rotation), true === this.polygonOffset && (s2.polygonOffset = true), 0 !== this.polygonOffsetFactor && (s2.polygonOffsetFactor = this.polygonOffsetFactor), 0 !== this.polygonOffsetUnits && (s2.polygonOffsetUnits = this.polygonOffsetUnits), void 0 !== this.linewidth && 1 !== this.linewidth && (s2.linewidth = this.linewidth), void 0 !== this.dashSize && (s2.dashSize = this.dashSize), void 0 !== this.gapSize && (s2.gapSize = this.gapSize), void 0 !== this.scale && (s2.scale = this.scale), true === this.dithering && (s2.dithering = true), this.alphaTest > 0 && (s2.alphaTest = this.alphaTest), true === this.alphaHash && (s2.alphaHash = true), true === this.alphaToCoverage && (s2.alphaToCoverage = true), true === this.premultipliedAlpha && (s2.premultipliedAlpha = true), true === this.forceSinglePass && (s2.forceSinglePass = true), true === this.wireframe && (s2.wireframe = true), this.wireframeLinewidth > 1 && (s2.wireframeLinewidth = this.wireframeLinewidth), "round" !== this.wireframeLinecap && (s2.wireframeLinecap = this.wireframeLinecap), "round" !== this.wireframeLinejoin && (s2.wireframeLinejoin = this.wireframeLinejoin), true === this.flatShading && (s2.flatShading = true), false === this.visible && (s2.visible = false), false === this.toneMapped && (s2.toneMapped = false), false === this.fog && (s2.fog = false), Object.keys(this.userData).length > 0 && (s2.userData = this.userData), e2) {
            const e3 = i2(t2.textures), r2 = i2(t2.images);
            e3.length > 0 && (s2.textures = e3), r2.length > 0 && (s2.images = r2);
          }
          return s2;
        }
        clone() {
          return new this.constructor().copy(this);
        }
        copy(t2) {
          this.name = t2.name, this.blending = t2.blending, this.side = t2.side, this.vertexColors = t2.vertexColors, this.opacity = t2.opacity, this.transparent = t2.transparent, this.blendSrc = t2.blendSrc, this.blendDst = t2.blendDst, this.blendEquation = t2.blendEquation, this.blendSrcAlpha = t2.blendSrcAlpha, this.blendDstAlpha = t2.blendDstAlpha, this.blendEquationAlpha = t2.blendEquationAlpha, this.blendColor.copy(t2.blendColor), this.blendAlpha = t2.blendAlpha, this.depthFunc = t2.depthFunc, this.depthTest = t2.depthTest, this.depthWrite = t2.depthWrite, this.stencilWriteMask = t2.stencilWriteMask, this.stencilFunc = t2.stencilFunc, this.stencilRef = t2.stencilRef, this.stencilFuncMask = t2.stencilFuncMask, this.stencilFail = t2.stencilFail, this.stencilZFail = t2.stencilZFail, this.stencilZPass = t2.stencilZPass, this.stencilWrite = t2.stencilWrite;
          const e2 = t2.clippingPlanes;
          let s2 = null;
          if (null !== e2) {
            const t3 = e2.length;
            s2 = new Array(t3);
            for (let i2 = 0; i2 !== t3; ++i2) s2[i2] = e2[i2].clone();
          }
          return this.clippingPlanes = s2, this.clipIntersection = t2.clipIntersection, this.clipShadows = t2.clipShadows, this.shadowSide = t2.shadowSide, this.colorWrite = t2.colorWrite, this.precision = t2.precision, this.polygonOffset = t2.polygonOffset, this.polygonOffsetFactor = t2.polygonOffsetFactor, this.polygonOffsetUnits = t2.polygonOffsetUnits, this.dithering = t2.dithering, this.alphaTest = t2.alphaTest, this.alphaHash = t2.alphaHash, this.alphaToCoverage = t2.alphaToCoverage, this.premultipliedAlpha = t2.premultipliedAlpha, this.forceSinglePass = t2.forceSinglePass, this.visible = t2.visible, this.toneMapped = t2.toneMapped, this.userData = JSON.parse(JSON.stringify(t2.userData)), this;
        }
        dispose() {
          this.dispatchEvent({ type: "dispose" });
        }
        set needsUpdate(t2) {
          true === t2 && this.version++;
        }
        onBuild() {
          console.warn("Material: onBuild() has been removed.");
        }
      };
      en = class extends tn {
        constructor(t2) {
          super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new $r(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new yr(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(t2);
        }
        copy(t2) {
          return super.copy(t2), this.color.copy(t2.color), this.map = t2.map, this.lightMap = t2.lightMap, this.lightMapIntensity = t2.lightMapIntensity, this.aoMap = t2.aoMap, this.aoMapIntensity = t2.aoMapIntensity, this.specularMap = t2.specularMap, this.alphaMap = t2.alphaMap, this.envMap = t2.envMap, this.envMapRotation.copy(t2.envMapRotation), this.combine = t2.combine, this.reflectivity = t2.reflectivity, this.refractionRatio = t2.refractionRatio, this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this.wireframeLinecap = t2.wireframeLinecap, this.wireframeLinejoin = t2.wireframeLinejoin, this.fog = t2.fog, this;
        }
      };
      sn = rn();
      hn = new Ii();
      ln = new Zs();
      cn = class {
        constructor(t2, e2, s2 = false) {
          if (Array.isArray(t2)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
          this.isBufferAttribute = true, this.name = "", this.array = t2, this.itemSize = e2, this.count = void 0 !== t2 ? t2.length / e2 : 0, this.normalized = s2, this.usage = _s, this.updateRanges = [], this.gpuType = Rt, this.version = 0;
        }
        onUploadCallback() {
        }
        set needsUpdate(t2) {
          true === t2 && this.version++;
        }
        setUsage(t2) {
          return this.usage = t2, this;
        }
        addUpdateRange(t2, e2) {
          this.updateRanges.push({ start: t2, count: e2 });
        }
        clearUpdateRanges() {
          this.updateRanges.length = 0;
        }
        copy(t2) {
          return this.name = t2.name, this.array = new t2.array.constructor(t2.array), this.itemSize = t2.itemSize, this.count = t2.count, this.normalized = t2.normalized, this.usage = t2.usage, this.gpuType = t2.gpuType, this;
        }
        copyAt(t2, e2, s2) {
          t2 *= this.itemSize, s2 *= e2.itemSize;
          for (let i2 = 0, r2 = this.itemSize; i2 < r2; i2++) this.array[t2 + i2] = e2.array[s2 + i2];
          return this;
        }
        copyArray(t2) {
          return this.array.set(t2), this;
        }
        applyMatrix3(t2) {
          if (2 === this.itemSize) for (let e2 = 0, s2 = this.count; e2 < s2; e2++) ln.fromBufferAttribute(this, e2), ln.applyMatrix3(t2), this.setXY(e2, ln.x, ln.y);
          else if (3 === this.itemSize) for (let e2 = 0, s2 = this.count; e2 < s2; e2++) hn.fromBufferAttribute(this, e2), hn.applyMatrix3(t2), this.setXYZ(e2, hn.x, hn.y, hn.z);
          return this;
        }
        applyMatrix4(t2) {
          for (let e2 = 0, s2 = this.count; e2 < s2; e2++) hn.fromBufferAttribute(this, e2), hn.applyMatrix4(t2), this.setXYZ(e2, hn.x, hn.y, hn.z);
          return this;
        }
        applyNormalMatrix(t2) {
          for (let e2 = 0, s2 = this.count; e2 < s2; e2++) hn.fromBufferAttribute(this, e2), hn.applyNormalMatrix(t2), this.setXYZ(e2, hn.x, hn.y, hn.z);
          return this;
        }
        transformDirection(t2) {
          for (let e2 = 0, s2 = this.count; e2 < s2; e2++) hn.fromBufferAttribute(this, e2), hn.transformDirection(t2), this.setXYZ(e2, hn.x, hn.y, hn.z);
          return this;
        }
        set(t2, e2 = 0) {
          return this.array.set(t2, e2), this;
        }
        getComponent(t2, e2) {
          let s2 = this.array[t2 * this.itemSize + e2];
          return this.normalized && (s2 = Js(s2, this.array)), s2;
        }
        setComponent(t2, e2, s2) {
          return this.normalized && (s2 = Xs(s2, this.array)), this.array[t2 * this.itemSize + e2] = s2, this;
        }
        getX(t2) {
          let e2 = this.array[t2 * this.itemSize];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        setX(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.array[t2 * this.itemSize] = e2, this;
        }
        getY(t2) {
          let e2 = this.array[t2 * this.itemSize + 1];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        setY(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.array[t2 * this.itemSize + 1] = e2, this;
        }
        getZ(t2) {
          let e2 = this.array[t2 * this.itemSize + 2];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        setZ(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.array[t2 * this.itemSize + 2] = e2, this;
        }
        getW(t2) {
          let e2 = this.array[t2 * this.itemSize + 3];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        setW(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.array[t2 * this.itemSize + 3] = e2, this;
        }
        setXY(t2, e2, s2) {
          return t2 *= this.itemSize, this.normalized && (e2 = Xs(e2, this.array), s2 = Xs(s2, this.array)), this.array[t2 + 0] = e2, this.array[t2 + 1] = s2, this;
        }
        setXYZ(t2, e2, s2, i2) {
          return t2 *= this.itemSize, this.normalized && (e2 = Xs(e2, this.array), s2 = Xs(s2, this.array), i2 = Xs(i2, this.array)), this.array[t2 + 0] = e2, this.array[t2 + 1] = s2, this.array[t2 + 2] = i2, this;
        }
        setXYZW(t2, e2, s2, i2, r2) {
          return t2 *= this.itemSize, this.normalized && (e2 = Xs(e2, this.array), s2 = Xs(s2, this.array), i2 = Xs(i2, this.array), r2 = Xs(r2, this.array)), this.array[t2 + 0] = e2, this.array[t2 + 1] = s2, this.array[t2 + 2] = i2, this.array[t2 + 3] = r2, this;
        }
        onUpload(t2) {
          return this.onUploadCallback = t2, this;
        }
        clone() {
          return new this.constructor(this.array, this.itemSize).copy(this);
        }
        toJSON() {
          const t2 = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
          return "" !== this.name && (t2.name = this.name), this.usage !== _s && (t2.usage = this.usage), t2;
        }
      };
      yn = class extends cn {
        constructor(t2, e2, s2) {
          super(new Uint16Array(t2), e2, s2);
        }
      };
      gn = class extends cn {
        constructor(t2, e2, s2) {
          super(new Uint32Array(t2), e2, s2);
        }
      };
      bn = class extends cn {
        constructor(t2, e2, s2) {
          super(new Float32Array(t2), e2, s2);
        }
      };
      vn = 0;
      wn = new nr();
      Mn = new Rr();
      Sn = new Ii();
      _n = new Ri();
      An = new Ri();
      Tn = new Ii();
      zn = class _zn extends Ns {
        constructor() {
          super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: vn++ }), this.uuid = Us(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
        }
        getIndex() {
          return this.index;
        }
        setIndex(t2) {
          return Array.isArray(t2) ? this.index = new (Qs(t2) ? gn : yn)(t2, 1) : this.index = t2, this;
        }
        setIndirect(t2) {
          return this.indirect = t2, this;
        }
        getIndirect() {
          return this.indirect;
        }
        getAttribute(t2) {
          return this.attributes[t2];
        }
        setAttribute(t2, e2) {
          return this.attributes[t2] = e2, this;
        }
        deleteAttribute(t2) {
          return delete this.attributes[t2], this;
        }
        hasAttribute(t2) {
          return void 0 !== this.attributes[t2];
        }
        addGroup(t2, e2, s2 = 0) {
          this.groups.push({ start: t2, count: e2, materialIndex: s2 });
        }
        clearGroups() {
          this.groups = [];
        }
        setDrawRange(t2, e2) {
          this.drawRange.start = t2, this.drawRange.count = e2;
        }
        applyMatrix4(t2) {
          const e2 = this.attributes.position;
          void 0 !== e2 && (e2.applyMatrix4(t2), e2.needsUpdate = true);
          const s2 = this.attributes.normal;
          if (void 0 !== s2) {
            const e3 = new Gs().getNormalMatrix(t2);
            s2.applyNormalMatrix(e3), s2.needsUpdate = true;
          }
          const i2 = this.attributes.tangent;
          return void 0 !== i2 && (i2.transformDirection(t2), i2.needsUpdate = true), null !== this.boundingBox && this.computeBoundingBox(), null !== this.boundingSphere && this.computeBoundingSphere(), this;
        }
        applyQuaternion(t2) {
          return wn.makeRotationFromQuaternion(t2), this.applyMatrix4(wn), this;
        }
        rotateX(t2) {
          return wn.makeRotationX(t2), this.applyMatrix4(wn), this;
        }
        rotateY(t2) {
          return wn.makeRotationY(t2), this.applyMatrix4(wn), this;
        }
        rotateZ(t2) {
          return wn.makeRotationZ(t2), this.applyMatrix4(wn), this;
        }
        translate(t2, e2, s2) {
          return wn.makeTranslation(t2, e2, s2), this.applyMatrix4(wn), this;
        }
        scale(t2, e2, s2) {
          return wn.makeScale(t2, e2, s2), this.applyMatrix4(wn), this;
        }
        lookAt(t2) {
          return Mn.lookAt(t2), Mn.updateMatrix(), this.applyMatrix4(Mn.matrix), this;
        }
        center() {
          return this.computeBoundingBox(), this.boundingBox.getCenter(Sn).negate(), this.translate(Sn.x, Sn.y, Sn.z), this;
        }
        setFromPoints(t2) {
          const e2 = this.getAttribute("position");
          if (void 0 === e2) {
            const e3 = [];
            for (let s2 = 0, i2 = t2.length; s2 < i2; s2++) {
              const i3 = t2[s2];
              e3.push(i3.x, i3.y, i3.z || 0);
            }
            this.setAttribute("position", new bn(e3, 3));
          } else {
            const s2 = Math.min(t2.length, e2.count);
            for (let i2 = 0; i2 < s2; i2++) {
              const s3 = t2[i2];
              e2.setXYZ(i2, s3.x, s3.y, s3.z || 0);
            }
            t2.length > e2.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e2.needsUpdate = true;
          }
          return this;
        }
        computeBoundingBox() {
          null === this.boundingBox && (this.boundingBox = new Ri());
          const t2 = this.attributes.position, e2 = this.morphAttributes.position;
          if (t2 && t2.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), void this.boundingBox.set(new Ii(-1 / 0, -1 / 0, -1 / 0), new Ii(1 / 0, 1 / 0, 1 / 0));
          if (void 0 !== t2) {
            if (this.boundingBox.setFromBufferAttribute(t2), e2) for (let t3 = 0, s2 = e2.length; t3 < s2; t3++) {
              const s3 = e2[t3];
              _n.setFromBufferAttribute(s3), this.morphTargetsRelative ? (Tn.addVectors(this.boundingBox.min, _n.min), this.boundingBox.expandByPoint(Tn), Tn.addVectors(this.boundingBox.max, _n.max), this.boundingBox.expandByPoint(Tn)) : (this.boundingBox.expandByPoint(_n.min), this.boundingBox.expandByPoint(_n.max));
            }
          } else this.boundingBox.makeEmpty();
          (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
        }
        computeBoundingSphere() {
          null === this.boundingSphere && (this.boundingSphere = new Gi());
          const t2 = this.attributes.position, e2 = this.morphAttributes.position;
          if (t2 && t2.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), void this.boundingSphere.set(new Ii(), 1 / 0);
          if (t2) {
            const s2 = this.boundingSphere.center;
            if (_n.setFromBufferAttribute(t2), e2) for (let t3 = 0, s3 = e2.length; t3 < s3; t3++) {
              const s4 = e2[t3];
              An.setFromBufferAttribute(s4), this.morphTargetsRelative ? (Tn.addVectors(_n.min, An.min), _n.expandByPoint(Tn), Tn.addVectors(_n.max, An.max), _n.expandByPoint(Tn)) : (_n.expandByPoint(An.min), _n.expandByPoint(An.max));
            }
            _n.getCenter(s2);
            let i2 = 0;
            for (let e3 = 0, r2 = t2.count; e3 < r2; e3++) Tn.fromBufferAttribute(t2, e3), i2 = Math.max(i2, s2.distanceToSquared(Tn));
            if (e2) for (let r2 = 0, n2 = e2.length; r2 < n2; r2++) {
              const n3 = e2[r2], o2 = this.morphTargetsRelative;
              for (let e3 = 0, r3 = n3.count; e3 < r3; e3++) Tn.fromBufferAttribute(n3, e3), o2 && (Sn.fromBufferAttribute(t2, e3), Tn.add(Sn)), i2 = Math.max(i2, s2.distanceToSquared(Tn));
            }
            this.boundingSphere.radius = Math.sqrt(i2), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
          }
        }
        computeTangents() {
          const t2 = this.index, e2 = this.attributes;
          if (null === t2 || void 0 === e2.position || void 0 === e2.normal || void 0 === e2.uv) return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
          const s2 = e2.position, i2 = e2.normal, r2 = e2.uv;
          false === this.hasAttribute("tangent") && this.setAttribute("tangent", new cn(new Float32Array(4 * s2.count), 4));
          const n2 = this.getAttribute("tangent"), o2 = [], a2 = [];
          for (let t3 = 0; t3 < s2.count; t3++) o2[t3] = new Ii(), a2[t3] = new Ii();
          const h2 = new Ii(), l2 = new Ii(), c2 = new Ii(), u2 = new Zs(), d2 = new Zs(), p2 = new Zs(), m2 = new Ii(), y2 = new Ii();
          function f2(t3, e3, i3) {
            h2.fromBufferAttribute(s2, t3), l2.fromBufferAttribute(s2, e3), c2.fromBufferAttribute(s2, i3), u2.fromBufferAttribute(r2, t3), d2.fromBufferAttribute(r2, e3), p2.fromBufferAttribute(r2, i3), l2.sub(h2), c2.sub(h2), d2.sub(u2), p2.sub(u2);
            const n3 = 1 / (d2.x * p2.y - p2.x * d2.y);
            isFinite(n3) && (m2.copy(l2).multiplyScalar(p2.y).addScaledVector(c2, -d2.y).multiplyScalar(n3), y2.copy(c2).multiplyScalar(d2.x).addScaledVector(l2, -p2.x).multiplyScalar(n3), o2[t3].add(m2), o2[e3].add(m2), o2[i3].add(m2), a2[t3].add(y2), a2[e3].add(y2), a2[i3].add(y2));
          }
          let g2 = this.groups;
          0 === g2.length && (g2 = [{ start: 0, count: t2.count }]);
          for (let e3 = 0, s3 = g2.length; e3 < s3; ++e3) {
            const s4 = g2[e3], i3 = s4.start;
            for (let e4 = i3, r3 = i3 + s4.count; e4 < r3; e4 += 3) f2(t2.getX(e4 + 0), t2.getX(e4 + 1), t2.getX(e4 + 2));
          }
          const x2 = new Ii(), b2 = new Ii(), v2 = new Ii(), w2 = new Ii();
          function M2(t3) {
            v2.fromBufferAttribute(i2, t3), w2.copy(v2);
            const e3 = o2[t3];
            x2.copy(e3), x2.sub(v2.multiplyScalar(v2.dot(e3))).normalize(), b2.crossVectors(w2, e3);
            const s3 = b2.dot(a2[t3]) < 0 ? -1 : 1;
            n2.setXYZW(t3, x2.x, x2.y, x2.z, s3);
          }
          for (let e3 = 0, s3 = g2.length; e3 < s3; ++e3) {
            const s4 = g2[e3], i3 = s4.start;
            for (let e4 = i3, r3 = i3 + s4.count; e4 < r3; e4 += 3) M2(t2.getX(e4 + 0)), M2(t2.getX(e4 + 1)), M2(t2.getX(e4 + 2));
          }
        }
        computeVertexNormals() {
          const t2 = this.index, e2 = this.getAttribute("position");
          if (void 0 !== e2) {
            let s2 = this.getAttribute("normal");
            if (void 0 === s2) s2 = new cn(new Float32Array(3 * e2.count), 3), this.setAttribute("normal", s2);
            else for (let t3 = 0, e3 = s2.count; t3 < e3; t3++) s2.setXYZ(t3, 0, 0, 0);
            const i2 = new Ii(), r2 = new Ii(), n2 = new Ii(), o2 = new Ii(), a2 = new Ii(), h2 = new Ii(), l2 = new Ii(), c2 = new Ii();
            if (t2) for (let u2 = 0, d2 = t2.count; u2 < d2; u2 += 3) {
              const d3 = t2.getX(u2 + 0), p2 = t2.getX(u2 + 1), m2 = t2.getX(u2 + 2);
              i2.fromBufferAttribute(e2, d3), r2.fromBufferAttribute(e2, p2), n2.fromBufferAttribute(e2, m2), l2.subVectors(n2, r2), c2.subVectors(i2, r2), l2.cross(c2), o2.fromBufferAttribute(s2, d3), a2.fromBufferAttribute(s2, p2), h2.fromBufferAttribute(s2, m2), o2.add(l2), a2.add(l2), h2.add(l2), s2.setXYZ(d3, o2.x, o2.y, o2.z), s2.setXYZ(p2, a2.x, a2.y, a2.z), s2.setXYZ(m2, h2.x, h2.y, h2.z);
            }
            else for (let t3 = 0, o3 = e2.count; t3 < o3; t3 += 3) i2.fromBufferAttribute(e2, t3 + 0), r2.fromBufferAttribute(e2, t3 + 1), n2.fromBufferAttribute(e2, t3 + 2), l2.subVectors(n2, r2), c2.subVectors(i2, r2), l2.cross(c2), s2.setXYZ(t3 + 0, l2.x, l2.y, l2.z), s2.setXYZ(t3 + 1, l2.x, l2.y, l2.z), s2.setXYZ(t3 + 2, l2.x, l2.y, l2.z);
            this.normalizeNormals(), s2.needsUpdate = true;
          }
        }
        normalizeNormals() {
          const t2 = this.attributes.normal;
          for (let e2 = 0, s2 = t2.count; e2 < s2; e2++) Tn.fromBufferAttribute(t2, e2), Tn.normalize(), t2.setXYZ(e2, Tn.x, Tn.y, Tn.z);
        }
        toNonIndexed() {
          function t2(t3, e3) {
            const s3 = t3.array, i3 = t3.itemSize, r3 = t3.normalized, n3 = new s3.constructor(e3.length * i3);
            let o2 = 0, a2 = 0;
            for (let r4 = 0, h2 = e3.length; r4 < h2; r4++) {
              o2 = t3.isInterleavedBufferAttribute ? e3[r4] * t3.data.stride + t3.offset : e3[r4] * i3;
              for (let t4 = 0; t4 < i3; t4++) n3[a2++] = s3[o2++];
            }
            return new cn(n3, i3, r3);
          }
          if (null === this.index) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
          const e2 = new _zn(), s2 = this.index.array, i2 = this.attributes;
          for (const r3 in i2) {
            const n3 = t2(i2[r3], s2);
            e2.setAttribute(r3, n3);
          }
          const r2 = this.morphAttributes;
          for (const i3 in r2) {
            const n3 = [], o2 = r2[i3];
            for (let e3 = 0, i4 = o2.length; e3 < i4; e3++) {
              const i5 = t2(o2[e3], s2);
              n3.push(i5);
            }
            e2.morphAttributes[i3] = n3;
          }
          e2.morphTargetsRelative = this.morphTargetsRelative;
          const n2 = this.groups;
          for (let t3 = 0, s3 = n2.length; t3 < s3; t3++) {
            const s4 = n2[t3];
            e2.addGroup(s4.start, s4.count, s4.materialIndex);
          }
          return e2;
        }
        toJSON() {
          const t2 = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
          if (t2.uuid = this.uuid, t2.type = this.type, "" !== this.name && (t2.name = this.name), Object.keys(this.userData).length > 0 && (t2.userData = this.userData), void 0 !== this.parameters) {
            const e3 = this.parameters;
            for (const s3 in e3) void 0 !== e3[s3] && (t2[s3] = e3[s3]);
            return t2;
          }
          t2.data = { attributes: {} };
          const e2 = this.index;
          null !== e2 && (t2.data.index = { type: e2.array.constructor.name, array: Array.prototype.slice.call(e2.array) });
          const s2 = this.attributes;
          for (const e3 in s2) {
            const i3 = s2[e3];
            t2.data.attributes[e3] = i3.toJSON(t2.data);
          }
          const i2 = {};
          let r2 = false;
          for (const e3 in this.morphAttributes) {
            const s3 = this.morphAttributes[e3], n3 = [];
            for (let e4 = 0, i3 = s3.length; e4 < i3; e4++) {
              const i4 = s3[e4];
              n3.push(i4.toJSON(t2.data));
            }
            n3.length > 0 && (i2[e3] = n3, r2 = true);
          }
          r2 && (t2.data.morphAttributes = i2, t2.data.morphTargetsRelative = this.morphTargetsRelative);
          const n2 = this.groups;
          n2.length > 0 && (t2.data.groups = JSON.parse(JSON.stringify(n2)));
          const o2 = this.boundingSphere;
          return null !== o2 && (t2.data.boundingSphere = { center: o2.center.toArray(), radius: o2.radius }), t2;
        }
        clone() {
          return new this.constructor().copy(this);
        }
        copy(t2) {
          this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
          const e2 = {};
          this.name = t2.name;
          const s2 = t2.index;
          null !== s2 && this.setIndex(s2.clone(e2));
          const i2 = t2.attributes;
          for (const t3 in i2) {
            const s3 = i2[t3];
            this.setAttribute(t3, s3.clone(e2));
          }
          const r2 = t2.morphAttributes;
          for (const t3 in r2) {
            const s3 = [], i3 = r2[t3];
            for (let t4 = 0, r3 = i3.length; t4 < r3; t4++) s3.push(i3[t4].clone(e2));
            this.morphAttributes[t3] = s3;
          }
          this.morphTargetsRelative = t2.morphTargetsRelative;
          const n2 = t2.groups;
          for (let t3 = 0, e3 = n2.length; t3 < e3; t3++) {
            const e4 = n2[t3];
            this.addGroup(e4.start, e4.count, e4.materialIndex);
          }
          const o2 = t2.boundingBox;
          null !== o2 && (this.boundingBox = o2.clone());
          const a2 = t2.boundingSphere;
          return null !== a2 && (this.boundingSphere = a2.clone()), this.drawRange.start = t2.drawRange.start, this.drawRange.count = t2.drawRange.count, this.userData = t2.userData, this;
        }
        dispose() {
          this.dispatchEvent({ type: "dispose" });
        }
      };
      Cn = new nr();
      In = new rr();
      Bn = new Gi();
      kn = new Ii();
      Rn = new Ii();
      En = new Ii();
      Pn = new Ii();
      On = new Ii();
      Fn = new Ii();
      Nn = new Ii();
      Ln = new Ii();
      Vn = class extends Rr {
        constructor(t2 = new zn(), e2 = new en()) {
          super(), this.isMesh = true, this.type = "Mesh", this.geometry = t2, this.material = e2, this.updateMorphTargets();
        }
        copy(t2, e2) {
          return super.copy(t2, e2), void 0 !== t2.morphTargetInfluences && (this.morphTargetInfluences = t2.morphTargetInfluences.slice()), void 0 !== t2.morphTargetDictionary && (this.morphTargetDictionary = Object.assign({}, t2.morphTargetDictionary)), this.material = Array.isArray(t2.material) ? t2.material.slice() : t2.material, this.geometry = t2.geometry, this;
        }
        updateMorphTargets() {
          const t2 = this.geometry.morphAttributes, e2 = Object.keys(t2);
          if (e2.length > 0) {
            const s2 = t2[e2[0]];
            if (void 0 !== s2) {
              this.morphTargetInfluences = [], this.morphTargetDictionary = {};
              for (let t3 = 0, e3 = s2.length; t3 < e3; t3++) {
                const e4 = s2[t3].name || String(t3);
                this.morphTargetInfluences.push(0), this.morphTargetDictionary[e4] = t3;
              }
            }
          }
        }
        getVertexPosition(t2, e2) {
          const s2 = this.geometry, i2 = s2.attributes.position, r2 = s2.morphAttributes.position, n2 = s2.morphTargetsRelative;
          e2.fromBufferAttribute(i2, t2);
          const o2 = this.morphTargetInfluences;
          if (r2 && o2) {
            Fn.set(0, 0, 0);
            for (let s3 = 0, i3 = r2.length; s3 < i3; s3++) {
              const i4 = o2[s3], a2 = r2[s3];
              0 !== i4 && (On.fromBufferAttribute(a2, t2), n2 ? Fn.addScaledVector(On, i4) : Fn.addScaledVector(On.sub(e2), i4));
            }
            e2.add(Fn);
          }
          return e2;
        }
        raycast(t2, e2) {
          const s2 = this.geometry, i2 = this.material, r2 = this.matrixWorld;
          if (void 0 !== i2) {
            if (null === s2.boundingSphere && s2.computeBoundingSphere(), Bn.copy(s2.boundingSphere), Bn.applyMatrix4(r2), In.copy(t2.ray).recast(t2.near), false === Bn.containsPoint(In.origin)) {
              if (null === In.intersectSphere(Bn, kn)) return;
              if (In.origin.distanceToSquared(kn) > (t2.far - t2.near) ** 2) return;
            }
            Cn.copy(r2).invert(), In.copy(t2.ray).applyMatrix4(Cn), null !== s2.boundingBox && false === In.intersectsBox(s2.boundingBox) || this._computeIntersections(t2, e2, In);
          }
        }
        _computeIntersections(t2, e2, s2) {
          let i2;
          const r2 = this.geometry, n2 = this.material, o2 = r2.index, a2 = r2.attributes.position, h2 = r2.attributes.uv, l2 = r2.attributes.uv1, c2 = r2.attributes.normal, u2 = r2.groups, d2 = r2.drawRange;
          if (null !== o2) if (Array.isArray(n2)) for (let r3 = 0, a3 = u2.length; r3 < a3; r3++) {
            const a4 = u2[r3], p2 = n2[a4.materialIndex];
            for (let r4 = Math.max(a4.start, d2.start), n3 = Math.min(o2.count, Math.min(a4.start + a4.count, d2.start + d2.count)); r4 < n3; r4 += 3) {
              i2 = Wn(this, p2, t2, s2, h2, l2, c2, o2.getX(r4), o2.getX(r4 + 1), o2.getX(r4 + 2)), i2 && (i2.faceIndex = Math.floor(r4 / 3), i2.face.materialIndex = a4.materialIndex, e2.push(i2));
            }
          }
          else {
            for (let r3 = Math.max(0, d2.start), a3 = Math.min(o2.count, d2.start + d2.count); r3 < a3; r3 += 3) {
              i2 = Wn(this, n2, t2, s2, h2, l2, c2, o2.getX(r3), o2.getX(r3 + 1), o2.getX(r3 + 2)), i2 && (i2.faceIndex = Math.floor(r3 / 3), e2.push(i2));
            }
          }
          else if (void 0 !== a2) if (Array.isArray(n2)) for (let r3 = 0, o3 = u2.length; r3 < o3; r3++) {
            const o4 = u2[r3], p2 = n2[o4.materialIndex];
            for (let r4 = Math.max(o4.start, d2.start), n3 = Math.min(a2.count, Math.min(o4.start + o4.count, d2.start + d2.count)); r4 < n3; r4 += 3) {
              i2 = Wn(this, p2, t2, s2, h2, l2, c2, r4, r4 + 1, r4 + 2), i2 && (i2.faceIndex = Math.floor(r4 / 3), i2.face.materialIndex = o4.materialIndex, e2.push(i2));
            }
          }
          else {
            for (let r3 = Math.max(0, d2.start), o3 = Math.min(a2.count, d2.start + d2.count); r3 < o3; r3 += 3) {
              i2 = Wn(this, n2, t2, s2, h2, l2, c2, r3, r3 + 1, r3 + 2), i2 && (i2.faceIndex = Math.floor(r3 / 3), e2.push(i2));
            }
          }
        }
      };
      jn = class _jn extends zn {
        constructor(t2 = 1, e2 = 1, s2 = 1, i2 = 1, r2 = 1, n2 = 1) {
          super(), this.type = "BoxGeometry", this.parameters = { width: t2, height: e2, depth: s2, widthSegments: i2, heightSegments: r2, depthSegments: n2 };
          const o2 = this;
          i2 = Math.floor(i2), r2 = Math.floor(r2), n2 = Math.floor(n2);
          const a2 = [], h2 = [], l2 = [], c2 = [];
          let u2 = 0, d2 = 0;
          function p2(t3, e3, s3, i3, r3, n3, p3, m2, y2, f2, g2) {
            const x2 = n3 / y2, b2 = p3 / f2, v2 = n3 / 2, w2 = p3 / 2, M2 = m2 / 2, S2 = y2 + 1, _2 = f2 + 1;
            let A2 = 0, T2 = 0;
            const z2 = new Ii();
            for (let n4 = 0; n4 < _2; n4++) {
              const o3 = n4 * b2 - w2;
              for (let a3 = 0; a3 < S2; a3++) {
                const u3 = a3 * x2 - v2;
                z2[t3] = u3 * i3, z2[e3] = o3 * r3, z2[s3] = M2, h2.push(z2.x, z2.y, z2.z), z2[t3] = 0, z2[e3] = 0, z2[s3] = m2 > 0 ? 1 : -1, l2.push(z2.x, z2.y, z2.z), c2.push(a3 / y2), c2.push(1 - n4 / f2), A2 += 1;
              }
            }
            for (let t4 = 0; t4 < f2; t4++) for (let e4 = 0; e4 < y2; e4++) {
              const s4 = u2 + e4 + S2 * t4, i4 = u2 + e4 + S2 * (t4 + 1), r4 = u2 + (e4 + 1) + S2 * (t4 + 1), n4 = u2 + (e4 + 1) + S2 * t4;
              a2.push(s4, i4, n4), a2.push(i4, r4, n4), T2 += 6;
            }
            o2.addGroup(d2, T2, g2), d2 += T2, u2 += A2;
          }
          p2("z", "y", "x", -1, -1, s2, e2, t2, n2, r2, 0), p2("z", "y", "x", 1, -1, s2, e2, -t2, n2, r2, 1), p2("x", "z", "y", 1, 1, t2, s2, e2, i2, n2, 2), p2("x", "z", "y", 1, -1, t2, s2, -e2, i2, n2, 3), p2("x", "y", "z", 1, -1, t2, e2, s2, i2, r2, 4), p2("x", "y", "z", -1, -1, t2, e2, -s2, i2, r2, 5), this.setIndex(a2), this.setAttribute("position", new bn(h2, 3)), this.setAttribute("normal", new bn(l2, 3)), this.setAttribute("uv", new bn(c2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _jn(t2.width, t2.height, t2.depth, t2.widthSegments, t2.heightSegments, t2.depthSegments);
        }
      };
      qn = { clone: Un, merge: Dn };
      Jn = class extends tn {
        constructor(t2) {
          super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", this.fragmentShader = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, void 0 !== t2 && this.setValues(t2);
        }
        copy(t2) {
          return super.copy(t2), this.fragmentShader = t2.fragmentShader, this.vertexShader = t2.vertexShader, this.uniforms = Un(t2.uniforms), this.uniformsGroups = (function(t3) {
            const e2 = [];
            for (let s2 = 0; s2 < t3.length; s2++) e2.push(t3[s2].clone());
            return e2;
          })(t2.uniformsGroups), this.defines = Object.assign({}, t2.defines), this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this.fog = t2.fog, this.lights = t2.lights, this.clipping = t2.clipping, this.extensions = Object.assign({}, t2.extensions), this.glslVersion = t2.glslVersion, this;
        }
        toJSON(t2) {
          const e2 = super.toJSON(t2);
          e2.glslVersion = this.glslVersion, e2.uniforms = {};
          for (const s3 in this.uniforms) {
            const i2 = this.uniforms[s3].value;
            i2 && i2.isTexture ? e2.uniforms[s3] = { type: "t", value: i2.toJSON(t2).uuid } : i2 && i2.isColor ? e2.uniforms[s3] = { type: "c", value: i2.getHex() } : i2 && i2.isVector2 ? e2.uniforms[s3] = { type: "v2", value: i2.toArray() } : i2 && i2.isVector3 ? e2.uniforms[s3] = { type: "v3", value: i2.toArray() } : i2 && i2.isVector4 ? e2.uniforms[s3] = { type: "v4", value: i2.toArray() } : i2 && i2.isMatrix3 ? e2.uniforms[s3] = { type: "m3", value: i2.toArray() } : i2 && i2.isMatrix4 ? e2.uniforms[s3] = { type: "m4", value: i2.toArray() } : e2.uniforms[s3] = { value: i2 };
          }
          Object.keys(this.defines).length > 0 && (e2.defines = this.defines), e2.vertexShader = this.vertexShader, e2.fragmentShader = this.fragmentShader, e2.lights = this.lights, e2.clipping = this.clipping;
          const s2 = {};
          for (const t3 in this.extensions) true === this.extensions[t3] && (s2[t3] = true);
          return Object.keys(s2).length > 0 && (e2.extensions = s2), e2;
        }
      };
      Xn = class extends Rr {
        constructor() {
          super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new nr(), this.projectionMatrix = new nr(), this.projectionMatrixInverse = new nr(), this.coordinateSystem = Os;
        }
        copy(t2, e2) {
          return super.copy(t2, e2), this.matrixWorldInverse.copy(t2.matrixWorldInverse), this.projectionMatrix.copy(t2.projectionMatrix), this.projectionMatrixInverse.copy(t2.projectionMatrixInverse), this.coordinateSystem = t2.coordinateSystem, this;
        }
        getWorldDirection(t2) {
          return super.getWorldDirection(t2).negate();
        }
        updateMatrixWorld(t2) {
          super.updateMatrixWorld(t2), this.matrixWorldInverse.copy(this.matrixWorld).invert();
        }
        updateWorldMatrix(t2, e2) {
          super.updateWorldMatrix(t2, e2), this.matrixWorldInverse.copy(this.matrixWorld).invert();
        }
        clone() {
          return new this.constructor().copy(this);
        }
      };
      Yn = new Ii();
      Zn = new Zs();
      Gn = new Zs();
      $n = class extends Xn {
        constructor(t2 = 50, e2 = 1, s2 = 0.1, i2 = 2e3) {
          super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t2, this.zoom = 1, this.near = s2, this.far = i2, this.focus = 10, this.aspect = e2, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
        }
        copy(t2, e2) {
          return super.copy(t2, e2), this.fov = t2.fov, this.zoom = t2.zoom, this.near = t2.near, this.far = t2.far, this.focus = t2.focus, this.aspect = t2.aspect, this.view = null === t2.view ? null : Object.assign({}, t2.view), this.filmGauge = t2.filmGauge, this.filmOffset = t2.filmOffset, this;
        }
        setFocalLength(t2) {
          const e2 = 0.5 * this.getFilmHeight() / t2;
          this.fov = 2 * js * Math.atan(e2), this.updateProjectionMatrix();
        }
        getFocalLength() {
          const t2 = Math.tan(0.5 * Ws * this.fov);
          return 0.5 * this.getFilmHeight() / t2;
        }
        getEffectiveFOV() {
          return 2 * js * Math.atan(Math.tan(0.5 * Ws * this.fov) / this.zoom);
        }
        getFilmWidth() {
          return this.filmGauge * Math.min(this.aspect, 1);
        }
        getFilmHeight() {
          return this.filmGauge / Math.max(this.aspect, 1);
        }
        getViewBounds(t2, e2, s2) {
          Yn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e2.set(Yn.x, Yn.y).multiplyScalar(-t2 / Yn.z), Yn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), s2.set(Yn.x, Yn.y).multiplyScalar(-t2 / Yn.z);
        }
        getViewSize(t2, e2) {
          return this.getViewBounds(t2, Zn, Gn), e2.subVectors(Gn, Zn);
        }
        setViewOffset(t2, e2, s2, i2, r2, n2) {
          this.aspect = t2 / e2, null === this.view && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t2, this.view.fullHeight = e2, this.view.offsetX = s2, this.view.offsetY = i2, this.view.width = r2, this.view.height = n2, this.updateProjectionMatrix();
        }
        clearViewOffset() {
          null !== this.view && (this.view.enabled = false), this.updateProjectionMatrix();
        }
        updateProjectionMatrix() {
          const t2 = this.near;
          let e2 = t2 * Math.tan(0.5 * Ws * this.fov) / this.zoom, s2 = 2 * e2, i2 = this.aspect * s2, r2 = -0.5 * i2;
          const n2 = this.view;
          if (null !== this.view && this.view.enabled) {
            const t3 = n2.fullWidth, o3 = n2.fullHeight;
            r2 += n2.offsetX * i2 / t3, e2 -= n2.offsetY * s2 / o3, i2 *= n2.width / t3, s2 *= n2.height / o3;
          }
          const o2 = this.filmOffset;
          0 !== o2 && (r2 += t2 * o2 / this.getFilmWidth()), this.projectionMatrix.makePerspective(r2, r2 + i2, e2, e2 - s2, t2, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
        }
        toJSON(t2) {
          const e2 = super.toJSON(t2);
          return e2.object.fov = this.fov, e2.object.zoom = this.zoom, e2.object.near = this.near, e2.object.far = this.far, e2.object.focus = this.focus, e2.object.aspect = this.aspect, null !== this.view && (e2.object.view = Object.assign({}, this.view)), e2.object.filmGauge = this.filmGauge, e2.object.filmOffset = this.filmOffset, e2;
        }
      };
      Qn = -90;
      Kn = class extends Rr {
        constructor(t2, e2, s2) {
          super(), this.type = "CubeCamera", this.renderTarget = s2, this.coordinateSystem = null, this.activeMipmapLevel = 0;
          const i2 = new $n(Qn, 1, t2, e2);
          i2.layers = this.layers, this.add(i2);
          const r2 = new $n(Qn, 1, t2, e2);
          r2.layers = this.layers, this.add(r2);
          const n2 = new $n(Qn, 1, t2, e2);
          n2.layers = this.layers, this.add(n2);
          const o2 = new $n(Qn, 1, t2, e2);
          o2.layers = this.layers, this.add(o2);
          const a2 = new $n(Qn, 1, t2, e2);
          a2.layers = this.layers, this.add(a2);
          const h2 = new $n(Qn, 1, t2, e2);
          h2.layers = this.layers, this.add(h2);
        }
        updateCoordinateSystem() {
          const t2 = this.coordinateSystem, e2 = this.children.concat(), [s2, i2, r2, n2, o2, a2] = e2;
          for (const t3 of e2) this.remove(t3);
          if (t2 === Os) s2.up.set(0, 1, 0), s2.lookAt(1, 0, 0), i2.up.set(0, 1, 0), i2.lookAt(-1, 0, 0), r2.up.set(0, 0, -1), r2.lookAt(0, 1, 0), n2.up.set(0, 0, 1), n2.lookAt(0, -1, 0), o2.up.set(0, 1, 0), o2.lookAt(0, 0, 1), a2.up.set(0, 1, 0), a2.lookAt(0, 0, -1);
          else {
            if (t2 !== Fs) throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t2);
            s2.up.set(0, -1, 0), s2.lookAt(-1, 0, 0), i2.up.set(0, -1, 0), i2.lookAt(1, 0, 0), r2.up.set(0, 0, 1), r2.lookAt(0, 1, 0), n2.up.set(0, 0, -1), n2.lookAt(0, -1, 0), o2.up.set(0, -1, 0), o2.lookAt(0, 0, 1), a2.up.set(0, -1, 0), a2.lookAt(0, 0, -1);
          }
          for (const t3 of e2) this.add(t3), t3.updateMatrixWorld();
        }
        update(t2, e2) {
          null === this.parent && this.updateMatrixWorld();
          const { renderTarget: s2, activeMipmapLevel: i2 } = this;
          this.coordinateSystem !== t2.coordinateSystem && (this.coordinateSystem = t2.coordinateSystem, this.updateCoordinateSystem());
          const [r2, n2, o2, a2, h2, l2] = this.children, c2 = t2.getRenderTarget(), u2 = t2.getActiveCubeFace(), d2 = t2.getActiveMipmapLevel(), p2 = t2.xr.enabled;
          t2.xr.enabled = false;
          const m2 = s2.texture.generateMipmaps;
          s2.texture.generateMipmaps = false, t2.setRenderTarget(s2, 0, i2), t2.render(e2, r2), t2.setRenderTarget(s2, 1, i2), t2.render(e2, n2), t2.setRenderTarget(s2, 2, i2), t2.render(e2, o2), t2.setRenderTarget(s2, 3, i2), t2.render(e2, a2), t2.setRenderTarget(s2, 4, i2), t2.render(e2, h2), s2.texture.generateMipmaps = m2, t2.setRenderTarget(s2, 5, i2), t2.render(e2, l2), t2.setRenderTarget(c2, u2, d2), t2.xr.enabled = p2, s2.texture.needsPMREMUpdate = true;
        }
      };
      to = class extends vi {
        constructor(t2, e2, s2, i2, r2, n2, o2, a2, h2, l2) {
          super(t2 = void 0 !== t2 ? t2 : [], e2 = void 0 !== e2 ? e2 : ht, s2, i2, r2, n2, o2, a2, h2, l2), this.isCubeTexture = true, this.flipY = false;
        }
        get images() {
          return this.image;
        }
        set images(t2) {
          this.image = t2;
        }
      };
      eo = class extends Si {
        constructor(t2 = 1, e2 = {}) {
          super(t2, t2, e2), this.isWebGLCubeRenderTarget = true;
          const s2 = { width: t2, height: t2, depth: 1 }, i2 = [s2, s2, s2, s2, s2, s2];
          this.texture = new to(i2, e2.mapping, e2.wrapS, e2.wrapT, e2.magFilter, e2.minFilter, e2.format, e2.type, e2.anisotropy, e2.colorSpace), this.texture.isRenderTargetTexture = true, this.texture.generateMipmaps = void 0 !== e2.generateMipmaps && e2.generateMipmaps, this.texture.minFilter = void 0 !== e2.minFilter ? e2.minFilter : wt;
        }
        fromEquirectangularTexture(t2, e2) {
          this.texture.type = e2.type, this.texture.colorSpace = e2.colorSpace, this.texture.generateMipmaps = e2.generateMipmaps, this.texture.minFilter = e2.minFilter, this.texture.magFilter = e2.magFilter;
          const s2 = { uniforms: { tEquirect: { value: null } }, vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			", fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			" }, i2 = new jn(5, 5, 5), r2 = new Jn({ name: "CubemapFromEquirect", uniforms: Un(s2.uniforms), vertexShader: s2.vertexShader, fragmentShader: s2.fragmentShader, side: 1, blending: 0 });
          r2.uniforms.tEquirect.value = e2;
          const n2 = new Vn(i2, r2), o2 = e2.minFilter;
          e2.minFilter === _t && (e2.minFilter = wt);
          return new Kn(1, 10, this).update(t2, n2), e2.minFilter = o2, n2.geometry.dispose(), n2.material.dispose(), this;
        }
        clear(t2, e2, s2, i2) {
          const r2 = t2.getRenderTarget();
          for (let r3 = 0; r3 < 6; r3++) t2.setRenderTarget(this, r3), t2.clear(e2, s2, i2);
          t2.setRenderTarget(r2);
        }
      };
      ro = class extends Rr {
        constructor() {
          super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new yr(), this.environmentIntensity = 1, this.environmentRotation = new yr(), this.overrideMaterial = null, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
        }
        copy(t2, e2) {
          return super.copy(t2, e2), null !== t2.background && (this.background = t2.background.clone()), null !== t2.environment && (this.environment = t2.environment.clone()), null !== t2.fog && (this.fog = t2.fog.clone()), this.backgroundBlurriness = t2.backgroundBlurriness, this.backgroundIntensity = t2.backgroundIntensity, this.backgroundRotation.copy(t2.backgroundRotation), this.environmentIntensity = t2.environmentIntensity, this.environmentRotation.copy(t2.environmentRotation), null !== t2.overrideMaterial && (this.overrideMaterial = t2.overrideMaterial.clone()), this.matrixAutoUpdate = t2.matrixAutoUpdate, this;
        }
        toJSON(t2) {
          const e2 = super.toJSON(t2);
          return null !== this.fog && (e2.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e2.object.backgroundBlurriness = this.backgroundBlurriness), 1 !== this.backgroundIntensity && (e2.object.backgroundIntensity = this.backgroundIntensity), e2.object.backgroundRotation = this.backgroundRotation.toArray(), 1 !== this.environmentIntensity && (e2.object.environmentIntensity = this.environmentIntensity), e2.object.environmentRotation = this.environmentRotation.toArray(), e2;
        }
      };
      no = class {
        constructor(t2, e2) {
          this.isInterleavedBuffer = true, this.array = t2, this.stride = e2, this.count = void 0 !== t2 ? t2.length / e2 : 0, this.usage = _s, this.updateRanges = [], this.version = 0, this.uuid = Us();
        }
        onUploadCallback() {
        }
        set needsUpdate(t2) {
          true === t2 && this.version++;
        }
        setUsage(t2) {
          return this.usage = t2, this;
        }
        addUpdateRange(t2, e2) {
          this.updateRanges.push({ start: t2, count: e2 });
        }
        clearUpdateRanges() {
          this.updateRanges.length = 0;
        }
        copy(t2) {
          return this.array = new t2.array.constructor(t2.array), this.count = t2.count, this.stride = t2.stride, this.usage = t2.usage, this;
        }
        copyAt(t2, e2, s2) {
          t2 *= this.stride, s2 *= e2.stride;
          for (let i2 = 0, r2 = this.stride; i2 < r2; i2++) this.array[t2 + i2] = e2.array[s2 + i2];
          return this;
        }
        set(t2, e2 = 0) {
          return this.array.set(t2, e2), this;
        }
        clone(t2) {
          void 0 === t2.arrayBuffers && (t2.arrayBuffers = {}), void 0 === this.array.buffer._uuid && (this.array.buffer._uuid = Us()), void 0 === t2.arrayBuffers[this.array.buffer._uuid] && (t2.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
          const e2 = new this.array.constructor(t2.arrayBuffers[this.array.buffer._uuid]), s2 = new this.constructor(e2, this.stride);
          return s2.setUsage(this.usage), s2;
        }
        onUpload(t2) {
          return this.onUploadCallback = t2, this;
        }
        toJSON(t2) {
          return void 0 === t2.arrayBuffers && (t2.arrayBuffers = {}), void 0 === this.array.buffer._uuid && (this.array.buffer._uuid = Us()), void 0 === t2.arrayBuffers[this.array.buffer._uuid] && (t2.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
        }
      };
      oo = new Ii();
      ao = class _ao {
        constructor(t2, e2, s2, i2 = false) {
          this.isInterleavedBufferAttribute = true, this.name = "", this.data = t2, this.itemSize = e2, this.offset = s2, this.normalized = i2;
        }
        get count() {
          return this.data.count;
        }
        get array() {
          return this.data.array;
        }
        set needsUpdate(t2) {
          this.data.needsUpdate = t2;
        }
        applyMatrix4(t2) {
          for (let e2 = 0, s2 = this.data.count; e2 < s2; e2++) oo.fromBufferAttribute(this, e2), oo.applyMatrix4(t2), this.setXYZ(e2, oo.x, oo.y, oo.z);
          return this;
        }
        applyNormalMatrix(t2) {
          for (let e2 = 0, s2 = this.count; e2 < s2; e2++) oo.fromBufferAttribute(this, e2), oo.applyNormalMatrix(t2), this.setXYZ(e2, oo.x, oo.y, oo.z);
          return this;
        }
        transformDirection(t2) {
          for (let e2 = 0, s2 = this.count; e2 < s2; e2++) oo.fromBufferAttribute(this, e2), oo.transformDirection(t2), this.setXYZ(e2, oo.x, oo.y, oo.z);
          return this;
        }
        getComponent(t2, e2) {
          let s2 = this.array[t2 * this.data.stride + this.offset + e2];
          return this.normalized && (s2 = Js(s2, this.array)), s2;
        }
        setComponent(t2, e2, s2) {
          return this.normalized && (s2 = Xs(s2, this.array)), this.data.array[t2 * this.data.stride + this.offset + e2] = s2, this;
        }
        setX(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.data.array[t2 * this.data.stride + this.offset] = e2, this;
        }
        setY(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.data.array[t2 * this.data.stride + this.offset + 1] = e2, this;
        }
        setZ(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.data.array[t2 * this.data.stride + this.offset + 2] = e2, this;
        }
        setW(t2, e2) {
          return this.normalized && (e2 = Xs(e2, this.array)), this.data.array[t2 * this.data.stride + this.offset + 3] = e2, this;
        }
        getX(t2) {
          let e2 = this.data.array[t2 * this.data.stride + this.offset];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        getY(t2) {
          let e2 = this.data.array[t2 * this.data.stride + this.offset + 1];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        getZ(t2) {
          let e2 = this.data.array[t2 * this.data.stride + this.offset + 2];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        getW(t2) {
          let e2 = this.data.array[t2 * this.data.stride + this.offset + 3];
          return this.normalized && (e2 = Js(e2, this.array)), e2;
        }
        setXY(t2, e2, s2) {
          return t2 = t2 * this.data.stride + this.offset, this.normalized && (e2 = Xs(e2, this.array), s2 = Xs(s2, this.array)), this.data.array[t2 + 0] = e2, this.data.array[t2 + 1] = s2, this;
        }
        setXYZ(t2, e2, s2, i2) {
          return t2 = t2 * this.data.stride + this.offset, this.normalized && (e2 = Xs(e2, this.array), s2 = Xs(s2, this.array), i2 = Xs(i2, this.array)), this.data.array[t2 + 0] = e2, this.data.array[t2 + 1] = s2, this.data.array[t2 + 2] = i2, this;
        }
        setXYZW(t2, e2, s2, i2, r2) {
          return t2 = t2 * this.data.stride + this.offset, this.normalized && (e2 = Xs(e2, this.array), s2 = Xs(s2, this.array), i2 = Xs(i2, this.array), r2 = Xs(r2, this.array)), this.data.array[t2 + 0] = e2, this.data.array[t2 + 1] = s2, this.data.array[t2 + 2] = i2, this.data.array[t2 + 3] = r2, this;
        }
        clone(t2) {
          if (void 0 === t2) {
            console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
            const t3 = [];
            for (let e2 = 0; e2 < this.count; e2++) {
              const s2 = e2 * this.data.stride + this.offset;
              for (let e3 = 0; e3 < this.itemSize; e3++) t3.push(this.data.array[s2 + e3]);
            }
            return new cn(new this.array.constructor(t3), this.itemSize, this.normalized);
          }
          return void 0 === t2.interleavedBuffers && (t2.interleavedBuffers = {}), void 0 === t2.interleavedBuffers[this.data.uuid] && (t2.interleavedBuffers[this.data.uuid] = this.data.clone(t2)), new _ao(t2.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
        }
        toJSON(t2) {
          if (void 0 === t2) {
            console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
            const t3 = [];
            for (let e2 = 0; e2 < this.count; e2++) {
              const s2 = e2 * this.data.stride + this.offset;
              for (let e3 = 0; e3 < this.itemSize; e3++) t3.push(this.data.array[s2 + e3]);
            }
            return { itemSize: this.itemSize, type: this.array.constructor.name, array: t3, normalized: this.normalized };
          }
          return void 0 === t2.interleavedBuffers && (t2.interleavedBuffers = {}), void 0 === t2.interleavedBuffers[this.data.uuid] && (t2.interleavedBuffers[this.data.uuid] = this.data.toJSON(t2)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
        }
      };
      ho = class extends tn {
        constructor(t2) {
          super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new $r(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(t2);
        }
        copy(t2) {
          return super.copy(t2), this.color.copy(t2.color), this.map = t2.map, this.alphaMap = t2.alphaMap, this.rotation = t2.rotation, this.sizeAttenuation = t2.sizeAttenuation, this.fog = t2.fog, this;
        }
      };
      co = new Ii();
      uo = new Ii();
      po = new Ii();
      mo = new Zs();
      yo = new Zs();
      fo = new nr();
      go = new Ii();
      xo = new Ii();
      bo = new Ii();
      vo = new Zs();
      wo = new Zs();
      Mo = new Zs();
      So = class extends Rr {
        constructor(t2 = new ho()) {
          if (super(), this.isSprite = true, this.type = "Sprite", void 0 === lo) {
            lo = new zn();
            const t3 = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), e2 = new no(t3, 5);
            lo.setIndex([0, 1, 2, 0, 2, 3]), lo.setAttribute("position", new ao(e2, 3, 0, false)), lo.setAttribute("uv", new ao(e2, 2, 3, false));
          }
          this.geometry = lo, this.material = t2, this.center = new Zs(0.5, 0.5);
        }
        raycast(t2, e2) {
          null === t2.camera && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), uo.setFromMatrixScale(this.matrixWorld), fo.copy(t2.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t2.camera.matrixWorldInverse, this.matrixWorld), po.setFromMatrixPosition(this.modelViewMatrix), t2.camera.isPerspectiveCamera && false === this.material.sizeAttenuation && uo.multiplyScalar(-po.z);
          const s2 = this.material.rotation;
          let i2, r2;
          0 !== s2 && (r2 = Math.cos(s2), i2 = Math.sin(s2));
          const n2 = this.center;
          _o(go.set(-0.5, -0.5, 0), po, n2, uo, i2, r2), _o(xo.set(0.5, -0.5, 0), po, n2, uo, i2, r2), _o(bo.set(0.5, 0.5, 0), po, n2, uo, i2, r2), vo.set(0, 0), wo.set(1, 0), Mo.set(1, 1);
          let o2 = t2.ray.intersectTriangle(go, xo, bo, false, co);
          if (null === o2 && (_o(xo.set(-0.5, 0.5, 0), po, n2, uo, i2, r2), wo.set(0, 1), o2 = t2.ray.intersectTriangle(go, bo, xo, false, co), null === o2)) return;
          const a2 = t2.ray.origin.distanceTo(co);
          a2 < t2.near || a2 > t2.far || e2.push({ distance: a2, point: co.clone(), uv: Jr.getInterpolation(co, go, xo, bo, vo, wo, Mo, new Zs()), face: null, object: this });
        }
        copy(t2, e2) {
          return super.copy(t2, e2), void 0 !== t2.center && this.center.copy(t2.center), this.material = t2.material, this;
        }
      };
      Ao = new Ii();
      To = new Ii();
      Co = new Ii();
      Io = new wi();
      Bo = new wi();
      ko = new Ii();
      Ro = new nr();
      Eo = new Ii();
      Po = new Gi();
      Oo = new nr();
      Fo = new rr();
      Wo = new nr();
      jo = new nr();
      Ho = new nr();
      qo = new nr();
      Xo = new Ri();
      Yo = new nr();
      Zo = new Vn();
      Go = new Gi();
      Qo = new Ii();
      Ko = new Ii();
      ta = new Gs();
      ea = class {
        constructor(t2 = new Ii(1, 0, 0), e2 = 0) {
          this.isPlane = true, this.normal = t2, this.constant = e2;
        }
        set(t2, e2) {
          return this.normal.copy(t2), this.constant = e2, this;
        }
        setComponents(t2, e2, s2, i2) {
          return this.normal.set(t2, e2, s2), this.constant = i2, this;
        }
        setFromNormalAndCoplanarPoint(t2, e2) {
          return this.normal.copy(t2), this.constant = -e2.dot(this.normal), this;
        }
        setFromCoplanarPoints(t2, e2, s2) {
          const i2 = Qo.subVectors(s2, e2).cross(Ko.subVectors(t2, e2)).normalize();
          return this.setFromNormalAndCoplanarPoint(i2, t2), this;
        }
        copy(t2) {
          return this.normal.copy(t2.normal), this.constant = t2.constant, this;
        }
        normalize() {
          const t2 = 1 / this.normal.length();
          return this.normal.multiplyScalar(t2), this.constant *= t2, this;
        }
        negate() {
          return this.constant *= -1, this.normal.negate(), this;
        }
        distanceToPoint(t2) {
          return this.normal.dot(t2) + this.constant;
        }
        distanceToSphere(t2) {
          return this.distanceToPoint(t2.center) - t2.radius;
        }
        projectPoint(t2, e2) {
          return e2.copy(t2).addScaledVector(this.normal, -this.distanceToPoint(t2));
        }
        intersectLine(t2, e2) {
          const s2 = t2.delta(Qo), i2 = this.normal.dot(s2);
          if (0 === i2) return 0 === this.distanceToPoint(t2.start) ? e2.copy(t2.start) : null;
          const r2 = -(t2.start.dot(this.normal) + this.constant) / i2;
          return r2 < 0 || r2 > 1 ? null : e2.copy(t2.start).addScaledVector(s2, r2);
        }
        intersectsLine(t2) {
          const e2 = this.distanceToPoint(t2.start), s2 = this.distanceToPoint(t2.end);
          return e2 < 0 && s2 > 0 || s2 < 0 && e2 > 0;
        }
        intersectsBox(t2) {
          return t2.intersectsPlane(this);
        }
        intersectsSphere(t2) {
          return t2.intersectsPlane(this);
        }
        coplanarPoint(t2) {
          return t2.copy(this.normal).multiplyScalar(-this.constant);
        }
        applyMatrix4(t2, e2) {
          const s2 = e2 || ta.getNormalMatrix(t2), i2 = this.coplanarPoint(Qo).applyMatrix4(t2), r2 = this.normal.applyMatrix3(s2).normalize();
          return this.constant = -i2.dot(r2), this;
        }
        translate(t2) {
          return this.constant -= t2.dot(this.normal), this;
        }
        equals(t2) {
          return t2.normal.equals(this.normal) && t2.constant === this.constant;
        }
        clone() {
          return new this.constructor().copy(this);
        }
      };
      sa = new Gi();
      ia = new Ii();
      ra = class {
        constructor(t2 = new ea(), e2 = new ea(), s2 = new ea(), i2 = new ea(), r2 = new ea(), n2 = new ea()) {
          this.planes = [t2, e2, s2, i2, r2, n2];
        }
        set(t2, e2, s2, i2, r2, n2) {
          const o2 = this.planes;
          return o2[0].copy(t2), o2[1].copy(e2), o2[2].copy(s2), o2[3].copy(i2), o2[4].copy(r2), o2[5].copy(n2), this;
        }
        copy(t2) {
          const e2 = this.planes;
          for (let s2 = 0; s2 < 6; s2++) e2[s2].copy(t2.planes[s2]);
          return this;
        }
        setFromProjectionMatrix(t2, e2 = 2e3) {
          const s2 = this.planes, i2 = t2.elements, r2 = i2[0], n2 = i2[1], o2 = i2[2], a2 = i2[3], h2 = i2[4], l2 = i2[5], c2 = i2[6], u2 = i2[7], d2 = i2[8], p2 = i2[9], m2 = i2[10], y2 = i2[11], f2 = i2[12], g2 = i2[13], x2 = i2[14], b2 = i2[15];
          if (s2[0].setComponents(a2 - r2, u2 - h2, y2 - d2, b2 - f2).normalize(), s2[1].setComponents(a2 + r2, u2 + h2, y2 + d2, b2 + f2).normalize(), s2[2].setComponents(a2 + n2, u2 + l2, y2 + p2, b2 + g2).normalize(), s2[3].setComponents(a2 - n2, u2 - l2, y2 - p2, b2 - g2).normalize(), s2[4].setComponents(a2 - o2, u2 - c2, y2 - m2, b2 - x2).normalize(), e2 === Os) s2[5].setComponents(a2 + o2, u2 + c2, y2 + m2, b2 + x2).normalize();
          else {
            if (e2 !== Fs) throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e2);
            s2[5].setComponents(o2, c2, m2, x2).normalize();
          }
          return this;
        }
        intersectsObject(t2) {
          if (void 0 !== t2.boundingSphere) null === t2.boundingSphere && t2.computeBoundingSphere(), sa.copy(t2.boundingSphere).applyMatrix4(t2.matrixWorld);
          else {
            const e2 = t2.geometry;
            null === e2.boundingSphere && e2.computeBoundingSphere(), sa.copy(e2.boundingSphere).applyMatrix4(t2.matrixWorld);
          }
          return this.intersectsSphere(sa);
        }
        intersectsSprite(t2) {
          return sa.center.set(0, 0, 0), sa.radius = 0.7071067811865476, sa.applyMatrix4(t2.matrixWorld), this.intersectsSphere(sa);
        }
        intersectsSphere(t2) {
          const e2 = this.planes, s2 = t2.center, i2 = -t2.radius;
          for (let t3 = 0; t3 < 6; t3++) {
            if (e2[t3].distanceToPoint(s2) < i2) return false;
          }
          return true;
        }
        intersectsBox(t2) {
          const e2 = this.planes;
          for (let s2 = 0; s2 < 6; s2++) {
            const i2 = e2[s2];
            if (ia.x = i2.normal.x > 0 ? t2.max.x : t2.min.x, ia.y = i2.normal.y > 0 ? t2.max.y : t2.min.y, ia.z = i2.normal.z > 0 ? t2.max.z : t2.min.z, i2.distanceToPoint(ia) < 0) return false;
          }
          return true;
        }
        containsPoint(t2) {
          const e2 = this.planes;
          for (let s2 = 0; s2 < 6; s2++) if (e2[s2].distanceToPoint(t2) < 0) return false;
          return true;
        }
        clone() {
          return new this.constructor().copy(this);
        }
      };
      ha = class {
        constructor() {
          this.index = 0, this.pool = [], this.list = [];
        }
        push(t2, e2, s2, i2) {
          const r2 = this.pool, n2 = this.list;
          this.index >= r2.length && r2.push({ start: -1, count: -1, z: -1, index: -1 });
          const o2 = r2[this.index];
          n2.push(o2), this.index++, o2.start = t2, o2.count = e2, o2.z = s2, o2.index = i2;
        }
        reset() {
          this.list.length = 0, this.index = 0;
        }
      };
      la = new nr();
      ca = new $r(1, 1, 1);
      ua = new ra();
      da = new Ri();
      pa = new Gi();
      ma = new Ii();
      ya = new Ii();
      fa = new Ii();
      ga = new ha();
      xa = new Vn();
      _a = new Ii();
      Aa = new Ii();
      Ta = new nr();
      za = new rr();
      Ca = new Gi();
      Ia = new Ii();
      Ba = new Ii();
      Ea = new Ii();
      Pa = new Ii();
      Na = class extends tn {
        constructor(t2) {
          super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new $r(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(t2);
        }
        copy(t2) {
          return super.copy(t2), this.color.copy(t2.color), this.map = t2.map, this.alphaMap = t2.alphaMap, this.size = t2.size, this.sizeAttenuation = t2.sizeAttenuation, this.fog = t2.fog, this;
        }
      };
      La = new nr();
      Va = new rr();
      Wa = new Gi();
      ja = new Ii();
      Ua = class extends Rr {
        constructor(t2 = new zn(), e2 = new Na()) {
          super(), this.isPoints = true, this.type = "Points", this.geometry = t2, this.material = e2, this.updateMorphTargets();
        }
        copy(t2, e2) {
          return super.copy(t2, e2), this.material = Array.isArray(t2.material) ? t2.material.slice() : t2.material, this.geometry = t2.geometry, this;
        }
        raycast(t2, e2) {
          const s2 = this.geometry, i2 = this.matrixWorld, r2 = t2.params.Points.threshold, n2 = s2.drawRange;
          if (null === s2.boundingSphere && s2.computeBoundingSphere(), Wa.copy(s2.boundingSphere), Wa.applyMatrix4(i2), Wa.radius += r2, false === t2.ray.intersectsSphere(Wa)) return;
          La.copy(i2).invert(), Va.copy(t2.ray).applyMatrix4(La);
          const o2 = r2 / ((this.scale.x + this.scale.y + this.scale.z) / 3), a2 = o2 * o2, h2 = s2.index, l2 = s2.attributes.position;
          if (null !== h2) {
            for (let s3 = Math.max(0, n2.start), r3 = Math.min(h2.count, n2.start + n2.count); s3 < r3; s3++) {
              const r4 = h2.getX(s3);
              ja.fromBufferAttribute(l2, r4), Da(ja, r4, a2, i2, t2, e2, this);
            }
          } else {
            for (let s3 = Math.max(0, n2.start), r3 = Math.min(l2.count, n2.start + n2.count); s3 < r3; s3++) ja.fromBufferAttribute(l2, s3), Da(ja, s3, a2, i2, t2, e2, this);
          }
        }
        updateMorphTargets() {
          const t2 = this.geometry.morphAttributes, e2 = Object.keys(t2);
          if (e2.length > 0) {
            const s2 = t2[e2[0]];
            if (void 0 !== s2) {
              this.morphTargetInfluences = [], this.morphTargetDictionary = {};
              for (let t3 = 0, e3 = s2.length; t3 < e3; t3++) {
                const e4 = s2[t3].name || String(t3);
                this.morphTargetInfluences.push(0), this.morphTargetDictionary[e4] = t3;
              }
            }
          }
        }
      };
      Ha = class extends Rr {
        constructor() {
          super(), this.isGroup = true, this.type = "Group";
        }
      };
      Ga = class extends vi {
        constructor(t2, e2, s2, i2, r2, n2, o2, a2, h2) {
          super(t2, e2, s2, i2, r2, n2, o2, a2, h2), this.isCanvasTexture = true, this.needsUpdate = true;
        }
      };
      $a = class extends vi {
        constructor(t2, e2, s2, i2, r2, n2, o2, a2, h2, l2 = 1026) {
          if (l2 !== Dt && l2 !== Ht) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
          void 0 === s2 && l2 === Dt && (s2 = kt), void 0 === s2 && l2 === Ht && (s2 = 1020), super(null, i2, r2, n2, o2, a2, l2, s2, h2), this.isDepthTexture = true, this.image = { width: t2, height: e2 }, this.magFilter = void 0 !== o2 ? o2 : ft, this.minFilter = void 0 !== a2 ? a2 : ft, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
        }
        copy(t2) {
          return super.copy(t2), this.compareFunction = t2.compareFunction, this;
        }
        toJSON(t2) {
          const e2 = super.toJSON(t2);
          return null !== this.compareFunction && (e2.compareFunction = this.compareFunction), e2;
        }
      };
      Qa = class {
        constructor() {
          this.type = "Curve", this.arcLengthDivisions = 200;
        }
        getPoint() {
          return console.warn("THREE.Curve: .getPoint() not implemented."), null;
        }
        getPointAt(t2, e2) {
          const s2 = this.getUtoTmapping(t2);
          return this.getPoint(s2, e2);
        }
        getPoints(t2 = 5) {
          const e2 = [];
          for (let s2 = 0; s2 <= t2; s2++) e2.push(this.getPoint(s2 / t2));
          return e2;
        }
        getSpacedPoints(t2 = 5) {
          const e2 = [];
          for (let s2 = 0; s2 <= t2; s2++) e2.push(this.getPointAt(s2 / t2));
          return e2;
        }
        getLength() {
          const t2 = this.getLengths();
          return t2[t2.length - 1];
        }
        getLengths(t2 = this.arcLengthDivisions) {
          if (this.cacheArcLengths && this.cacheArcLengths.length === t2 + 1 && !this.needsUpdate) return this.cacheArcLengths;
          this.needsUpdate = false;
          const e2 = [];
          let s2, i2 = this.getPoint(0), r2 = 0;
          e2.push(0);
          for (let n2 = 1; n2 <= t2; n2++) s2 = this.getPoint(n2 / t2), r2 += s2.distanceTo(i2), e2.push(r2), i2 = s2;
          return this.cacheArcLengths = e2, e2;
        }
        updateArcLengths() {
          this.needsUpdate = true, this.getLengths();
        }
        getUtoTmapping(t2, e2) {
          const s2 = this.getLengths();
          let i2 = 0;
          const r2 = s2.length;
          let n2;
          n2 = e2 || t2 * s2[r2 - 1];
          let o2, a2 = 0, h2 = r2 - 1;
          for (; a2 <= h2; ) if (i2 = Math.floor(a2 + (h2 - a2) / 2), o2 = s2[i2] - n2, o2 < 0) a2 = i2 + 1;
          else {
            if (!(o2 > 0)) {
              h2 = i2;
              break;
            }
            h2 = i2 - 1;
          }
          if (i2 = h2, s2[i2] === n2) return i2 / (r2 - 1);
          const l2 = s2[i2];
          return (i2 + (n2 - l2) / (s2[i2 + 1] - l2)) / (r2 - 1);
        }
        getTangent(t2, e2) {
          const s2 = 1e-4;
          let i2 = t2 - s2, r2 = t2 + s2;
          i2 < 0 && (i2 = 0), r2 > 1 && (r2 = 1);
          const n2 = this.getPoint(i2), o2 = this.getPoint(r2), a2 = e2 || (n2.isVector2 ? new Zs() : new Ii());
          return a2.copy(o2).sub(n2).normalize(), a2;
        }
        getTangentAt(t2, e2) {
          const s2 = this.getUtoTmapping(t2);
          return this.getTangent(s2, e2);
        }
        computeFrenetFrames(t2, e2) {
          const s2 = new Ii(), i2 = [], r2 = [], n2 = [], o2 = new Ii(), a2 = new nr();
          for (let e3 = 0; e3 <= t2; e3++) {
            const s3 = e3 / t2;
            i2[e3] = this.getTangentAt(s3, new Ii());
          }
          r2[0] = new Ii(), n2[0] = new Ii();
          let h2 = Number.MAX_VALUE;
          const l2 = Math.abs(i2[0].x), c2 = Math.abs(i2[0].y), u2 = Math.abs(i2[0].z);
          l2 <= h2 && (h2 = l2, s2.set(1, 0, 0)), c2 <= h2 && (h2 = c2, s2.set(0, 1, 0)), u2 <= h2 && s2.set(0, 0, 1), o2.crossVectors(i2[0], s2).normalize(), r2[0].crossVectors(i2[0], o2), n2[0].crossVectors(i2[0], r2[0]);
          for (let e3 = 1; e3 <= t2; e3++) {
            if (r2[e3] = r2[e3 - 1].clone(), n2[e3] = n2[e3 - 1].clone(), o2.crossVectors(i2[e3 - 1], i2[e3]), o2.length() > Number.EPSILON) {
              o2.normalize();
              const t3 = Math.acos(Ds(i2[e3 - 1].dot(i2[e3]), -1, 1));
              r2[e3].applyMatrix4(a2.makeRotationAxis(o2, t3));
            }
            n2[e3].crossVectors(i2[e3], r2[e3]);
          }
          if (true === e2) {
            let e3 = Math.acos(Ds(r2[0].dot(r2[t2]), -1, 1));
            e3 /= t2, i2[0].dot(o2.crossVectors(r2[0], r2[t2])) > 0 && (e3 = -e3);
            for (let s3 = 1; s3 <= t2; s3++) r2[s3].applyMatrix4(a2.makeRotationAxis(i2[s3], e3 * s3)), n2[s3].crossVectors(i2[s3], r2[s3]);
          }
          return { tangents: i2, normals: r2, binormals: n2 };
        }
        clone() {
          return new this.constructor().copy(this);
        }
        copy(t2) {
          return this.arcLengthDivisions = t2.arcLengthDivisions, this;
        }
        toJSON() {
          const t2 = { metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" } };
          return t2.arcLengthDivisions = this.arcLengthDivisions, t2.type = this.type, t2;
        }
        fromJSON(t2) {
          return this.arcLengthDivisions = t2.arcLengthDivisions, this;
        }
      };
      Ka = class extends Qa {
        constructor(t2 = 0, e2 = 0, s2 = 1, i2 = 1, r2 = 0, n2 = 2 * Math.PI, o2 = false, a2 = 0) {
          super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t2, this.aY = e2, this.xRadius = s2, this.yRadius = i2, this.aStartAngle = r2, this.aEndAngle = n2, this.aClockwise = o2, this.aRotation = a2;
        }
        getPoint(t2, e2 = new Zs()) {
          const s2 = e2, i2 = 2 * Math.PI;
          let r2 = this.aEndAngle - this.aStartAngle;
          const n2 = Math.abs(r2) < Number.EPSILON;
          for (; r2 < 0; ) r2 += i2;
          for (; r2 > i2; ) r2 -= i2;
          r2 < Number.EPSILON && (r2 = n2 ? 0 : i2), true !== this.aClockwise || n2 || (r2 === i2 ? r2 = -i2 : r2 -= i2);
          const o2 = this.aStartAngle + t2 * r2;
          let a2 = this.aX + this.xRadius * Math.cos(o2), h2 = this.aY + this.yRadius * Math.sin(o2);
          if (0 !== this.aRotation) {
            const t3 = Math.cos(this.aRotation), e3 = Math.sin(this.aRotation), s3 = a2 - this.aX, i3 = h2 - this.aY;
            a2 = s3 * t3 - i3 * e3 + this.aX, h2 = s3 * e3 + i3 * t3 + this.aY;
          }
          return s2.set(a2, h2);
        }
        copy(t2) {
          return super.copy(t2), this.aX = t2.aX, this.aY = t2.aY, this.xRadius = t2.xRadius, this.yRadius = t2.yRadius, this.aStartAngle = t2.aStartAngle, this.aEndAngle = t2.aEndAngle, this.aClockwise = t2.aClockwise, this.aRotation = t2.aRotation, this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.aX = this.aX, t2.aY = this.aY, t2.xRadius = this.xRadius, t2.yRadius = this.yRadius, t2.aStartAngle = this.aStartAngle, t2.aEndAngle = this.aEndAngle, t2.aClockwise = this.aClockwise, t2.aRotation = this.aRotation, t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.aX = t2.aX, this.aY = t2.aY, this.xRadius = t2.xRadius, this.yRadius = t2.yRadius, this.aStartAngle = t2.aStartAngle, this.aEndAngle = t2.aEndAngle, this.aClockwise = t2.aClockwise, this.aRotation = t2.aRotation, this;
        }
      };
      th = class extends Ka {
        constructor(t2, e2, s2, i2, r2, n2) {
          super(t2, e2, s2, s2, i2, r2, n2), this.isArcCurve = true, this.type = "ArcCurve";
        }
      };
      sh = new Ii();
      ih = new eh();
      rh = new eh();
      nh = new eh();
      oh = class extends Qa {
        constructor(t2 = [], e2 = false, s2 = "centripetal", i2 = 0.5) {
          super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t2, this.closed = e2, this.curveType = s2, this.tension = i2;
        }
        getPoint(t2, e2 = new Ii()) {
          const s2 = e2, i2 = this.points, r2 = i2.length, n2 = (r2 - (this.closed ? 0 : 1)) * t2;
          let o2, a2, h2 = Math.floor(n2), l2 = n2 - h2;
          this.closed ? h2 += h2 > 0 ? 0 : (Math.floor(Math.abs(h2) / r2) + 1) * r2 : 0 === l2 && h2 === r2 - 1 && (h2 = r2 - 2, l2 = 1), this.closed || h2 > 0 ? o2 = i2[(h2 - 1) % r2] : (sh.subVectors(i2[0], i2[1]).add(i2[0]), o2 = sh);
          const c2 = i2[h2 % r2], u2 = i2[(h2 + 1) % r2];
          if (this.closed || h2 + 2 < r2 ? a2 = i2[(h2 + 2) % r2] : (sh.subVectors(i2[r2 - 1], i2[r2 - 2]).add(i2[r2 - 1]), a2 = sh), "centripetal" === this.curveType || "chordal" === this.curveType) {
            const t3 = "chordal" === this.curveType ? 0.5 : 0.25;
            let e3 = Math.pow(o2.distanceToSquared(c2), t3), s3 = Math.pow(c2.distanceToSquared(u2), t3), i3 = Math.pow(u2.distanceToSquared(a2), t3);
            s3 < 1e-4 && (s3 = 1), e3 < 1e-4 && (e3 = s3), i3 < 1e-4 && (i3 = s3), ih.initNonuniformCatmullRom(o2.x, c2.x, u2.x, a2.x, e3, s3, i3), rh.initNonuniformCatmullRom(o2.y, c2.y, u2.y, a2.y, e3, s3, i3), nh.initNonuniformCatmullRom(o2.z, c2.z, u2.z, a2.z, e3, s3, i3);
          } else "catmullrom" === this.curveType && (ih.initCatmullRom(o2.x, c2.x, u2.x, a2.x, this.tension), rh.initCatmullRom(o2.y, c2.y, u2.y, a2.y, this.tension), nh.initCatmullRom(o2.z, c2.z, u2.z, a2.z, this.tension));
          return s2.set(ih.calc(l2), rh.calc(l2), nh.calc(l2)), s2;
        }
        copy(t2) {
          super.copy(t2), this.points = [];
          for (let e2 = 0, s2 = t2.points.length; e2 < s2; e2++) {
            const s3 = t2.points[e2];
            this.points.push(s3.clone());
          }
          return this.closed = t2.closed, this.curveType = t2.curveType, this.tension = t2.tension, this;
        }
        toJSON() {
          const t2 = super.toJSON();
          t2.points = [];
          for (let e2 = 0, s2 = this.points.length; e2 < s2; e2++) {
            const s3 = this.points[e2];
            t2.points.push(s3.toArray());
          }
          return t2.closed = this.closed, t2.curveType = this.curveType, t2.tension = this.tension, t2;
        }
        fromJSON(t2) {
          super.fromJSON(t2), this.points = [];
          for (let e2 = 0, s2 = t2.points.length; e2 < s2; e2++) {
            const s3 = t2.points[e2];
            this.points.push(new Ii().fromArray(s3));
          }
          return this.closed = t2.closed, this.curveType = t2.curveType, this.tension = t2.tension, this;
        }
      };
      ch = class extends Qa {
        constructor(t2 = new Zs(), e2 = new Zs(), s2 = new Zs(), i2 = new Zs()) {
          super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t2, this.v1 = e2, this.v2 = s2, this.v3 = i2;
        }
        getPoint(t2, e2 = new Zs()) {
          const s2 = e2, i2 = this.v0, r2 = this.v1, n2 = this.v2, o2 = this.v3;
          return s2.set(lh(t2, i2.x, r2.x, n2.x, o2.x), lh(t2, i2.y, r2.y, n2.y, o2.y)), s2;
        }
        copy(t2) {
          return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this.v3.copy(t2.v3), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2.v3 = this.v3.toArray(), t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this.v3.fromArray(t2.v3), this;
        }
      };
      uh = class extends Qa {
        constructor(t2 = new Ii(), e2 = new Ii(), s2 = new Ii(), i2 = new Ii()) {
          super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t2, this.v1 = e2, this.v2 = s2, this.v3 = i2;
        }
        getPoint(t2, e2 = new Ii()) {
          const s2 = e2, i2 = this.v0, r2 = this.v1, n2 = this.v2, o2 = this.v3;
          return s2.set(lh(t2, i2.x, r2.x, n2.x, o2.x), lh(t2, i2.y, r2.y, n2.y, o2.y), lh(t2, i2.z, r2.z, n2.z, o2.z)), s2;
        }
        copy(t2) {
          return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this.v3.copy(t2.v3), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2.v3 = this.v3.toArray(), t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this.v3.fromArray(t2.v3), this;
        }
      };
      dh = class extends Qa {
        constructor(t2 = new Zs(), e2 = new Zs()) {
          super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t2, this.v2 = e2;
        }
        getPoint(t2, e2 = new Zs()) {
          const s2 = e2;
          return 1 === t2 ? s2.copy(this.v2) : (s2.copy(this.v2).sub(this.v1), s2.multiplyScalar(t2).add(this.v1)), s2;
        }
        getPointAt(t2, e2) {
          return this.getPoint(t2, e2);
        }
        getTangent(t2, e2 = new Zs()) {
          return e2.subVectors(this.v2, this.v1).normalize();
        }
        getTangentAt(t2, e2) {
          return this.getTangent(t2, e2);
        }
        copy(t2) {
          return super.copy(t2), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
        }
      };
      ph = class extends Qa {
        constructor(t2 = new Ii(), e2 = new Ii()) {
          super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t2, this.v2 = e2;
        }
        getPoint(t2, e2 = new Ii()) {
          const s2 = e2;
          return 1 === t2 ? s2.copy(this.v2) : (s2.copy(this.v2).sub(this.v1), s2.multiplyScalar(t2).add(this.v1)), s2;
        }
        getPointAt(t2, e2) {
          return this.getPoint(t2, e2);
        }
        getTangent(t2, e2 = new Ii()) {
          return e2.subVectors(this.v2, this.v1).normalize();
        }
        getTangentAt(t2, e2) {
          return this.getTangent(t2, e2);
        }
        copy(t2) {
          return super.copy(t2), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
        }
      };
      mh = class extends Qa {
        constructor(t2 = new Zs(), e2 = new Zs(), s2 = new Zs()) {
          super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t2, this.v1 = e2, this.v2 = s2;
        }
        getPoint(t2, e2 = new Zs()) {
          const s2 = e2, i2 = this.v0, r2 = this.v1, n2 = this.v2;
          return s2.set(hh(t2, i2.x, r2.x, n2.x), hh(t2, i2.y, r2.y, n2.y)), s2;
        }
        copy(t2) {
          return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
        }
      };
      yh = class extends Qa {
        constructor(t2 = new Ii(), e2 = new Ii(), s2 = new Ii()) {
          super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t2, this.v1 = e2, this.v2 = s2;
        }
        getPoint(t2, e2 = new Ii()) {
          const s2 = e2, i2 = this.v0, r2 = this.v1, n2 = this.v2;
          return s2.set(hh(t2, i2.x, r2.x, n2.x), hh(t2, i2.y, r2.y, n2.y), hh(t2, i2.z, r2.z, n2.z)), s2;
        }
        copy(t2) {
          return super.copy(t2), this.v0.copy(t2.v0), this.v1.copy(t2.v1), this.v2.copy(t2.v2), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.v0 = this.v0.toArray(), t2.v1 = this.v1.toArray(), t2.v2 = this.v2.toArray(), t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.v0.fromArray(t2.v0), this.v1.fromArray(t2.v1), this.v2.fromArray(t2.v2), this;
        }
      };
      fh = class extends Qa {
        constructor(t2 = []) {
          super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t2;
        }
        getPoint(t2, e2 = new Zs()) {
          const s2 = e2, i2 = this.points, r2 = (i2.length - 1) * t2, n2 = Math.floor(r2), o2 = r2 - n2, a2 = i2[0 === n2 ? n2 : n2 - 1], h2 = i2[n2], l2 = i2[n2 > i2.length - 2 ? i2.length - 1 : n2 + 1], c2 = i2[n2 > i2.length - 3 ? i2.length - 1 : n2 + 2];
          return s2.set(ah(o2, a2.x, h2.x, l2.x, c2.x), ah(o2, a2.y, h2.y, l2.y, c2.y)), s2;
        }
        copy(t2) {
          super.copy(t2), this.points = [];
          for (let e2 = 0, s2 = t2.points.length; e2 < s2; e2++) {
            const s3 = t2.points[e2];
            this.points.push(s3.clone());
          }
          return this;
        }
        toJSON() {
          const t2 = super.toJSON();
          t2.points = [];
          for (let e2 = 0, s2 = this.points.length; e2 < s2; e2++) {
            const s3 = this.points[e2];
            t2.points.push(s3.toArray());
          }
          return t2;
        }
        fromJSON(t2) {
          super.fromJSON(t2), this.points = [];
          for (let e2 = 0, s2 = t2.points.length; e2 < s2; e2++) {
            const s3 = t2.points[e2];
            this.points.push(new Zs().fromArray(s3));
          }
          return this;
        }
      };
      gh = Object.freeze({ __proto__: null, ArcCurve: th, CatmullRomCurve3: oh, CubicBezierCurve: ch, CubicBezierCurve3: uh, EllipseCurve: Ka, LineCurve: dh, LineCurve3: ph, QuadraticBezierCurve: mh, QuadraticBezierCurve3: yh, SplineCurve: fh });
      xh = class extends Qa {
        constructor() {
          super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
        }
        add(t2) {
          this.curves.push(t2);
        }
        closePath() {
          const t2 = this.curves[0].getPoint(0), e2 = this.curves[this.curves.length - 1].getPoint(1);
          if (!t2.equals(e2)) {
            const s2 = true === t2.isVector2 ? "LineCurve" : "LineCurve3";
            this.curves.push(new gh[s2](e2, t2));
          }
          return this;
        }
        getPoint(t2, e2) {
          const s2 = t2 * this.getLength(), i2 = this.getCurveLengths();
          let r2 = 0;
          for (; r2 < i2.length; ) {
            if (i2[r2] >= s2) {
              const t3 = i2[r2] - s2, n2 = this.curves[r2], o2 = n2.getLength(), a2 = 0 === o2 ? 0 : 1 - t3 / o2;
              return n2.getPointAt(a2, e2);
            }
            r2++;
          }
          return null;
        }
        getLength() {
          const t2 = this.getCurveLengths();
          return t2[t2.length - 1];
        }
        updateArcLengths() {
          this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
        }
        getCurveLengths() {
          if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
          const t2 = [];
          let e2 = 0;
          for (let s2 = 0, i2 = this.curves.length; s2 < i2; s2++) e2 += this.curves[s2].getLength(), t2.push(e2);
          return this.cacheLengths = t2, t2;
        }
        getSpacedPoints(t2 = 40) {
          const e2 = [];
          for (let s2 = 0; s2 <= t2; s2++) e2.push(this.getPoint(s2 / t2));
          return this.autoClose && e2.push(e2[0]), e2;
        }
        getPoints(t2 = 12) {
          const e2 = [];
          let s2;
          for (let i2 = 0, r2 = this.curves; i2 < r2.length; i2++) {
            const n2 = r2[i2], o2 = n2.isEllipseCurve ? 2 * t2 : n2.isLineCurve || n2.isLineCurve3 ? 1 : n2.isSplineCurve ? t2 * n2.points.length : t2, a2 = n2.getPoints(o2);
            for (let t3 = 0; t3 < a2.length; t3++) {
              const i3 = a2[t3];
              s2 && s2.equals(i3) || (e2.push(i3), s2 = i3);
            }
          }
          return this.autoClose && e2.length > 1 && !e2[e2.length - 1].equals(e2[0]) && e2.push(e2[0]), e2;
        }
        copy(t2) {
          super.copy(t2), this.curves = [];
          for (let e2 = 0, s2 = t2.curves.length; e2 < s2; e2++) {
            const s3 = t2.curves[e2];
            this.curves.push(s3.clone());
          }
          return this.autoClose = t2.autoClose, this;
        }
        toJSON() {
          const t2 = super.toJSON();
          t2.autoClose = this.autoClose, t2.curves = [];
          for (let e2 = 0, s2 = this.curves.length; e2 < s2; e2++) {
            const s3 = this.curves[e2];
            t2.curves.push(s3.toJSON());
          }
          return t2;
        }
        fromJSON(t2) {
          super.fromJSON(t2), this.autoClose = t2.autoClose, this.curves = [];
          for (let e2 = 0, s2 = t2.curves.length; e2 < s2; e2++) {
            const s3 = t2.curves[e2];
            this.curves.push(new gh[s3.type]().fromJSON(s3));
          }
          return this;
        }
      };
      bh = class extends xh {
        constructor(t2) {
          super(), this.type = "Path", this.currentPoint = new Zs(), t2 && this.setFromPoints(t2);
        }
        setFromPoints(t2) {
          this.moveTo(t2[0].x, t2[0].y);
          for (let e2 = 1, s2 = t2.length; e2 < s2; e2++) this.lineTo(t2[e2].x, t2[e2].y);
          return this;
        }
        moveTo(t2, e2) {
          return this.currentPoint.set(t2, e2), this;
        }
        lineTo(t2, e2) {
          const s2 = new dh(this.currentPoint.clone(), new Zs(t2, e2));
          return this.curves.push(s2), this.currentPoint.set(t2, e2), this;
        }
        quadraticCurveTo(t2, e2, s2, i2) {
          const r2 = new mh(this.currentPoint.clone(), new Zs(t2, e2), new Zs(s2, i2));
          return this.curves.push(r2), this.currentPoint.set(s2, i2), this;
        }
        bezierCurveTo(t2, e2, s2, i2, r2, n2) {
          const o2 = new ch(this.currentPoint.clone(), new Zs(t2, e2), new Zs(s2, i2), new Zs(r2, n2));
          return this.curves.push(o2), this.currentPoint.set(r2, n2), this;
        }
        splineThru(t2) {
          const e2 = [this.currentPoint.clone()].concat(t2), s2 = new fh(e2);
          return this.curves.push(s2), this.currentPoint.copy(t2[t2.length - 1]), this;
        }
        arc(t2, e2, s2, i2, r2, n2) {
          const o2 = this.currentPoint.x, a2 = this.currentPoint.y;
          return this.absarc(t2 + o2, e2 + a2, s2, i2, r2, n2), this;
        }
        absarc(t2, e2, s2, i2, r2, n2) {
          return this.absellipse(t2, e2, s2, s2, i2, r2, n2), this;
        }
        ellipse(t2, e2, s2, i2, r2, n2, o2, a2) {
          const h2 = this.currentPoint.x, l2 = this.currentPoint.y;
          return this.absellipse(t2 + h2, e2 + l2, s2, i2, r2, n2, o2, a2), this;
        }
        absellipse(t2, e2, s2, i2, r2, n2, o2, a2) {
          const h2 = new Ka(t2, e2, s2, i2, r2, n2, o2, a2);
          if (this.curves.length > 0) {
            const t3 = h2.getPoint(0);
            t3.equals(this.currentPoint) || this.lineTo(t3.x, t3.y);
          }
          this.curves.push(h2);
          const l2 = h2.getPoint(1);
          return this.currentPoint.copy(l2), this;
        }
        copy(t2) {
          return super.copy(t2), this.currentPoint.copy(t2.currentPoint), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.currentPoint = this.currentPoint.toArray(), t2;
        }
        fromJSON(t2) {
          return super.fromJSON(t2), this.currentPoint.fromArray(t2.currentPoint), this;
        }
      };
      vh = class _vh extends zn {
        constructor(t2 = [new Zs(0, -0.5), new Zs(0.5, 0), new Zs(0, 0.5)], e2 = 12, s2 = 0, i2 = 2 * Math.PI) {
          super(), this.type = "LatheGeometry", this.parameters = { points: t2, segments: e2, phiStart: s2, phiLength: i2 }, e2 = Math.floor(e2), i2 = Ds(i2, 0, 2 * Math.PI);
          const r2 = [], n2 = [], o2 = [], a2 = [], h2 = [], l2 = 1 / e2, c2 = new Ii(), u2 = new Zs(), d2 = new Ii(), p2 = new Ii(), m2 = new Ii();
          let y2 = 0, f2 = 0;
          for (let e3 = 0; e3 <= t2.length - 1; e3++) switch (e3) {
            case 0:
              y2 = t2[e3 + 1].x - t2[e3].x, f2 = t2[e3 + 1].y - t2[e3].y, d2.x = 1 * f2, d2.y = -y2, d2.z = 0 * f2, m2.copy(d2), d2.normalize(), a2.push(d2.x, d2.y, d2.z);
              break;
            case t2.length - 1:
              a2.push(m2.x, m2.y, m2.z);
              break;
            default:
              y2 = t2[e3 + 1].x - t2[e3].x, f2 = t2[e3 + 1].y - t2[e3].y, d2.x = 1 * f2, d2.y = -y2, d2.z = 0 * f2, p2.copy(d2), d2.x += m2.x, d2.y += m2.y, d2.z += m2.z, d2.normalize(), a2.push(d2.x, d2.y, d2.z), m2.copy(p2);
          }
          for (let r3 = 0; r3 <= e2; r3++) {
            const d3 = s2 + r3 * l2 * i2, p3 = Math.sin(d3), m3 = Math.cos(d3);
            for (let s3 = 0; s3 <= t2.length - 1; s3++) {
              c2.x = t2[s3].x * p3, c2.y = t2[s3].y, c2.z = t2[s3].x * m3, n2.push(c2.x, c2.y, c2.z), u2.x = r3 / e2, u2.y = s3 / (t2.length - 1), o2.push(u2.x, u2.y);
              const i3 = a2[3 * s3 + 0] * p3, l3 = a2[3 * s3 + 1], d4 = a2[3 * s3 + 0] * m3;
              h2.push(i3, l3, d4);
            }
          }
          for (let s3 = 0; s3 < e2; s3++) for (let e3 = 0; e3 < t2.length - 1; e3++) {
            const i3 = e3 + s3 * t2.length, n3 = i3, o3 = i3 + t2.length, a3 = i3 + t2.length + 1, h3 = i3 + 1;
            r2.push(n3, o3, h3), r2.push(a3, h3, o3);
          }
          this.setIndex(r2), this.setAttribute("position", new bn(n2, 3)), this.setAttribute("uv", new bn(o2, 2)), this.setAttribute("normal", new bn(h2, 3));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _vh(t2.points, t2.segments, t2.phiStart, t2.phiLength);
        }
      };
      wh = class _wh extends vh {
        constructor(t2 = 1, e2 = 1, s2 = 4, i2 = 8) {
          const r2 = new bh();
          r2.absarc(0, -e2 / 2, t2, 1.5 * Math.PI, 0), r2.absarc(0, e2 / 2, t2, 0, 0.5 * Math.PI), super(r2.getPoints(s2), i2), this.type = "CapsuleGeometry", this.parameters = { radius: t2, length: e2, capSegments: s2, radialSegments: i2 };
        }
        static fromJSON(t2) {
          return new _wh(t2.radius, t2.length, t2.capSegments, t2.radialSegments);
        }
      };
      Mh = class _Mh extends zn {
        constructor(t2 = 1, e2 = 32, s2 = 0, i2 = 2 * Math.PI) {
          super(), this.type = "CircleGeometry", this.parameters = { radius: t2, segments: e2, thetaStart: s2, thetaLength: i2 }, e2 = Math.max(3, e2);
          const r2 = [], n2 = [], o2 = [], a2 = [], h2 = new Ii(), l2 = new Zs();
          n2.push(0, 0, 0), o2.push(0, 0, 1), a2.push(0.5, 0.5);
          for (let r3 = 0, c2 = 3; r3 <= e2; r3++, c2 += 3) {
            const u2 = s2 + r3 / e2 * i2;
            h2.x = t2 * Math.cos(u2), h2.y = t2 * Math.sin(u2), n2.push(h2.x, h2.y, h2.z), o2.push(0, 0, 1), l2.x = (n2[c2] / t2 + 1) / 2, l2.y = (n2[c2 + 1] / t2 + 1) / 2, a2.push(l2.x, l2.y);
          }
          for (let t3 = 1; t3 <= e2; t3++) r2.push(t3, t3 + 1, 0);
          this.setIndex(r2), this.setAttribute("position", new bn(n2, 3)), this.setAttribute("normal", new bn(o2, 3)), this.setAttribute("uv", new bn(a2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _Mh(t2.radius, t2.segments, t2.thetaStart, t2.thetaLength);
        }
      };
      Sh = class _Sh extends zn {
        constructor(t2 = 1, e2 = 1, s2 = 1, i2 = 32, r2 = 1, n2 = false, o2 = 0, a2 = 2 * Math.PI) {
          super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t2, radiusBottom: e2, height: s2, radialSegments: i2, heightSegments: r2, openEnded: n2, thetaStart: o2, thetaLength: a2 };
          const h2 = this;
          i2 = Math.floor(i2), r2 = Math.floor(r2);
          const l2 = [], c2 = [], u2 = [], d2 = [];
          let p2 = 0;
          const m2 = [], y2 = s2 / 2;
          let f2 = 0;
          function g2(s3) {
            const r3 = p2, n3 = new Zs(), m3 = new Ii();
            let g3 = 0;
            const x2 = true === s3 ? t2 : e2, b2 = true === s3 ? 1 : -1;
            for (let t3 = 1; t3 <= i2; t3++) c2.push(0, y2 * b2, 0), u2.push(0, b2, 0), d2.push(0.5, 0.5), p2++;
            const v2 = p2;
            for (let t3 = 0; t3 <= i2; t3++) {
              const e3 = t3 / i2 * a2 + o2, s4 = Math.cos(e3), r4 = Math.sin(e3);
              m3.x = x2 * r4, m3.y = y2 * b2, m3.z = x2 * s4, c2.push(m3.x, m3.y, m3.z), u2.push(0, b2, 0), n3.x = 0.5 * s4 + 0.5, n3.y = 0.5 * r4 * b2 + 0.5, d2.push(n3.x, n3.y), p2++;
            }
            for (let t3 = 0; t3 < i2; t3++) {
              const e3 = r3 + t3, i3 = v2 + t3;
              true === s3 ? l2.push(i3, i3 + 1, e3) : l2.push(i3 + 1, i3, e3), g3 += 3;
            }
            h2.addGroup(f2, g3, true === s3 ? 1 : 2), f2 += g3;
          }
          !(function() {
            const n3 = new Ii(), g3 = new Ii();
            let x2 = 0;
            const b2 = (e2 - t2) / s2;
            for (let h3 = 0; h3 <= r2; h3++) {
              const l3 = [], f3 = h3 / r2, x3 = f3 * (e2 - t2) + t2;
              for (let t3 = 0; t3 <= i2; t3++) {
                const e3 = t3 / i2, r3 = e3 * a2 + o2, h4 = Math.sin(r3), m3 = Math.cos(r3);
                g3.x = x3 * h4, g3.y = -f3 * s2 + y2, g3.z = x3 * m3, c2.push(g3.x, g3.y, g3.z), n3.set(h4, b2, m3).normalize(), u2.push(n3.x, n3.y, n3.z), d2.push(e3, 1 - f3), l3.push(p2++);
              }
              m2.push(l3);
            }
            for (let s3 = 0; s3 < i2; s3++) for (let i3 = 0; i3 < r2; i3++) {
              const n4 = m2[i3][s3], o3 = m2[i3 + 1][s3], a3 = m2[i3 + 1][s3 + 1], h3 = m2[i3][s3 + 1];
              (t2 > 0 || 0 !== i3) && (l2.push(n4, o3, h3), x2 += 3), (e2 > 0 || i3 !== r2 - 1) && (l2.push(o3, a3, h3), x2 += 3);
            }
            h2.addGroup(f2, x2, 0), f2 += x2;
          })(), false === n2 && (t2 > 0 && g2(true), e2 > 0 && g2(false)), this.setIndex(l2), this.setAttribute("position", new bn(c2, 3)), this.setAttribute("normal", new bn(u2, 3)), this.setAttribute("uv", new bn(d2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _Sh(t2.radiusTop, t2.radiusBottom, t2.height, t2.radialSegments, t2.heightSegments, t2.openEnded, t2.thetaStart, t2.thetaLength);
        }
      };
      _h = class __h extends Sh {
        constructor(t2 = 1, e2 = 1, s2 = 32, i2 = 1, r2 = false, n2 = 0, o2 = 2 * Math.PI) {
          super(0, t2, e2, s2, i2, r2, n2, o2), this.type = "ConeGeometry", this.parameters = { radius: t2, height: e2, radialSegments: s2, heightSegments: i2, openEnded: r2, thetaStart: n2, thetaLength: o2 };
        }
        static fromJSON(t2) {
          return new __h(t2.radius, t2.height, t2.radialSegments, t2.heightSegments, t2.openEnded, t2.thetaStart, t2.thetaLength);
        }
      };
      Ah = class _Ah extends zn {
        constructor(t2 = [], e2 = [], s2 = 1, i2 = 0) {
          super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t2, indices: e2, radius: s2, detail: i2 };
          const r2 = [], n2 = [];
          function o2(t3, e3, s3, i3) {
            const r3 = i3 + 1, n3 = [];
            for (let i4 = 0; i4 <= r3; i4++) {
              n3[i4] = [];
              const o3 = t3.clone().lerp(s3, i4 / r3), a3 = e3.clone().lerp(s3, i4 / r3), h3 = r3 - i4;
              for (let t4 = 0; t4 <= h3; t4++) n3[i4][t4] = 0 === t4 && i4 === r3 ? o3 : o3.clone().lerp(a3, t4 / h3);
            }
            for (let t4 = 0; t4 < r3; t4++) for (let e4 = 0; e4 < 2 * (r3 - t4) - 1; e4++) {
              const s4 = Math.floor(e4 / 2);
              e4 % 2 == 0 ? (a2(n3[t4][s4 + 1]), a2(n3[t4 + 1][s4]), a2(n3[t4][s4])) : (a2(n3[t4][s4 + 1]), a2(n3[t4 + 1][s4 + 1]), a2(n3[t4 + 1][s4]));
            }
          }
          function a2(t3) {
            r2.push(t3.x, t3.y, t3.z);
          }
          function h2(e3, s3) {
            const i3 = 3 * e3;
            s3.x = t2[i3 + 0], s3.y = t2[i3 + 1], s3.z = t2[i3 + 2];
          }
          function l2(t3, e3, s3, i3) {
            i3 < 0 && 1 === t3.x && (n2[e3] = t3.x - 1), 0 === s3.x && 0 === s3.z && (n2[e3] = i3 / 2 / Math.PI + 0.5);
          }
          function c2(t3) {
            return Math.atan2(t3.z, -t3.x);
          }
          !(function(t3) {
            const s3 = new Ii(), i3 = new Ii(), r3 = new Ii();
            for (let n3 = 0; n3 < e2.length; n3 += 3) h2(e2[n3 + 0], s3), h2(e2[n3 + 1], i3), h2(e2[n3 + 2], r3), o2(s3, i3, r3, t3);
          })(i2), (function(t3) {
            const e3 = new Ii();
            for (let s3 = 0; s3 < r2.length; s3 += 3) e3.x = r2[s3 + 0], e3.y = r2[s3 + 1], e3.z = r2[s3 + 2], e3.normalize().multiplyScalar(t3), r2[s3 + 0] = e3.x, r2[s3 + 1] = e3.y, r2[s3 + 2] = e3.z;
          })(s2), (function() {
            const t3 = new Ii();
            for (let s3 = 0; s3 < r2.length; s3 += 3) {
              t3.x = r2[s3 + 0], t3.y = r2[s3 + 1], t3.z = r2[s3 + 2];
              const i3 = c2(t3) / 2 / Math.PI + 0.5, o3 = (e3 = t3, Math.atan2(-e3.y, Math.sqrt(e3.x * e3.x + e3.z * e3.z)) / Math.PI + 0.5);
              n2.push(i3, 1 - o3);
            }
            var e3;
            (function() {
              const t4 = new Ii(), e4 = new Ii(), s3 = new Ii(), i3 = new Ii(), o3 = new Zs(), a3 = new Zs(), h3 = new Zs();
              for (let u2 = 0, d2 = 0; u2 < r2.length; u2 += 9, d2 += 6) {
                t4.set(r2[u2 + 0], r2[u2 + 1], r2[u2 + 2]), e4.set(r2[u2 + 3], r2[u2 + 4], r2[u2 + 5]), s3.set(r2[u2 + 6], r2[u2 + 7], r2[u2 + 8]), o3.set(n2[d2 + 0], n2[d2 + 1]), a3.set(n2[d2 + 2], n2[d2 + 3]), h3.set(n2[d2 + 4], n2[d2 + 5]), i3.copy(t4).add(e4).add(s3).divideScalar(3);
                const p2 = c2(i3);
                l2(o3, d2 + 0, t4, p2), l2(a3, d2 + 2, e4, p2), l2(h3, d2 + 4, s3, p2);
              }
            })(), (function() {
              for (let t4 = 0; t4 < n2.length; t4 += 6) {
                const e4 = n2[t4 + 0], s3 = n2[t4 + 2], i3 = n2[t4 + 4], r3 = Math.max(e4, s3, i3), o3 = Math.min(e4, s3, i3);
                r3 > 0.9 && o3 < 0.1 && (e4 < 0.2 && (n2[t4 + 0] += 1), s3 < 0.2 && (n2[t4 + 2] += 1), i3 < 0.2 && (n2[t4 + 4] += 1));
              }
            })();
          })(), this.setAttribute("position", new bn(r2, 3)), this.setAttribute("normal", new bn(r2.slice(), 3)), this.setAttribute("uv", new bn(n2, 2)), 0 === i2 ? this.computeVertexNormals() : this.normalizeNormals();
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _Ah(t2.vertices, t2.indices, t2.radius, t2.details);
        }
      };
      Th = class _Th extends Ah {
        constructor(t2 = 1, e2 = 0) {
          const s2 = (1 + Math.sqrt(5)) / 2, i2 = 1 / s2;
          super([-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -i2, -s2, 0, -i2, s2, 0, i2, -s2, 0, i2, s2, -i2, -s2, 0, -i2, s2, 0, i2, -s2, 0, i2, s2, 0, -s2, 0, -i2, s2, 0, -i2, -s2, 0, i2, s2, 0, i2], [3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9], t2, e2), this.type = "DodecahedronGeometry", this.parameters = { radius: t2, detail: e2 };
        }
        static fromJSON(t2) {
          return new _Th(t2.radius, t2.detail);
        }
      };
      zh = new Ii();
      Ch = new Ii();
      Ih = new Ii();
      Bh = new Jr();
      kh = class extends zn {
        constructor(t2 = null, e2 = 1) {
          if (super(), this.type = "EdgesGeometry", this.parameters = { geometry: t2, thresholdAngle: e2 }, null !== t2) {
            const s2 = 4, i2 = Math.pow(10, s2), r2 = Math.cos(Ws * e2), n2 = t2.getIndex(), o2 = t2.getAttribute("position"), a2 = n2 ? n2.count : o2.count, h2 = [0, 0, 0], l2 = ["a", "b", "c"], c2 = new Array(3), u2 = {}, d2 = [];
            for (let t3 = 0; t3 < a2; t3 += 3) {
              n2 ? (h2[0] = n2.getX(t3), h2[1] = n2.getX(t3 + 1), h2[2] = n2.getX(t3 + 2)) : (h2[0] = t3, h2[1] = t3 + 1, h2[2] = t3 + 2);
              const { a: e3, b: s3, c: a3 } = Bh;
              if (e3.fromBufferAttribute(o2, h2[0]), s3.fromBufferAttribute(o2, h2[1]), a3.fromBufferAttribute(o2, h2[2]), Bh.getNormal(Ih), c2[0] = `${Math.round(e3.x * i2)},${Math.round(e3.y * i2)},${Math.round(e3.z * i2)}`, c2[1] = `${Math.round(s3.x * i2)},${Math.round(s3.y * i2)},${Math.round(s3.z * i2)}`, c2[2] = `${Math.round(a3.x * i2)},${Math.round(a3.y * i2)},${Math.round(a3.z * i2)}`, c2[0] !== c2[1] && c2[1] !== c2[2] && c2[2] !== c2[0]) for (let t4 = 0; t4 < 3; t4++) {
                const e4 = (t4 + 1) % 3, s4 = c2[t4], i3 = c2[e4], n3 = Bh[l2[t4]], o3 = Bh[l2[e4]], a4 = `${s4}_${i3}`, p2 = `${i3}_${s4}`;
                p2 in u2 && u2[p2] ? (Ih.dot(u2[p2].normal) <= r2 && (d2.push(n3.x, n3.y, n3.z), d2.push(o3.x, o3.y, o3.z)), u2[p2] = null) : a4 in u2 || (u2[a4] = { index0: h2[t4], index1: h2[e4], normal: Ih.clone() });
              }
            }
            for (const t3 in u2) if (u2[t3]) {
              const { index0: e3, index1: s3 } = u2[t3];
              zh.fromBufferAttribute(o2, e3), Ch.fromBufferAttribute(o2, s3), d2.push(zh.x, zh.y, zh.z), d2.push(Ch.x, Ch.y, Ch.z);
            }
            this.setAttribute("position", new bn(d2, 3));
          }
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
      };
      Rh = class extends bh {
        constructor(t2) {
          super(t2), this.uuid = Us(), this.type = "Shape", this.holes = [];
        }
        getPointsHoles(t2) {
          const e2 = [];
          for (let s2 = 0, i2 = this.holes.length; s2 < i2; s2++) e2[s2] = this.holes[s2].getPoints(t2);
          return e2;
        }
        extractPoints(t2) {
          return { shape: this.getPoints(t2), holes: this.getPointsHoles(t2) };
        }
        copy(t2) {
          super.copy(t2), this.holes = [];
          for (let e2 = 0, s2 = t2.holes.length; e2 < s2; e2++) {
            const s3 = t2.holes[e2];
            this.holes.push(s3.clone());
          }
          return this;
        }
        toJSON() {
          const t2 = super.toJSON();
          t2.uuid = this.uuid, t2.holes = [];
          for (let e2 = 0, s2 = this.holes.length; e2 < s2; e2++) {
            const s3 = this.holes[e2];
            t2.holes.push(s3.toJSON());
          }
          return t2;
        }
        fromJSON(t2) {
          super.fromJSON(t2), this.uuid = t2.uuid, this.holes = [];
          for (let e2 = 0, s2 = t2.holes.length; e2 < s2; e2++) {
            const s3 = t2.holes[e2];
            this.holes.push(new bh().fromJSON(s3));
          }
          return this;
        }
      };
      Eh = function(t2, e2, s2 = 2) {
        const i2 = e2 && e2.length, r2 = i2 ? e2[0] * s2 : t2.length;
        let n2 = Ph(t2, 0, r2, s2, true);
        const o2 = [];
        if (!n2 || n2.next === n2.prev) return o2;
        let a2, h2, l2, c2, u2, d2, p2;
        if (i2 && (n2 = (function(t3, e3, s3, i3) {
          const r3 = [];
          let n3, o3, a3, h3, l3;
          for (n3 = 0, o3 = e3.length; n3 < o3; n3++) a3 = e3[n3] * i3, h3 = n3 < o3 - 1 ? e3[n3 + 1] * i3 : t3.length, l3 = Ph(t3, a3, h3, i3, false), l3 === l3.next && (l3.steiner = true), r3.push(qh(l3));
          for (r3.sort(jh), n3 = 0; n3 < r3.length; n3++) s3 = Uh(r3[n3], s3);
          return s3;
        })(t2, e2, n2, s2)), t2.length > 80 * s2) {
          a2 = l2 = t2[0], h2 = c2 = t2[1];
          for (let e3 = s2; e3 < r2; e3 += s2) u2 = t2[e3], d2 = t2[e3 + 1], u2 < a2 && (a2 = u2), d2 < h2 && (h2 = d2), u2 > l2 && (l2 = u2), d2 > c2 && (c2 = d2);
          p2 = Math.max(l2 - a2, c2 - h2), p2 = 0 !== p2 ? 32767 / p2 : 0;
        }
        return Fh(n2, o2, s2, a2, h2, p2, 0), o2;
      };
      rl = class _rl {
        static area(t2) {
          const e2 = t2.length;
          let s2 = 0;
          for (let i2 = e2 - 1, r2 = 0; r2 < e2; i2 = r2++) s2 += t2[i2].x * t2[r2].y - t2[r2].x * t2[i2].y;
          return 0.5 * s2;
        }
        static isClockWise(t2) {
          return _rl.area(t2) < 0;
        }
        static triangulateShape(t2, e2) {
          const s2 = [], i2 = [], r2 = [];
          nl(t2), ol(s2, t2);
          let n2 = t2.length;
          e2.forEach(nl);
          for (let t3 = 0; t3 < e2.length; t3++) i2.push(n2), n2 += e2[t3].length, ol(s2, e2[t3]);
          const o2 = Eh(s2, i2);
          for (let t3 = 0; t3 < o2.length; t3 += 3) r2.push(o2.slice(t3, t3 + 3));
          return r2;
        }
      };
      al = class _al extends zn {
        constructor(t2 = new Rh([new Zs(0.5, 0.5), new Zs(-0.5, 0.5), new Zs(-0.5, -0.5), new Zs(0.5, -0.5)]), e2 = {}) {
          super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t2, options: e2 }, t2 = Array.isArray(t2) ? t2 : [t2];
          const s2 = this, i2 = [], r2 = [];
          for (let e3 = 0, s3 = t2.length; e3 < s3; e3++) {
            n2(t2[e3]);
          }
          function n2(t3) {
            const n3 = [], o2 = void 0 !== e2.curveSegments ? e2.curveSegments : 12, a2 = void 0 !== e2.steps ? e2.steps : 1, h2 = void 0 !== e2.depth ? e2.depth : 1;
            let l2 = void 0 === e2.bevelEnabled || e2.bevelEnabled, c2 = void 0 !== e2.bevelThickness ? e2.bevelThickness : 0.2, u2 = void 0 !== e2.bevelSize ? e2.bevelSize : c2 - 0.1, d2 = void 0 !== e2.bevelOffset ? e2.bevelOffset : 0, p2 = void 0 !== e2.bevelSegments ? e2.bevelSegments : 3;
            const m2 = e2.extrudePath, y2 = void 0 !== e2.UVGenerator ? e2.UVGenerator : hl;
            let f2, g2, x2, b2, v2, w2 = false;
            m2 && (f2 = m2.getSpacedPoints(a2), w2 = true, l2 = false, g2 = m2.computeFrenetFrames(a2, false), x2 = new Ii(), b2 = new Ii(), v2 = new Ii()), l2 || (p2 = 0, c2 = 0, u2 = 0, d2 = 0);
            const M2 = t3.extractPoints(o2);
            let S2 = M2.shape;
            const _2 = M2.holes;
            if (!rl.isClockWise(S2)) {
              S2 = S2.reverse();
              for (let t4 = 0, e3 = _2.length; t4 < e3; t4++) {
                const e4 = _2[t4];
                rl.isClockWise(e4) && (_2[t4] = e4.reverse());
              }
            }
            const A2 = rl.triangulateShape(S2, _2), T2 = S2;
            for (let t4 = 0, e3 = _2.length; t4 < e3; t4++) {
              const e4 = _2[t4];
              S2 = S2.concat(e4);
            }
            function z2(t4, e3, s3) {
              return e3 || console.error("THREE.ExtrudeGeometry: vec does not exist"), t4.clone().addScaledVector(e3, s3);
            }
            const C2 = S2.length, I2 = A2.length;
            function B2(t4, e3, s3) {
              let i3, r3, n4;
              const o3 = t4.x - e3.x, a3 = t4.y - e3.y, h3 = s3.x - t4.x, l3 = s3.y - t4.y, c3 = o3 * o3 + a3 * a3, u3 = o3 * l3 - a3 * h3;
              if (Math.abs(u3) > Number.EPSILON) {
                const u4 = Math.sqrt(c3), d3 = Math.sqrt(h3 * h3 + l3 * l3), p3 = e3.x - a3 / u4, m3 = e3.y + o3 / u4, y3 = ((s3.x - l3 / d3 - p3) * l3 - (s3.y + h3 / d3 - m3) * h3) / (o3 * l3 - a3 * h3);
                i3 = p3 + o3 * y3 - t4.x, r3 = m3 + a3 * y3 - t4.y;
                const f3 = i3 * i3 + r3 * r3;
                if (f3 <= 2) return new Zs(i3, r3);
                n4 = Math.sqrt(f3 / 2);
              } else {
                let t5 = false;
                o3 > Number.EPSILON ? h3 > Number.EPSILON && (t5 = true) : o3 < -Number.EPSILON ? h3 < -Number.EPSILON && (t5 = true) : Math.sign(a3) === Math.sign(l3) && (t5 = true), t5 ? (i3 = -a3, r3 = o3, n4 = Math.sqrt(c3)) : (i3 = o3, r3 = a3, n4 = Math.sqrt(c3 / 2));
              }
              return new Zs(i3 / n4, r3 / n4);
            }
            const k2 = [];
            for (let t4 = 0, e3 = T2.length, s3 = e3 - 1, i3 = t4 + 1; t4 < e3; t4++, s3++, i3++) s3 === e3 && (s3 = 0), i3 === e3 && (i3 = 0), k2[t4] = B2(T2[t4], T2[s3], T2[i3]);
            const R2 = [];
            let E2, P2 = k2.concat();
            for (let t4 = 0, e3 = _2.length; t4 < e3; t4++) {
              const e4 = _2[t4];
              E2 = [];
              for (let t5 = 0, s3 = e4.length, i3 = s3 - 1, r3 = t5 + 1; t5 < s3; t5++, i3++, r3++) i3 === s3 && (i3 = 0), r3 === s3 && (r3 = 0), E2[t5] = B2(e4[t5], e4[i3], e4[r3]);
              R2.push(E2), P2 = P2.concat(E2);
            }
            for (let t4 = 0; t4 < p2; t4++) {
              const e3 = t4 / p2, s3 = c2 * Math.cos(e3 * Math.PI / 2), i3 = u2 * Math.sin(e3 * Math.PI / 2) + d2;
              for (let t5 = 0, e4 = T2.length; t5 < e4; t5++) {
                const e5 = z2(T2[t5], k2[t5], i3);
                N2(e5.x, e5.y, -s3);
              }
              for (let t5 = 0, e4 = _2.length; t5 < e4; t5++) {
                const e5 = _2[t5];
                E2 = R2[t5];
                for (let t6 = 0, r3 = e5.length; t6 < r3; t6++) {
                  const r4 = z2(e5[t6], E2[t6], i3);
                  N2(r4.x, r4.y, -s3);
                }
              }
            }
            const O2 = u2 + d2;
            for (let t4 = 0; t4 < C2; t4++) {
              const e3 = l2 ? z2(S2[t4], P2[t4], O2) : S2[t4];
              w2 ? (b2.copy(g2.normals[0]).multiplyScalar(e3.x), x2.copy(g2.binormals[0]).multiplyScalar(e3.y), v2.copy(f2[0]).add(b2).add(x2), N2(v2.x, v2.y, v2.z)) : N2(e3.x, e3.y, 0);
            }
            for (let t4 = 1; t4 <= a2; t4++) for (let e3 = 0; e3 < C2; e3++) {
              const s3 = l2 ? z2(S2[e3], P2[e3], O2) : S2[e3];
              w2 ? (b2.copy(g2.normals[t4]).multiplyScalar(s3.x), x2.copy(g2.binormals[t4]).multiplyScalar(s3.y), v2.copy(f2[t4]).add(b2).add(x2), N2(v2.x, v2.y, v2.z)) : N2(s3.x, s3.y, h2 / a2 * t4);
            }
            for (let t4 = p2 - 1; t4 >= 0; t4--) {
              const e3 = t4 / p2, s3 = c2 * Math.cos(e3 * Math.PI / 2), i3 = u2 * Math.sin(e3 * Math.PI / 2) + d2;
              for (let t5 = 0, e4 = T2.length; t5 < e4; t5++) {
                const e5 = z2(T2[t5], k2[t5], i3);
                N2(e5.x, e5.y, h2 + s3);
              }
              for (let t5 = 0, e4 = _2.length; t5 < e4; t5++) {
                const e5 = _2[t5];
                E2 = R2[t5];
                for (let t6 = 0, r3 = e5.length; t6 < r3; t6++) {
                  const r4 = z2(e5[t6], E2[t6], i3);
                  w2 ? N2(r4.x, r4.y + f2[a2 - 1].y, f2[a2 - 1].x + s3) : N2(r4.x, r4.y, h2 + s3);
                }
              }
            }
            function F2(t4, e3) {
              let s3 = t4.length;
              for (; --s3 >= 0; ) {
                const i3 = s3;
                let r3 = s3 - 1;
                r3 < 0 && (r3 = t4.length - 1);
                for (let t5 = 0, s4 = a2 + 2 * p2; t5 < s4; t5++) {
                  const s5 = C2 * t5, n4 = C2 * (t5 + 1);
                  V2(e3 + i3 + s5, e3 + r3 + s5, e3 + r3 + n4, e3 + i3 + n4);
                }
              }
            }
            function N2(t4, e3, s3) {
              n3.push(t4), n3.push(e3), n3.push(s3);
            }
            function L2(t4, e3, r3) {
              W2(t4), W2(e3), W2(r3);
              const n4 = i2.length / 3, o3 = y2.generateTopUV(s2, i2, n4 - 3, n4 - 2, n4 - 1);
              j2(o3[0]), j2(o3[1]), j2(o3[2]);
            }
            function V2(t4, e3, r3, n4) {
              W2(t4), W2(e3), W2(n4), W2(e3), W2(r3), W2(n4);
              const o3 = i2.length / 3, a3 = y2.generateSideWallUV(s2, i2, o3 - 6, o3 - 3, o3 - 2, o3 - 1);
              j2(a3[0]), j2(a3[1]), j2(a3[3]), j2(a3[1]), j2(a3[2]), j2(a3[3]);
            }
            function W2(t4) {
              i2.push(n3[3 * t4 + 0]), i2.push(n3[3 * t4 + 1]), i2.push(n3[3 * t4 + 2]);
            }
            function j2(t4) {
              r2.push(t4.x), r2.push(t4.y);
            }
            !(function() {
              const t4 = i2.length / 3;
              if (l2) {
                let t5 = 0, e3 = C2 * t5;
                for (let t6 = 0; t6 < I2; t6++) {
                  const s3 = A2[t6];
                  L2(s3[2] + e3, s3[1] + e3, s3[0] + e3);
                }
                t5 = a2 + 2 * p2, e3 = C2 * t5;
                for (let t6 = 0; t6 < I2; t6++) {
                  const s3 = A2[t6];
                  L2(s3[0] + e3, s3[1] + e3, s3[2] + e3);
                }
              } else {
                for (let t5 = 0; t5 < I2; t5++) {
                  const e3 = A2[t5];
                  L2(e3[2], e3[1], e3[0]);
                }
                for (let t5 = 0; t5 < I2; t5++) {
                  const e3 = A2[t5];
                  L2(e3[0] + C2 * a2, e3[1] + C2 * a2, e3[2] + C2 * a2);
                }
              }
              s2.addGroup(t4, i2.length / 3 - t4, 0);
            })(), (function() {
              const t4 = i2.length / 3;
              let e3 = 0;
              F2(T2, e3), e3 += T2.length;
              for (let t5 = 0, s3 = _2.length; t5 < s3; t5++) {
                const s4 = _2[t5];
                F2(s4, e3), e3 += s4.length;
              }
              s2.addGroup(t4, i2.length / 3 - t4, 1);
            })();
          }
          this.setAttribute("position", new bn(i2, 3)), this.setAttribute("uv", new bn(r2, 2)), this.computeVertexNormals();
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return (function(t3, e2, s2) {
            if (s2.shapes = [], Array.isArray(t3)) for (let e3 = 0, i2 = t3.length; e3 < i2; e3++) {
              const i3 = t3[e3];
              s2.shapes.push(i3.uuid);
            }
            else s2.shapes.push(t3.uuid);
            s2.options = Object.assign({}, e2), void 0 !== e2.extrudePath && (s2.options.extrudePath = e2.extrudePath.toJSON());
            return s2;
          })(this.parameters.shapes, this.parameters.options, t2);
        }
        static fromJSON(t2, e2) {
          const s2 = [];
          for (let i3 = 0, r2 = t2.shapes.length; i3 < r2; i3++) {
            const r3 = e2[t2.shapes[i3]];
            s2.push(r3);
          }
          const i2 = t2.options.extrudePath;
          return void 0 !== i2 && (t2.options.extrudePath = new gh[i2.type]().fromJSON(i2)), new _al(s2, t2.options);
        }
      };
      hl = { generateTopUV: function(t2, e2, s2, i2, r2) {
        const n2 = e2[3 * s2], o2 = e2[3 * s2 + 1], a2 = e2[3 * i2], h2 = e2[3 * i2 + 1], l2 = e2[3 * r2], c2 = e2[3 * r2 + 1];
        return [new Zs(n2, o2), new Zs(a2, h2), new Zs(l2, c2)];
      }, generateSideWallUV: function(t2, e2, s2, i2, r2, n2) {
        const o2 = e2[3 * s2], a2 = e2[3 * s2 + 1], h2 = e2[3 * s2 + 2], l2 = e2[3 * i2], c2 = e2[3 * i2 + 1], u2 = e2[3 * i2 + 2], d2 = e2[3 * r2], p2 = e2[3 * r2 + 1], m2 = e2[3 * r2 + 2], y2 = e2[3 * n2], f2 = e2[3 * n2 + 1], g2 = e2[3 * n2 + 2];
        return Math.abs(a2 - c2) < Math.abs(o2 - l2) ? [new Zs(o2, 1 - h2), new Zs(l2, 1 - u2), new Zs(d2, 1 - m2), new Zs(y2, 1 - g2)] : [new Zs(a2, 1 - h2), new Zs(c2, 1 - u2), new Zs(p2, 1 - m2), new Zs(f2, 1 - g2)];
      } };
      ll = class _ll extends Ah {
        constructor(t2 = 1, e2 = 0) {
          const s2 = (1 + Math.sqrt(5)) / 2;
          super([-1, s2, 0, 1, s2, 0, -1, -s2, 0, 1, -s2, 0, 0, -1, s2, 0, 1, s2, 0, -1, -s2, 0, 1, -s2, s2, 0, -1, s2, 0, 1, -s2, 0, -1, -s2, 0, 1], [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1], t2, e2), this.type = "IcosahedronGeometry", this.parameters = { radius: t2, detail: e2 };
        }
        static fromJSON(t2) {
          return new _ll(t2.radius, t2.detail);
        }
      };
      cl = class _cl extends Ah {
        constructor(t2 = 1, e2 = 0) {
          super([1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2], t2, e2), this.type = "OctahedronGeometry", this.parameters = { radius: t2, detail: e2 };
        }
        static fromJSON(t2) {
          return new _cl(t2.radius, t2.detail);
        }
      };
      ul = class _ul extends zn {
        constructor(t2 = 1, e2 = 1, s2 = 1, i2 = 1) {
          super(), this.type = "PlaneGeometry", this.parameters = { width: t2, height: e2, widthSegments: s2, heightSegments: i2 };
          const r2 = t2 / 2, n2 = e2 / 2, o2 = Math.floor(s2), a2 = Math.floor(i2), h2 = o2 + 1, l2 = a2 + 1, c2 = t2 / o2, u2 = e2 / a2, d2 = [], p2 = [], m2 = [], y2 = [];
          for (let t3 = 0; t3 < l2; t3++) {
            const e3 = t3 * u2 - n2;
            for (let s3 = 0; s3 < h2; s3++) {
              const i3 = s3 * c2 - r2;
              p2.push(i3, -e3, 0), m2.push(0, 0, 1), y2.push(s3 / o2), y2.push(1 - t3 / a2);
            }
          }
          for (let t3 = 0; t3 < a2; t3++) for (let e3 = 0; e3 < o2; e3++) {
            const s3 = e3 + h2 * t3, i3 = e3 + h2 * (t3 + 1), r3 = e3 + 1 + h2 * (t3 + 1), n3 = e3 + 1 + h2 * t3;
            d2.push(s3, i3, n3), d2.push(i3, r3, n3);
          }
          this.setIndex(d2), this.setAttribute("position", new bn(p2, 3)), this.setAttribute("normal", new bn(m2, 3)), this.setAttribute("uv", new bn(y2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _ul(t2.width, t2.height, t2.widthSegments, t2.heightSegments);
        }
      };
      dl = class _dl extends zn {
        constructor(t2 = 0.5, e2 = 1, s2 = 32, i2 = 1, r2 = 0, n2 = 2 * Math.PI) {
          super(), this.type = "RingGeometry", this.parameters = { innerRadius: t2, outerRadius: e2, thetaSegments: s2, phiSegments: i2, thetaStart: r2, thetaLength: n2 }, s2 = Math.max(3, s2);
          const o2 = [], a2 = [], h2 = [], l2 = [];
          let c2 = t2;
          const u2 = (e2 - t2) / (i2 = Math.max(1, i2)), d2 = new Ii(), p2 = new Zs();
          for (let t3 = 0; t3 <= i2; t3++) {
            for (let t4 = 0; t4 <= s2; t4++) {
              const i3 = r2 + t4 / s2 * n2;
              d2.x = c2 * Math.cos(i3), d2.y = c2 * Math.sin(i3), a2.push(d2.x, d2.y, d2.z), h2.push(0, 0, 1), p2.x = (d2.x / e2 + 1) / 2, p2.y = (d2.y / e2 + 1) / 2, l2.push(p2.x, p2.y);
            }
            c2 += u2;
          }
          for (let t3 = 0; t3 < i2; t3++) {
            const e3 = t3 * (s2 + 1);
            for (let t4 = 0; t4 < s2; t4++) {
              const i3 = t4 + e3, r3 = i3, n3 = i3 + s2 + 1, a3 = i3 + s2 + 2, h3 = i3 + 1;
              o2.push(r3, n3, h3), o2.push(n3, a3, h3);
            }
          }
          this.setIndex(o2), this.setAttribute("position", new bn(a2, 3)), this.setAttribute("normal", new bn(h2, 3)), this.setAttribute("uv", new bn(l2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _dl(t2.innerRadius, t2.outerRadius, t2.thetaSegments, t2.phiSegments, t2.thetaStart, t2.thetaLength);
        }
      };
      pl = class _pl extends zn {
        constructor(t2 = new Rh([new Zs(0, 0.5), new Zs(-0.5, -0.5), new Zs(0.5, -0.5)]), e2 = 12) {
          super(), this.type = "ShapeGeometry", this.parameters = { shapes: t2, curveSegments: e2 };
          const s2 = [], i2 = [], r2 = [], n2 = [];
          let o2 = 0, a2 = 0;
          if (false === Array.isArray(t2)) h2(t2);
          else for (let e3 = 0; e3 < t2.length; e3++) h2(t2[e3]), this.addGroup(o2, a2, e3), o2 += a2, a2 = 0;
          function h2(t3) {
            const o3 = i2.length / 3, h3 = t3.extractPoints(e2);
            let l2 = h3.shape;
            const c2 = h3.holes;
            false === rl.isClockWise(l2) && (l2 = l2.reverse());
            for (let t4 = 0, e3 = c2.length; t4 < e3; t4++) {
              const e4 = c2[t4];
              true === rl.isClockWise(e4) && (c2[t4] = e4.reverse());
            }
            const u2 = rl.triangulateShape(l2, c2);
            for (let t4 = 0, e3 = c2.length; t4 < e3; t4++) {
              const e4 = c2[t4];
              l2 = l2.concat(e4);
            }
            for (let t4 = 0, e3 = l2.length; t4 < e3; t4++) {
              const e4 = l2[t4];
              i2.push(e4.x, e4.y, 0), r2.push(0, 0, 1), n2.push(e4.x, e4.y);
            }
            for (let t4 = 0, e3 = u2.length; t4 < e3; t4++) {
              const e4 = u2[t4], i3 = e4[0] + o3, r3 = e4[1] + o3, n3 = e4[2] + o3;
              s2.push(i3, r3, n3), a2 += 3;
            }
          }
          this.setIndex(s2), this.setAttribute("position", new bn(i2, 3)), this.setAttribute("normal", new bn(r2, 3)), this.setAttribute("uv", new bn(n2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return (function(t3, e2) {
            if (e2.shapes = [], Array.isArray(t3)) for (let s2 = 0, i2 = t3.length; s2 < i2; s2++) {
              const i3 = t3[s2];
              e2.shapes.push(i3.uuid);
            }
            else e2.shapes.push(t3.uuid);
            return e2;
          })(this.parameters.shapes, t2);
        }
        static fromJSON(t2, e2) {
          const s2 = [];
          for (let i2 = 0, r2 = t2.shapes.length; i2 < r2; i2++) {
            const r3 = e2[t2.shapes[i2]];
            s2.push(r3);
          }
          return new _pl(s2, t2.curveSegments);
        }
      };
      ml = class _ml extends zn {
        constructor(t2 = 1, e2 = 32, s2 = 16, i2 = 0, r2 = 2 * Math.PI, n2 = 0, o2 = Math.PI) {
          super(), this.type = "SphereGeometry", this.parameters = { radius: t2, widthSegments: e2, heightSegments: s2, phiStart: i2, phiLength: r2, thetaStart: n2, thetaLength: o2 }, e2 = Math.max(3, Math.floor(e2)), s2 = Math.max(2, Math.floor(s2));
          const a2 = Math.min(n2 + o2, Math.PI);
          let h2 = 0;
          const l2 = [], c2 = new Ii(), u2 = new Ii(), d2 = [], p2 = [], m2 = [], y2 = [];
          for (let d3 = 0; d3 <= s2; d3++) {
            const f2 = [], g2 = d3 / s2;
            let x2 = 0;
            0 === d3 && 0 === n2 ? x2 = 0.5 / e2 : d3 === s2 && a2 === Math.PI && (x2 = -0.5 / e2);
            for (let s3 = 0; s3 <= e2; s3++) {
              const a3 = s3 / e2;
              c2.x = -t2 * Math.cos(i2 + a3 * r2) * Math.sin(n2 + g2 * o2), c2.y = t2 * Math.cos(n2 + g2 * o2), c2.z = t2 * Math.sin(i2 + a3 * r2) * Math.sin(n2 + g2 * o2), p2.push(c2.x, c2.y, c2.z), u2.copy(c2).normalize(), m2.push(u2.x, u2.y, u2.z), y2.push(a3 + x2, 1 - g2), f2.push(h2++);
            }
            l2.push(f2);
          }
          for (let t3 = 0; t3 < s2; t3++) for (let i3 = 0; i3 < e2; i3++) {
            const e3 = l2[t3][i3 + 1], r3 = l2[t3][i3], o3 = l2[t3 + 1][i3], h3 = l2[t3 + 1][i3 + 1];
            (0 !== t3 || n2 > 0) && d2.push(e3, r3, h3), (t3 !== s2 - 1 || a2 < Math.PI) && d2.push(r3, o3, h3);
          }
          this.setIndex(d2), this.setAttribute("position", new bn(p2, 3)), this.setAttribute("normal", new bn(m2, 3)), this.setAttribute("uv", new bn(y2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _ml(t2.radius, t2.widthSegments, t2.heightSegments, t2.phiStart, t2.phiLength, t2.thetaStart, t2.thetaLength);
        }
      };
      yl = class _yl extends Ah {
        constructor(t2 = 1, e2 = 0) {
          super([1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1], [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1], t2, e2), this.type = "TetrahedronGeometry", this.parameters = { radius: t2, detail: e2 };
        }
        static fromJSON(t2) {
          return new _yl(t2.radius, t2.detail);
        }
      };
      fl = class _fl extends zn {
        constructor(t2 = 1, e2 = 0.4, s2 = 12, i2 = 48, r2 = 2 * Math.PI) {
          super(), this.type = "TorusGeometry", this.parameters = { radius: t2, tube: e2, radialSegments: s2, tubularSegments: i2, arc: r2 }, s2 = Math.floor(s2), i2 = Math.floor(i2);
          const n2 = [], o2 = [], a2 = [], h2 = [], l2 = new Ii(), c2 = new Ii(), u2 = new Ii();
          for (let n3 = 0; n3 <= s2; n3++) for (let d2 = 0; d2 <= i2; d2++) {
            const p2 = d2 / i2 * r2, m2 = n3 / s2 * Math.PI * 2;
            c2.x = (t2 + e2 * Math.cos(m2)) * Math.cos(p2), c2.y = (t2 + e2 * Math.cos(m2)) * Math.sin(p2), c2.z = e2 * Math.sin(m2), o2.push(c2.x, c2.y, c2.z), l2.x = t2 * Math.cos(p2), l2.y = t2 * Math.sin(p2), u2.subVectors(c2, l2).normalize(), a2.push(u2.x, u2.y, u2.z), h2.push(d2 / i2), h2.push(n3 / s2);
          }
          for (let t3 = 1; t3 <= s2; t3++) for (let e3 = 1; e3 <= i2; e3++) {
            const s3 = (i2 + 1) * t3 + e3 - 1, r3 = (i2 + 1) * (t3 - 1) + e3 - 1, o3 = (i2 + 1) * (t3 - 1) + e3, a3 = (i2 + 1) * t3 + e3;
            n2.push(s3, r3, a3), n2.push(r3, o3, a3);
          }
          this.setIndex(n2), this.setAttribute("position", new bn(o2, 3)), this.setAttribute("normal", new bn(a2, 3)), this.setAttribute("uv", new bn(h2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _fl(t2.radius, t2.tube, t2.radialSegments, t2.tubularSegments, t2.arc);
        }
      };
      gl = class _gl extends zn {
        constructor(t2 = 1, e2 = 0.4, s2 = 64, i2 = 8, r2 = 2, n2 = 3) {
          super(), this.type = "TorusKnotGeometry", this.parameters = { radius: t2, tube: e2, tubularSegments: s2, radialSegments: i2, p: r2, q: n2 }, s2 = Math.floor(s2), i2 = Math.floor(i2);
          const o2 = [], a2 = [], h2 = [], l2 = [], c2 = new Ii(), u2 = new Ii(), d2 = new Ii(), p2 = new Ii(), m2 = new Ii(), y2 = new Ii(), f2 = new Ii();
          for (let o3 = 0; o3 <= s2; ++o3) {
            const x2 = o3 / s2 * r2 * Math.PI * 2;
            g2(x2, r2, n2, t2, d2), g2(x2 + 0.01, r2, n2, t2, p2), y2.subVectors(p2, d2), f2.addVectors(p2, d2), m2.crossVectors(y2, f2), f2.crossVectors(m2, y2), m2.normalize(), f2.normalize();
            for (let t3 = 0; t3 <= i2; ++t3) {
              const r3 = t3 / i2 * Math.PI * 2, n3 = -e2 * Math.cos(r3), p3 = e2 * Math.sin(r3);
              c2.x = d2.x + (n3 * f2.x + p3 * m2.x), c2.y = d2.y + (n3 * f2.y + p3 * m2.y), c2.z = d2.z + (n3 * f2.z + p3 * m2.z), a2.push(c2.x, c2.y, c2.z), u2.subVectors(c2, d2).normalize(), h2.push(u2.x, u2.y, u2.z), l2.push(o3 / s2), l2.push(t3 / i2);
            }
          }
          for (let t3 = 1; t3 <= s2; t3++) for (let e3 = 1; e3 <= i2; e3++) {
            const s3 = (i2 + 1) * (t3 - 1) + (e3 - 1), r3 = (i2 + 1) * t3 + (e3 - 1), n3 = (i2 + 1) * t3 + e3, a3 = (i2 + 1) * (t3 - 1) + e3;
            o2.push(s3, r3, a3), o2.push(r3, n3, a3);
          }
          function g2(t3, e3, s3, i3, r3) {
            const n3 = Math.cos(t3), o3 = Math.sin(t3), a3 = s3 / e3 * t3, h3 = Math.cos(a3);
            r3.x = i3 * (2 + h3) * 0.5 * n3, r3.y = i3 * (2 + h3) * o3 * 0.5, r3.z = i3 * Math.sin(a3) * 0.5;
          }
          this.setIndex(o2), this.setAttribute("position", new bn(a2, 3)), this.setAttribute("normal", new bn(h2, 3)), this.setAttribute("uv", new bn(l2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        static fromJSON(t2) {
          return new _gl(t2.radius, t2.tube, t2.tubularSegments, t2.radialSegments, t2.p, t2.q);
        }
      };
      xl = class _xl extends zn {
        constructor(t2 = new yh(new Ii(-1, -1, 0), new Ii(-1, 1, 0), new Ii(1, 1, 0)), e2 = 64, s2 = 1, i2 = 8, r2 = false) {
          super(), this.type = "TubeGeometry", this.parameters = { path: t2, tubularSegments: e2, radius: s2, radialSegments: i2, closed: r2 };
          const n2 = t2.computeFrenetFrames(e2, r2);
          this.tangents = n2.tangents, this.normals = n2.normals, this.binormals = n2.binormals;
          const o2 = new Ii(), a2 = new Ii(), h2 = new Zs();
          let l2 = new Ii();
          const c2 = [], u2 = [], d2 = [], p2 = [];
          function m2(r3) {
            l2 = t2.getPointAt(r3 / e2, l2);
            const h3 = n2.normals[r3], d3 = n2.binormals[r3];
            for (let t3 = 0; t3 <= i2; t3++) {
              const e3 = t3 / i2 * Math.PI * 2, r4 = Math.sin(e3), n3 = -Math.cos(e3);
              a2.x = n3 * h3.x + r4 * d3.x, a2.y = n3 * h3.y + r4 * d3.y, a2.z = n3 * h3.z + r4 * d3.z, a2.normalize(), u2.push(a2.x, a2.y, a2.z), o2.x = l2.x + s2 * a2.x, o2.y = l2.y + s2 * a2.y, o2.z = l2.z + s2 * a2.z, c2.push(o2.x, o2.y, o2.z);
            }
          }
          !(function() {
            for (let t3 = 0; t3 < e2; t3++) m2(t3);
            m2(false === r2 ? e2 : 0), (function() {
              for (let t3 = 0; t3 <= e2; t3++) for (let s3 = 0; s3 <= i2; s3++) h2.x = t3 / e2, h2.y = s3 / i2, d2.push(h2.x, h2.y);
            })(), (function() {
              for (let t3 = 1; t3 <= e2; t3++) for (let e3 = 1; e3 <= i2; e3++) {
                const s3 = (i2 + 1) * (t3 - 1) + (e3 - 1), r3 = (i2 + 1) * t3 + (e3 - 1), n3 = (i2 + 1) * t3 + e3, o3 = (i2 + 1) * (t3 - 1) + e3;
                p2.push(s3, r3, o3), p2.push(r3, n3, o3);
              }
            })();
          })(), this.setIndex(p2), this.setAttribute("position", new bn(c2, 3)), this.setAttribute("normal", new bn(u2, 3)), this.setAttribute("uv", new bn(d2, 2));
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
        toJSON() {
          const t2 = super.toJSON();
          return t2.path = this.parameters.path.toJSON(), t2;
        }
        static fromJSON(t2) {
          return new _xl(new gh[t2.path.type]().fromJSON(t2.path), t2.tubularSegments, t2.radius, t2.radialSegments, t2.closed);
        }
      };
      bl = class extends zn {
        constructor(t2 = null) {
          if (super(), this.type = "WireframeGeometry", this.parameters = { geometry: t2 }, null !== t2) {
            const e2 = [], s2 = /* @__PURE__ */ new Set(), i2 = new Ii(), r2 = new Ii();
            if (null !== t2.index) {
              const n2 = t2.attributes.position, o2 = t2.index;
              let a2 = t2.groups;
              0 === a2.length && (a2 = [{ start: 0, count: o2.count, materialIndex: 0 }]);
              for (let t3 = 0, h2 = a2.length; t3 < h2; ++t3) {
                const h3 = a2[t3], l2 = h3.start;
                for (let t4 = l2, a3 = l2 + h3.count; t4 < a3; t4 += 3) for (let a4 = 0; a4 < 3; a4++) {
                  const h4 = o2.getX(t4 + a4), l3 = o2.getX(t4 + (a4 + 1) % 3);
                  i2.fromBufferAttribute(n2, h4), r2.fromBufferAttribute(n2, l3), true === vl(i2, r2, s2) && (e2.push(i2.x, i2.y, i2.z), e2.push(r2.x, r2.y, r2.z));
                }
              }
            } else {
              const n2 = t2.attributes.position;
              for (let t3 = 0, o2 = n2.count / 3; t3 < o2; t3++) for (let o3 = 0; o3 < 3; o3++) {
                const a2 = 3 * t3 + o3, h2 = 3 * t3 + (o3 + 1) % 3;
                i2.fromBufferAttribute(n2, a2), r2.fromBufferAttribute(n2, h2), true === vl(i2, r2, s2) && (e2.push(i2.x, i2.y, i2.z), e2.push(r2.x, r2.y, r2.z));
              }
            }
            this.setAttribute("position", new bn(e2, 3));
          }
        }
        copy(t2) {
          return super.copy(t2), this.parameters = Object.assign({}, t2.parameters), this;
        }
      };
      wl = Object.freeze({ __proto__: null, BoxGeometry: jn, CapsuleGeometry: wh, CircleGeometry: Mh, ConeGeometry: _h, CylinderGeometry: Sh, DodecahedronGeometry: Th, EdgesGeometry: kh, ExtrudeGeometry: al, IcosahedronGeometry: ll, LatheGeometry: vh, OctahedronGeometry: cl, PlaneGeometry: ul, PolyhedronGeometry: Ah, RingGeometry: dl, ShapeGeometry: pl, SphereGeometry: ml, TetrahedronGeometry: yl, TorusGeometry: fl, TorusKnotGeometry: gl, TubeGeometry: xl, WireframeGeometry: bl });
      _l = class extends tn {
        constructor(t2) {
          super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new $r(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new $r(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Zs(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new yr(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t2);
        }
        copy(t2) {
          return super.copy(t2), this.defines = { STANDARD: "" }, this.color.copy(t2.color), this.roughness = t2.roughness, this.metalness = t2.metalness, this.map = t2.map, this.lightMap = t2.lightMap, this.lightMapIntensity = t2.lightMapIntensity, this.aoMap = t2.aoMap, this.aoMapIntensity = t2.aoMapIntensity, this.emissive.copy(t2.emissive), this.emissiveMap = t2.emissiveMap, this.emissiveIntensity = t2.emissiveIntensity, this.bumpMap = t2.bumpMap, this.bumpScale = t2.bumpScale, this.normalMap = t2.normalMap, this.normalMapType = t2.normalMapType, this.normalScale.copy(t2.normalScale), this.displacementMap = t2.displacementMap, this.displacementScale = t2.displacementScale, this.displacementBias = t2.displacementBias, this.roughnessMap = t2.roughnessMap, this.metalnessMap = t2.metalnessMap, this.alphaMap = t2.alphaMap, this.envMap = t2.envMap, this.envMapRotation.copy(t2.envMapRotation), this.envMapIntensity = t2.envMapIntensity, this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this.wireframeLinecap = t2.wireframeLinecap, this.wireframeLinejoin = t2.wireframeLinejoin, this.flatShading = t2.flatShading, this.fog = t2.fog, this;
        }
      };
      Al = class extends _l {
        constructor(t2) {
          super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new Zs(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", { get: function() {
            return Ds(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
          }, set: function(t3) {
            this.ior = (1 + 0.4 * t3) / (1 - 0.4 * t3);
          } }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new $r(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new $r(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new $r(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t2);
        }
        get anisotropy() {
          return this._anisotropy;
        }
        set anisotropy(t2) {
          this._anisotropy > 0 != t2 > 0 && this.version++, this._anisotropy = t2;
        }
        get clearcoat() {
          return this._clearcoat;
        }
        set clearcoat(t2) {
          this._clearcoat > 0 != t2 > 0 && this.version++, this._clearcoat = t2;
        }
        get iridescence() {
          return this._iridescence;
        }
        set iridescence(t2) {
          this._iridescence > 0 != t2 > 0 && this.version++, this._iridescence = t2;
        }
        get dispersion() {
          return this._dispersion;
        }
        set dispersion(t2) {
          this._dispersion > 0 != t2 > 0 && this.version++, this._dispersion = t2;
        }
        get sheen() {
          return this._sheen;
        }
        set sheen(t2) {
          this._sheen > 0 != t2 > 0 && this.version++, this._sheen = t2;
        }
        get transmission() {
          return this._transmission;
        }
        set transmission(t2) {
          this._transmission > 0 != t2 > 0 && this.version++, this._transmission = t2;
        }
        copy(t2) {
          return super.copy(t2), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = t2.anisotropy, this.anisotropyRotation = t2.anisotropyRotation, this.anisotropyMap = t2.anisotropyMap, this.clearcoat = t2.clearcoat, this.clearcoatMap = t2.clearcoatMap, this.clearcoatRoughness = t2.clearcoatRoughness, this.clearcoatRoughnessMap = t2.clearcoatRoughnessMap, this.clearcoatNormalMap = t2.clearcoatNormalMap, this.clearcoatNormalScale.copy(t2.clearcoatNormalScale), this.dispersion = t2.dispersion, this.ior = t2.ior, this.iridescence = t2.iridescence, this.iridescenceMap = t2.iridescenceMap, this.iridescenceIOR = t2.iridescenceIOR, this.iridescenceThicknessRange = [...t2.iridescenceThicknessRange], this.iridescenceThicknessMap = t2.iridescenceThicknessMap, this.sheen = t2.sheen, this.sheenColor.copy(t2.sheenColor), this.sheenColorMap = t2.sheenColorMap, this.sheenRoughness = t2.sheenRoughness, this.sheenRoughnessMap = t2.sheenRoughnessMap, this.transmission = t2.transmission, this.transmissionMap = t2.transmissionMap, this.thickness = t2.thickness, this.thicknessMap = t2.thicknessMap, this.attenuationDistance = t2.attenuationDistance, this.attenuationColor.copy(t2.attenuationColor), this.specularIntensity = t2.specularIntensity, this.specularIntensityMap = t2.specularIntensityMap, this.specularColor.copy(t2.specularColor), this.specularColorMap = t2.specularColorMap, this;
        }
      };
      Bl = class extends tn {
        constructor(t2) {
          super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t2);
        }
        copy(t2) {
          return super.copy(t2), this.depthPacking = t2.depthPacking, this.map = t2.map, this.alphaMap = t2.alphaMap, this.displacementMap = t2.displacementMap, this.displacementScale = t2.displacementScale, this.displacementBias = t2.displacementBias, this.wireframe = t2.wireframe, this.wireframeLinewidth = t2.wireframeLinewidth, this;
        }
      };
      kl = class extends tn {
        constructor(t2) {
          super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t2);
        }
        copy(t2) {
          return super.copy(t2), this.map = t2.map, this.alphaMap = t2.alphaMap, this.displacementMap = t2.displacementMap, this.displacementScale = t2.displacementScale, this.displacementBias = t2.displacementBias, this;
        }
      };
      Wl = class {
        constructor(t2, e2, s2, i2) {
          this.parameterPositions = t2, this._cachedIndex = 0, this.resultBuffer = void 0 !== i2 ? i2 : new e2.constructor(s2), this.sampleValues = e2, this.valueSize = s2, this.settings = null, this.DefaultSettings_ = {};
        }
        evaluate(t2) {
          const e2 = this.parameterPositions;
          let s2 = this._cachedIndex, i2 = e2[s2], r2 = e2[s2 - 1];
          t: {
            e: {
              let n2;
              s: {
                i: if (!(t2 < i2)) {
                  for (let n3 = s2 + 2; ; ) {
                    if (void 0 === i2) {
                      if (t2 < r2) break i;
                      return s2 = e2.length, this._cachedIndex = s2, this.copySampleValue_(s2 - 1);
                    }
                    if (s2 === n3) break;
                    if (r2 = i2, i2 = e2[++s2], t2 < i2) break e;
                  }
                  n2 = e2.length;
                  break s;
                }
                if (t2 >= r2) break t;
                {
                  const o2 = e2[1];
                  t2 < o2 && (s2 = 2, r2 = o2);
                  for (let n3 = s2 - 2; ; ) {
                    if (void 0 === r2) return this._cachedIndex = 0, this.copySampleValue_(0);
                    if (s2 === n3) break;
                    if (i2 = r2, r2 = e2[--s2 - 1], t2 >= r2) break e;
                  }
                  n2 = s2, s2 = 0;
                }
              }
              for (; s2 < n2; ) {
                const i3 = s2 + n2 >>> 1;
                t2 < e2[i3] ? n2 = i3 : s2 = i3 + 1;
              }
              if (i2 = e2[s2], r2 = e2[s2 - 1], void 0 === r2) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (void 0 === i2) return s2 = e2.length, this._cachedIndex = s2, this.copySampleValue_(s2 - 1);
            }
            this._cachedIndex = s2, this.intervalChanged_(s2, r2, i2);
          }
          return this.interpolate_(s2, r2, t2, i2);
        }
        getSettings_() {
          return this.settings || this.DefaultSettings_;
        }
        copySampleValue_(t2) {
          const e2 = this.resultBuffer, s2 = this.sampleValues, i2 = this.valueSize, r2 = t2 * i2;
          for (let t3 = 0; t3 !== i2; ++t3) e2[t3] = s2[r2 + t3];
          return e2;
        }
        interpolate_() {
          throw new Error("call to abstract method");
        }
        intervalChanged_() {
        }
      };
      jl = class extends Wl {
        constructor(t2, e2, s2, i2) {
          super(t2, e2, s2, i2), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: Oe, endingEnd: Oe };
        }
        intervalChanged_(t2, e2, s2) {
          const i2 = this.parameterPositions;
          let r2 = t2 - 2, n2 = t2 + 1, o2 = i2[r2], a2 = i2[n2];
          if (void 0 === o2) switch (this.getSettings_().endingStart) {
            case Fe:
              r2 = t2, o2 = 2 * e2 - s2;
              break;
            case Ne:
              r2 = i2.length - 2, o2 = e2 + i2[r2] - i2[r2 + 1];
              break;
            default:
              r2 = t2, o2 = s2;
          }
          if (void 0 === a2) switch (this.getSettings_().endingEnd) {
            case Fe:
              n2 = t2, a2 = 2 * s2 - e2;
              break;
            case Ne:
              n2 = 1, a2 = s2 + i2[1] - i2[0];
              break;
            default:
              n2 = t2 - 1, a2 = e2;
          }
          const h2 = 0.5 * (s2 - e2), l2 = this.valueSize;
          this._weightPrev = h2 / (e2 - o2), this._weightNext = h2 / (a2 - s2), this._offsetPrev = r2 * l2, this._offsetNext = n2 * l2;
        }
        interpolate_(t2, e2, s2, i2) {
          const r2 = this.resultBuffer, n2 = this.sampleValues, o2 = this.valueSize, a2 = t2 * o2, h2 = a2 - o2, l2 = this._offsetPrev, c2 = this._offsetNext, u2 = this._weightPrev, d2 = this._weightNext, p2 = (s2 - e2) / (i2 - e2), m2 = p2 * p2, y2 = m2 * p2, f2 = -u2 * y2 + 2 * u2 * m2 - u2 * p2, g2 = (1 + u2) * y2 + (-1.5 - 2 * u2) * m2 + (-0.5 + u2) * p2 + 1, x2 = (-1 - d2) * y2 + (1.5 + d2) * m2 + 0.5 * p2, b2 = d2 * y2 - d2 * m2;
          for (let t3 = 0; t3 !== o2; ++t3) r2[t3] = f2 * n2[l2 + t3] + g2 * n2[h2 + t3] + x2 * n2[a2 + t3] + b2 * n2[c2 + t3];
          return r2;
        }
      };
      Ul = class extends Wl {
        constructor(t2, e2, s2, i2) {
          super(t2, e2, s2, i2);
        }
        interpolate_(t2, e2, s2, i2) {
          const r2 = this.resultBuffer, n2 = this.sampleValues, o2 = this.valueSize, a2 = t2 * o2, h2 = a2 - o2, l2 = (s2 - e2) / (i2 - e2), c2 = 1 - l2;
          for (let t3 = 0; t3 !== o2; ++t3) r2[t3] = n2[h2 + t3] * c2 + n2[a2 + t3] * l2;
          return r2;
        }
      };
      Dl = class extends Wl {
        constructor(t2, e2, s2, i2) {
          super(t2, e2, s2, i2);
        }
        interpolate_(t2) {
          return this.copySampleValue_(t2 - 1);
        }
      };
      Hl = class {
        constructor(t2, e2, s2, i2) {
          if (void 0 === t2) throw new Error("THREE.KeyframeTrack: track name is undefined");
          if (void 0 === e2 || 0 === e2.length) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t2);
          this.name = t2, this.times = Pl(e2, this.TimeBufferType), this.values = Pl(s2, this.ValueBufferType), this.setInterpolation(i2 || this.DefaultInterpolation);
        }
        static toJSON(t2) {
          const e2 = t2.constructor;
          let s2;
          if (e2.toJSON !== this.toJSON) s2 = e2.toJSON(t2);
          else {
            s2 = { name: t2.name, times: Pl(t2.times, Array), values: Pl(t2.values, Array) };
            const e3 = t2.getInterpolation();
            e3 !== t2.DefaultInterpolation && (s2.interpolation = e3);
          }
          return s2.type = t2.ValueTypeName, s2;
        }
        InterpolantFactoryMethodDiscrete(t2) {
          return new Dl(this.times, this.values, this.getValueSize(), t2);
        }
        InterpolantFactoryMethodLinear(t2) {
          return new Ul(this.times, this.values, this.getValueSize(), t2);
        }
        InterpolantFactoryMethodSmooth(t2) {
          return new jl(this.times, this.values, this.getValueSize(), t2);
        }
        setInterpolation(t2) {
          let e2;
          switch (t2) {
            case Re:
              e2 = this.InterpolantFactoryMethodDiscrete;
              break;
            case Ee:
              e2 = this.InterpolantFactoryMethodLinear;
              break;
            case Pe:
              e2 = this.InterpolantFactoryMethodSmooth;
          }
          if (void 0 === e2) {
            const e3 = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
            if (void 0 === this.createInterpolant) {
              if (t2 === this.DefaultInterpolation) throw new Error(e3);
              this.setInterpolation(this.DefaultInterpolation);
            }
            return console.warn("THREE.KeyframeTrack:", e3), this;
          }
          return this.createInterpolant = e2, this;
        }
        getInterpolation() {
          switch (this.createInterpolant) {
            case this.InterpolantFactoryMethodDiscrete:
              return Re;
            case this.InterpolantFactoryMethodLinear:
              return Ee;
            case this.InterpolantFactoryMethodSmooth:
              return Pe;
          }
        }
        getValueSize() {
          return this.values.length / this.times.length;
        }
        shift(t2) {
          if (0 !== t2) {
            const e2 = this.times;
            for (let s2 = 0, i2 = e2.length; s2 !== i2; ++s2) e2[s2] += t2;
          }
          return this;
        }
        scale(t2) {
          if (1 !== t2) {
            const e2 = this.times;
            for (let s2 = 0, i2 = e2.length; s2 !== i2; ++s2) e2[s2] *= t2;
          }
          return this;
        }
        trim(t2, e2) {
          const s2 = this.times, i2 = s2.length;
          let r2 = 0, n2 = i2 - 1;
          for (; r2 !== i2 && s2[r2] < t2; ) ++r2;
          for (; -1 !== n2 && s2[n2] > e2; ) --n2;
          if (++n2, 0 !== r2 || n2 !== i2) {
            r2 >= n2 && (n2 = Math.max(n2, 1), r2 = n2 - 1);
            const t3 = this.getValueSize();
            this.times = s2.slice(r2, n2), this.values = this.values.slice(r2 * t3, n2 * t3);
          }
          return this;
        }
        validate() {
          let t2 = true;
          const e2 = this.getValueSize();
          e2 - Math.floor(e2) != 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t2 = false);
          const s2 = this.times, i2 = this.values, r2 = s2.length;
          0 === r2 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t2 = false);
          let n2 = null;
          for (let e3 = 0; e3 !== r2; e3++) {
            const i3 = s2[e3];
            if ("number" == typeof i3 && isNaN(i3)) {
              console.error("THREE.KeyframeTrack: Time is not a valid number.", this, e3, i3), t2 = false;
              break;
            }
            if (null !== n2 && n2 > i3) {
              console.error("THREE.KeyframeTrack: Out of order keys.", this, e3, i3, n2), t2 = false;
              break;
            }
            n2 = i3;
          }
          if (void 0 !== i2 && Ol(i2)) for (let e3 = 0, s3 = i2.length; e3 !== s3; ++e3) {
            const s4 = i2[e3];
            if (isNaN(s4)) {
              console.error("THREE.KeyframeTrack: Value is not a valid number.", this, e3, s4), t2 = false;
              break;
            }
          }
          return t2;
        }
        optimize() {
          const t2 = this.times.slice(), e2 = this.values.slice(), s2 = this.getValueSize(), i2 = this.getInterpolation() === Pe, r2 = t2.length - 1;
          let n2 = 1;
          for (let o2 = 1; o2 < r2; ++o2) {
            let r3 = false;
            const a2 = t2[o2];
            if (a2 !== t2[o2 + 1] && (1 !== o2 || a2 !== t2[0])) if (i2) r3 = true;
            else {
              const t3 = o2 * s2, i3 = t3 - s2, n3 = t3 + s2;
              for (let o3 = 0; o3 !== s2; ++o3) {
                const s3 = e2[t3 + o3];
                if (s3 !== e2[i3 + o3] || s3 !== e2[n3 + o3]) {
                  r3 = true;
                  break;
                }
              }
            }
            if (r3) {
              if (o2 !== n2) {
                t2[n2] = t2[o2];
                const i3 = o2 * s2, r4 = n2 * s2;
                for (let t3 = 0; t3 !== s2; ++t3) e2[r4 + t3] = e2[i3 + t3];
              }
              ++n2;
            }
          }
          if (r2 > 0) {
            t2[n2] = t2[r2];
            for (let t3 = r2 * s2, i3 = n2 * s2, o2 = 0; o2 !== s2; ++o2) e2[i3 + o2] = e2[t3 + o2];
            ++n2;
          }
          return n2 !== t2.length ? (this.times = t2.slice(0, n2), this.values = e2.slice(0, n2 * s2)) : (this.times = t2, this.values = e2), this;
        }
        clone() {
          const t2 = this.times.slice(), e2 = this.values.slice(), s2 = new (0, this.constructor)(this.name, t2, e2);
          return s2.createInterpolant = this.createInterpolant, s2;
        }
      };
      Hl.prototype.TimeBufferType = Float32Array, Hl.prototype.ValueBufferType = Float32Array, Hl.prototype.DefaultInterpolation = Ee;
      ql = class extends Hl {
        constructor(t2, e2, s2) {
          super(t2, e2, s2);
        }
      };
      ql.prototype.ValueTypeName = "bool", ql.prototype.ValueBufferType = Array, ql.prototype.DefaultInterpolation = Re, ql.prototype.InterpolantFactoryMethodLinear = void 0, ql.prototype.InterpolantFactoryMethodSmooth = void 0;
      Jl = class extends Hl {
      };
      Jl.prototype.ValueTypeName = "color";
      Xl = class extends Hl {
      };
      Xl.prototype.ValueTypeName = "number";
      Yl = class extends Wl {
        constructor(t2, e2, s2, i2) {
          super(t2, e2, s2, i2);
        }
        interpolate_(t2, e2, s2, i2) {
          const r2 = this.resultBuffer, n2 = this.sampleValues, o2 = this.valueSize, a2 = (s2 - e2) / (i2 - e2);
          let h2 = t2 * o2;
          for (let t3 = h2 + o2; h2 !== t3; h2 += 4) Ci.slerpFlat(r2, 0, n2, h2 - o2, n2, h2, a2);
          return r2;
        }
      };
      Zl = class extends Hl {
        InterpolantFactoryMethodLinear(t2) {
          return new Yl(this.times, this.values, this.getValueSize(), t2);
        }
      };
      Zl.prototype.ValueTypeName = "quaternion", Zl.prototype.InterpolantFactoryMethodSmooth = void 0;
      Gl = class extends Hl {
        constructor(t2, e2, s2) {
          super(t2, e2, s2);
        }
      };
      Gl.prototype.ValueTypeName = "string", Gl.prototype.ValueBufferType = Array, Gl.prototype.DefaultInterpolation = Re, Gl.prototype.InterpolantFactoryMethodLinear = void 0, Gl.prototype.InterpolantFactoryMethodSmooth = void 0;
      $l = class extends Hl {
      };
      $l.prototype.ValueTypeName = "vector";
      ec = class {
        constructor(t2, e2, s2) {
          const i2 = this;
          let r2, n2 = false, o2 = 0, a2 = 0;
          const h2 = [];
          this.onStart = void 0, this.onLoad = t2, this.onProgress = e2, this.onError = s2, this.itemStart = function(t3) {
            a2++, false === n2 && void 0 !== i2.onStart && i2.onStart(t3, o2, a2), n2 = true;
          }, this.itemEnd = function(t3) {
            o2++, void 0 !== i2.onProgress && i2.onProgress(t3, o2, a2), o2 === a2 && (n2 = false, void 0 !== i2.onLoad && i2.onLoad());
          }, this.itemError = function(t3) {
            void 0 !== i2.onError && i2.onError(t3);
          }, this.resolveURL = function(t3) {
            return r2 ? r2(t3) : t3;
          }, this.setURLModifier = function(t3) {
            return r2 = t3, this;
          }, this.addHandler = function(t3, e3) {
            return h2.push(t3, e3), this;
          }, this.removeHandler = function(t3) {
            const e3 = h2.indexOf(t3);
            return -1 !== e3 && h2.splice(e3, 2), this;
          }, this.getHandler = function(t3) {
            for (let e3 = 0, s3 = h2.length; e3 < s3; e3 += 2) {
              const s4 = h2[e3], i3 = h2[e3 + 1];
              if (s4.global && (s4.lastIndex = 0), s4.test(t3)) return i3;
            }
            return null;
          };
        }
      };
      sc = new ec();
      ic = class {
        constructor(t2) {
          this.manager = void 0 !== t2 ? t2 : sc, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
        }
        load() {
        }
        loadAsync(t2, e2) {
          const s2 = this;
          return new Promise((function(i2, r2) {
            s2.load(t2, i2, e2, r2);
          }));
        }
        parse() {
        }
        setCrossOrigin(t2) {
          return this.crossOrigin = t2, this;
        }
        setWithCredentials(t2) {
          return this.withCredentials = t2, this;
        }
        setPath(t2) {
          return this.path = t2, this;
        }
        setResourcePath(t2) {
          return this.resourcePath = t2, this;
        }
        setRequestHeader(t2) {
          return this.requestHeader = t2, this;
        }
      };
      ic.DEFAULT_MATERIAL_NAME = "__DEFAULT";
      pc = class extends Rr {
        constructor(t2, e2 = 1) {
          super(), this.isLight = true, this.type = "Light", this.color = new $r(t2), this.intensity = e2;
        }
        dispose() {
        }
        copy(t2, e2) {
          return super.copy(t2, e2), this.color.copy(t2.color), this.intensity = t2.intensity, this;
        }
        toJSON(t2) {
          const e2 = super.toJSON(t2);
          return e2.object.color = this.color.getHex(), e2.object.intensity = this.intensity, void 0 !== this.groundColor && (e2.object.groundColor = this.groundColor.getHex()), void 0 !== this.distance && (e2.object.distance = this.distance), void 0 !== this.angle && (e2.object.angle = this.angle), void 0 !== this.decay && (e2.object.decay = this.decay), void 0 !== this.penumbra && (e2.object.penumbra = this.penumbra), void 0 !== this.shadow && (e2.object.shadow = this.shadow.toJSON()), void 0 !== this.target && (e2.object.target = this.target.uuid), e2;
        }
      };
      mc = class extends pc {
        constructor(t2, e2, s2) {
          super(t2, s2), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(Rr.DEFAULT_UP), this.updateMatrix(), this.groundColor = new $r(e2);
        }
        copy(t2, e2) {
          return super.copy(t2, e2), this.groundColor.copy(t2.groundColor), this;
        }
      };
      yc = new nr();
      fc = new Ii();
      gc = new Ii();
      xc = class {
        constructor(t2) {
          this.camera = t2, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Zs(512, 512), this.map = null, this.mapPass = null, this.matrix = new nr(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new ra(), this._frameExtents = new Zs(1, 1), this._viewportCount = 1, this._viewports = [new wi(0, 0, 1, 1)];
        }
        getViewportCount() {
          return this._viewportCount;
        }
        getFrustum() {
          return this._frustum;
        }
        updateMatrices(t2) {
          const e2 = this.camera, s2 = this.matrix;
          fc.setFromMatrixPosition(t2.matrixWorld), e2.position.copy(fc), gc.setFromMatrixPosition(t2.target.matrixWorld), e2.lookAt(gc), e2.updateMatrixWorld(), yc.multiplyMatrices(e2.projectionMatrix, e2.matrixWorldInverse), this._frustum.setFromProjectionMatrix(yc), s2.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), s2.multiply(yc);
        }
        getViewport(t2) {
          return this._viewports[t2];
        }
        getFrameExtents() {
          return this._frameExtents;
        }
        dispose() {
          this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
        }
        copy(t2) {
          return this.camera = t2.camera.clone(), this.intensity = t2.intensity, this.bias = t2.bias, this.radius = t2.radius, this.mapSize.copy(t2.mapSize), this;
        }
        clone() {
          return new this.constructor().copy(this);
        }
        toJSON() {
          const t2 = {};
          return 1 !== this.intensity && (t2.intensity = this.intensity), 0 !== this.bias && (t2.bias = this.bias), 0 !== this.normalBias && (t2.normalBias = this.normalBias), 1 !== this.radius && (t2.radius = this.radius), 512 === this.mapSize.x && 512 === this.mapSize.y || (t2.mapSize = this.mapSize.toArray()), t2.camera = this.camera.toJSON(false).object, delete t2.camera.matrix, t2;
        }
      };
      wc = new nr();
      Mc = new Ii();
      Sc = new Ii();
      _c = class extends xc {
        constructor() {
          super(new $n(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new Zs(4, 2), this._viewportCount = 6, this._viewports = [new wi(2, 1, 1, 1), new wi(0, 1, 1, 1), new wi(3, 1, 1, 1), new wi(1, 1, 1, 1), new wi(3, 0, 1, 1), new wi(1, 0, 1, 1)], this._cubeDirections = [new Ii(1, 0, 0), new Ii(-1, 0, 0), new Ii(0, 0, 1), new Ii(0, 0, -1), new Ii(0, 1, 0), new Ii(0, -1, 0)], this._cubeUps = [new Ii(0, 1, 0), new Ii(0, 1, 0), new Ii(0, 1, 0), new Ii(0, 1, 0), new Ii(0, 0, 1), new Ii(0, 0, -1)];
        }
        updateMatrices(t2, e2 = 0) {
          const s2 = this.camera, i2 = this.matrix, r2 = t2.distance || s2.far;
          r2 !== s2.far && (s2.far = r2, s2.updateProjectionMatrix()), Mc.setFromMatrixPosition(t2.matrixWorld), s2.position.copy(Mc), Sc.copy(s2.position), Sc.add(this._cubeDirections[e2]), s2.up.copy(this._cubeUps[e2]), s2.lookAt(Sc), s2.updateMatrixWorld(), i2.makeTranslation(-Mc.x, -Mc.y, -Mc.z), wc.multiplyMatrices(s2.projectionMatrix, s2.matrixWorldInverse), this._frustum.setFromProjectionMatrix(wc);
        }
      };
      Ac = class extends pc {
        constructor(t2, e2, s2 = 0, i2 = 2) {
          super(t2, e2), this.isPointLight = true, this.type = "PointLight", this.distance = s2, this.decay = i2, this.shadow = new _c();
        }
        get power() {
          return 4 * this.intensity * Math.PI;
        }
        set power(t2) {
          this.intensity = t2 / (4 * Math.PI);
        }
        dispose() {
          this.shadow.dispose();
        }
        copy(t2, e2) {
          return super.copy(t2, e2), this.distance = t2.distance, this.decay = t2.decay, this.shadow = t2.shadow.clone(), this;
        }
      };
      Tc = class extends Xn {
        constructor(t2 = -1, e2 = 1, s2 = 1, i2 = -1, r2 = 0.1, n2 = 2e3) {
          super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t2, this.right = e2, this.top = s2, this.bottom = i2, this.near = r2, this.far = n2, this.updateProjectionMatrix();
        }
        copy(t2, e2) {
          return super.copy(t2, e2), this.left = t2.left, this.right = t2.right, this.top = t2.top, this.bottom = t2.bottom, this.near = t2.near, this.far = t2.far, this.zoom = t2.zoom, this.view = null === t2.view ? null : Object.assign({}, t2.view), this;
        }
        setViewOffset(t2, e2, s2, i2, r2, n2) {
          null === this.view && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t2, this.view.fullHeight = e2, this.view.offsetX = s2, this.view.offsetY = i2, this.view.width = r2, this.view.height = n2, this.updateProjectionMatrix();
        }
        clearViewOffset() {
          null !== this.view && (this.view.enabled = false), this.updateProjectionMatrix();
        }
        updateProjectionMatrix() {
          const t2 = (this.right - this.left) / (2 * this.zoom), e2 = (this.top - this.bottom) / (2 * this.zoom), s2 = (this.right + this.left) / 2, i2 = (this.top + this.bottom) / 2;
          let r2 = s2 - t2, n2 = s2 + t2, o2 = i2 + e2, a2 = i2 - e2;
          if (null !== this.view && this.view.enabled) {
            const t3 = (this.right - this.left) / this.view.fullWidth / this.zoom, e3 = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
            r2 += t3 * this.view.offsetX, n2 = r2 + t3 * this.view.width, o2 -= e3 * this.view.offsetY, a2 = o2 - e3 * this.view.height;
          }
          this.projectionMatrix.makeOrthographic(r2, n2, o2, a2, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
        }
        toJSON(t2) {
          const e2 = super.toJSON(t2);
          return e2.object.zoom = this.zoom, e2.object.left = this.left, e2.object.right = this.right, e2.object.top = this.top, e2.object.bottom = this.bottom, e2.object.near = this.near, e2.object.far = this.far, null !== this.view && (e2.object.view = Object.assign({}, this.view)), e2;
        }
      };
      zc = class extends xc {
        constructor() {
          super(new Tc(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
        }
      };
      Cc = class extends pc {
        constructor(t2, e2) {
          super(t2, e2), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Rr.DEFAULT_UP), this.updateMatrix(), this.target = new Rr(), this.shadow = new zc();
        }
        dispose() {
          this.shadow.dispose();
        }
        copy(t2) {
          return super.copy(t2), this.target = t2.target.clone(), this.shadow = t2.shadow.clone(), this;
        }
      };
      Ic = class extends pc {
        constructor(t2, e2) {
          super(t2, e2), this.isAmbientLight = true, this.type = "AmbientLight";
        }
      };
      qc = new nr();
      Jc = new nr();
      Xc = new nr();
      Zc = class extends $n {
        constructor(t2 = []) {
          super(), this.isArrayCamera = true, this.cameras = t2;
        }
      };
      Qc = new Ii();
      Kc = new Ci();
      tu = new Ii();
      eu = new Ii();
      ru = new Ii();
      nu = new Ci();
      ou = new Ii();
      au = new Ii();
      uu = "\\[\\]\\.:\\/";
      du = new RegExp("[" + uu + "]", "g");
      pu = "[^" + uu + "]";
      mu = "[^" + uu.replace("\\.", "") + "]";
      yu = new RegExp("^" + /((?:WC+[\/:])*)/.source.replace("WC", pu) + /(WCOD+)?/.source.replace("WCOD", mu) + /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", pu) + /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", pu) + "$");
      fu = ["material", "materials", "bones", "map"];
      gu = class _gu {
        constructor(t2, e2, s2) {
          this.path = e2, this.parsedPath = s2 || _gu.parseTrackName(e2), this.node = _gu.findNode(t2, this.parsedPath.nodeName), this.rootNode = t2, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
        }
        static create(t2, e2, s2) {
          return t2 && t2.isAnimationObjectGroup ? new _gu.Composite(t2, e2, s2) : new _gu(t2, e2, s2);
        }
        static sanitizeNodeName(t2) {
          return t2.replace(/\s/g, "_").replace(du, "");
        }
        static parseTrackName(t2) {
          const e2 = yu.exec(t2);
          if (null === e2) throw new Error("PropertyBinding: Cannot parse trackName: " + t2);
          const s2 = { nodeName: e2[2], objectName: e2[3], objectIndex: e2[4], propertyName: e2[5], propertyIndex: e2[6] }, i2 = s2.nodeName && s2.nodeName.lastIndexOf(".");
          if (void 0 !== i2 && -1 !== i2) {
            const t3 = s2.nodeName.substring(i2 + 1);
            -1 !== fu.indexOf(t3) && (s2.nodeName = s2.nodeName.substring(0, i2), s2.objectName = t3);
          }
          if (null === s2.propertyName || 0 === s2.propertyName.length) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t2);
          return s2;
        }
        static findNode(t2, e2) {
          if (void 0 === e2 || "" === e2 || "." === e2 || -1 === e2 || e2 === t2.name || e2 === t2.uuid) return t2;
          if (t2.skeleton) {
            const s2 = t2.skeleton.getBoneByName(e2);
            if (void 0 !== s2) return s2;
          }
          if (t2.children) {
            const s2 = function(t3) {
              for (let i3 = 0; i3 < t3.length; i3++) {
                const r2 = t3[i3];
                if (r2.name === e2 || r2.uuid === e2) return r2;
                const n2 = s2(r2.children);
                if (n2) return n2;
              }
              return null;
            }, i2 = s2(t2.children);
            if (i2) return i2;
          }
          return null;
        }
        _getValue_unavailable() {
        }
        _setValue_unavailable() {
        }
        _getValue_direct(t2, e2) {
          t2[e2] = this.targetObject[this.propertyName];
        }
        _getValue_array(t2, e2) {
          const s2 = this.resolvedProperty;
          for (let i2 = 0, r2 = s2.length; i2 !== r2; ++i2) t2[e2++] = s2[i2];
        }
        _getValue_arrayElement(t2, e2) {
          t2[e2] = this.resolvedProperty[this.propertyIndex];
        }
        _getValue_toArray(t2, e2) {
          this.resolvedProperty.toArray(t2, e2);
        }
        _setValue_direct(t2, e2) {
          this.targetObject[this.propertyName] = t2[e2];
        }
        _setValue_direct_setNeedsUpdate(t2, e2) {
          this.targetObject[this.propertyName] = t2[e2], this.targetObject.needsUpdate = true;
        }
        _setValue_direct_setMatrixWorldNeedsUpdate(t2, e2) {
          this.targetObject[this.propertyName] = t2[e2], this.targetObject.matrixWorldNeedsUpdate = true;
        }
        _setValue_array(t2, e2) {
          const s2 = this.resolvedProperty;
          for (let i2 = 0, r2 = s2.length; i2 !== r2; ++i2) s2[i2] = t2[e2++];
        }
        _setValue_array_setNeedsUpdate(t2, e2) {
          const s2 = this.resolvedProperty;
          for (let i2 = 0, r2 = s2.length; i2 !== r2; ++i2) s2[i2] = t2[e2++];
          this.targetObject.needsUpdate = true;
        }
        _setValue_array_setMatrixWorldNeedsUpdate(t2, e2) {
          const s2 = this.resolvedProperty;
          for (let i2 = 0, r2 = s2.length; i2 !== r2; ++i2) s2[i2] = t2[e2++];
          this.targetObject.matrixWorldNeedsUpdate = true;
        }
        _setValue_arrayElement(t2, e2) {
          this.resolvedProperty[this.propertyIndex] = t2[e2];
        }
        _setValue_arrayElement_setNeedsUpdate(t2, e2) {
          this.resolvedProperty[this.propertyIndex] = t2[e2], this.targetObject.needsUpdate = true;
        }
        _setValue_arrayElement_setMatrixWorldNeedsUpdate(t2, e2) {
          this.resolvedProperty[this.propertyIndex] = t2[e2], this.targetObject.matrixWorldNeedsUpdate = true;
        }
        _setValue_fromArray(t2, e2) {
          this.resolvedProperty.fromArray(t2, e2);
        }
        _setValue_fromArray_setNeedsUpdate(t2, e2) {
          this.resolvedProperty.fromArray(t2, e2), this.targetObject.needsUpdate = true;
        }
        _setValue_fromArray_setMatrixWorldNeedsUpdate(t2, e2) {
          this.resolvedProperty.fromArray(t2, e2), this.targetObject.matrixWorldNeedsUpdate = true;
        }
        _getValue_unbound(t2, e2) {
          this.bind(), this.getValue(t2, e2);
        }
        _setValue_unbound(t2, e2) {
          this.bind(), this.setValue(t2, e2);
        }
        bind() {
          let t2 = this.node;
          const e2 = this.parsedPath, s2 = e2.objectName, i2 = e2.propertyName;
          let r2 = e2.propertyIndex;
          if (t2 || (t2 = _gu.findNode(this.rootNode, e2.nodeName), this.node = t2), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t2) return void console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
          if (s2) {
            let i3 = e2.objectIndex;
            switch (s2) {
              case "materials":
                if (!t2.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                if (!t2.material.materials) return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
                t2 = t2.material.materials;
                break;
              case "bones":
                if (!t2.skeleton) return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
                t2 = t2.skeleton.bones;
                for (let e3 = 0; e3 < t2.length; e3++) if (t2[e3].name === i3) {
                  i3 = e3;
                  break;
                }
                break;
              case "map":
                if ("map" in t2) {
                  t2 = t2.map;
                  break;
                }
                if (!t2.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                if (!t2.material.map) return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
                t2 = t2.material.map;
                break;
              default:
                if (void 0 === t2[s2]) return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
                t2 = t2[s2];
            }
            if (void 0 !== i3) {
              if (void 0 === t2[i3]) return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t2);
              t2 = t2[i3];
            }
          }
          const n2 = t2[i2];
          if (void 0 === n2) {
            const s3 = e2.nodeName;
            return void console.error("THREE.PropertyBinding: Trying to update property for track: " + s3 + "." + i2 + " but it wasn't found.", t2);
          }
          let o2 = this.Versioning.None;
          this.targetObject = t2, true === t2.isMaterial ? o2 = this.Versioning.NeedsUpdate : true === t2.isObject3D && (o2 = this.Versioning.MatrixWorldNeedsUpdate);
          let a2 = this.BindingType.Direct;
          if (void 0 !== r2) {
            if ("morphTargetInfluences" === i2) {
              if (!t2.geometry) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
              if (!t2.geometry.morphAttributes) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
              void 0 !== t2.morphTargetDictionary[r2] && (r2 = t2.morphTargetDictionary[r2]);
            }
            a2 = this.BindingType.ArrayElement, this.resolvedProperty = n2, this.propertyIndex = r2;
          } else void 0 !== n2.fromArray && void 0 !== n2.toArray ? (a2 = this.BindingType.HasFromToArray, this.resolvedProperty = n2) : Array.isArray(n2) ? (a2 = this.BindingType.EntireArray, this.resolvedProperty = n2) : this.propertyName = i2;
          this.getValue = this.GetterByBindingType[a2], this.setValue = this.SetterByBindingTypeAndVersioning[a2][o2];
        }
        unbind() {
          this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
        }
      };
      gu.Composite = class {
        constructor(t2, e2, s2) {
          const i2 = s2 || gu.parseTrackName(e2);
          this._targetGroup = t2, this._bindings = t2.subscribe_(e2, i2);
        }
        getValue(t2, e2) {
          this.bind();
          const s2 = this._targetGroup.nCachedObjects_, i2 = this._bindings[s2];
          void 0 !== i2 && i2.getValue(t2, e2);
        }
        setValue(t2, e2) {
          const s2 = this._bindings;
          for (let i2 = this._targetGroup.nCachedObjects_, r2 = s2.length; i2 !== r2; ++i2) s2[i2].setValue(t2, e2);
        }
        bind() {
          const t2 = this._bindings;
          for (let e2 = this._targetGroup.nCachedObjects_, s2 = t2.length; e2 !== s2; ++e2) t2[e2].bind();
        }
        unbind() {
          const t2 = this._bindings;
          for (let e2 = this._targetGroup.nCachedObjects_, s2 = t2.length; e2 !== s2; ++e2) t2[e2].unbind();
        }
      }, gu.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }, gu.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }, gu.prototype.GetterByBindingType = [gu.prototype._getValue_direct, gu.prototype._getValue_array, gu.prototype._getValue_arrayElement, gu.prototype._getValue_toArray], gu.prototype.SetterByBindingTypeAndVersioning = [[gu.prototype._setValue_direct, gu.prototype._setValue_direct_setNeedsUpdate, gu.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [gu.prototype._setValue_array, gu.prototype._setValue_array_setNeedsUpdate, gu.prototype._setValue_array_setMatrixWorldNeedsUpdate], [gu.prototype._setValue_arrayElement, gu.prototype._setValue_arrayElement_setNeedsUpdate, gu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [gu.prototype._setValue_fromArray, gu.prototype._setValue_fromArray_setNeedsUpdate, gu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
      vu = new Float32Array(1);
      Iu = new nr();
      Bu = class {
        constructor(t2, e2, s2 = 0, i2 = 1 / 0) {
          this.ray = new rr(t2, e2), this.near = s2, this.far = i2, this.camera = null, this.layers = new fr(), this.params = { Mesh: {}, Line: { threshold: 1 }, LOD: {}, Points: { threshold: 1 }, Sprite: {} };
        }
        set(t2, e2) {
          this.ray.set(t2, e2);
        }
        setFromCamera(t2, e2) {
          e2.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e2.matrixWorld), this.ray.direction.set(t2.x, t2.y, 0.5).unproject(e2).sub(this.ray.origin).normalize(), this.camera = e2) : e2.isOrthographicCamera ? (this.ray.origin.set(t2.x, t2.y, (e2.near + e2.far) / (e2.near - e2.far)).unproject(e2), this.ray.direction.set(0, 0, -1).transformDirection(e2.matrixWorld), this.camera = e2) : console.error("THREE.Raycaster: Unsupported camera type: " + e2.type);
        }
        setFromXRController(t2) {
          return Iu.identity().extractRotation(t2.matrixWorld), this.ray.origin.setFromMatrixPosition(t2.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Iu), this;
        }
        intersectObject(t2, e2 = true, s2 = []) {
          return Ru(t2, this, s2, e2), s2.sort(ku), s2;
        }
        intersectObjects(t2, e2 = true, s2 = []) {
          for (let i2 = 0, r2 = t2.length; i2 < r2; i2++) Ru(t2[i2], this, s2, e2);
          return s2.sort(ku), s2;
        }
      };
      Fu = new Zs();
      Lu = new Ii();
      Vu = new Ii();
      ju = new Ii();
      Du = new Ii();
      Hu = new nr();
      qu = new nr();
      Zu = new Ii();
      Gu = new $r();
      $u = new $r();
      ed = new Ii();
      sd = new Ii();
      id = new Ii();
      nd = new Ii();
      od = new Xn();
      ld = new Ri();
      pd = new Ii();
      "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: t } })), "undefined" != typeof window && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = t);
    }
  });

  // src/vendor/three.module.min.js
  function Pn2() {
    let e2 = null, t2 = false, n2 = null, i2 = null;
    function r2(t3, a2) {
      n2(t3, a2), i2 = e2.requestAnimationFrame(r2);
    }
    return { start: function() {
      true !== t2 && null !== n2 && (i2 = e2.requestAnimationFrame(r2), t2 = true);
    }, stop: function() {
      e2.cancelAnimationFrame(i2), t2 = false;
    }, setAnimationLoop: function(e3) {
      n2 = e3;
    }, setContext: function(t3) {
      e2 = t3;
    } };
  }
  function Un2(e2) {
    const t2 = /* @__PURE__ */ new WeakMap();
    return { get: function(e3) {
      return e3.isInterleavedBufferAttribute && (e3 = e3.data), t2.get(e3);
    }, remove: function(n2) {
      n2.isInterleavedBufferAttribute && (n2 = n2.data);
      const i2 = t2.get(n2);
      i2 && (e2.deleteBuffer(i2.buffer), t2.delete(n2));
    }, update: function(n2, i2) {
      if (n2.isInterleavedBufferAttribute && (n2 = n2.data), n2.isGLBufferAttribute) {
        const e3 = t2.get(n2);
        return void ((!e3 || e3.version < n2.version) && t2.set(n2, { buffer: n2.buffer, type: n2.type, bytesPerElement: n2.elementSize, version: n2.version }));
      }
      const r2 = t2.get(n2);
      if (void 0 === r2) t2.set(n2, (function(t3, n3) {
        const i3 = t3.array, r3 = t3.usage, a2 = i3.byteLength, o2 = e2.createBuffer();
        let s2;
        if (e2.bindBuffer(n3, o2), e2.bufferData(n3, i3, r3), t3.onUploadCallback(), i3 instanceof Float32Array) s2 = e2.FLOAT;
        else if (i3 instanceof Uint16Array) s2 = t3.isFloat16BufferAttribute ? e2.HALF_FLOAT : e2.UNSIGNED_SHORT;
        else if (i3 instanceof Int16Array) s2 = e2.SHORT;
        else if (i3 instanceof Uint32Array) s2 = e2.UNSIGNED_INT;
        else if (i3 instanceof Int32Array) s2 = e2.INT;
        else if (i3 instanceof Int8Array) s2 = e2.BYTE;
        else if (i3 instanceof Uint8Array) s2 = e2.UNSIGNED_BYTE;
        else {
          if (!(i3 instanceof Uint8ClampedArray)) throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + i3);
          s2 = e2.UNSIGNED_BYTE;
        }
        return { buffer: o2, type: s2, bytesPerElement: i3.BYTES_PER_ELEMENT, version: t3.version, size: a2 };
      })(n2, i2));
      else if (r2.version < n2.version) {
        if (r2.size !== n2.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        !(function(t3, n3, i3) {
          const r3 = n3.array, a2 = n3.updateRanges;
          if (e2.bindBuffer(i3, t3), 0 === a2.length) e2.bufferSubData(i3, 0, r3);
          else {
            a2.sort(((e3, t5) => e3.start - t5.start));
            let t4 = 0;
            for (let e3 = 1; e3 < a2.length; e3++) {
              const n4 = a2[t4], i4 = a2[e3];
              i4.start <= n4.start + n4.count + 1 ? n4.count = Math.max(n4.count, i4.start + i4.count - n4.start) : (++t4, a2[t4] = i4);
            }
            a2.length = t4 + 1;
            for (let t5 = 0, n4 = a2.length; t5 < n4; t5++) {
              const n5 = a2[t5];
              e2.bufferSubData(i3, n5.start * r3.BYTES_PER_ELEMENT, r3, n5.start, n5.count);
            }
            n3.clearUpdateRanges();
          }
          n3.onUploadCallback();
        })(r2.buffer, n2, i2), r2.version = n2.version;
      }
    } };
  }
  function Fn2(t2, n2, i2, r2, _2, g2, v2) {
    const E2 = new $r(0);
    let S2, T2, M2 = true === g2 ? 0 : 1, x2 = null, R2 = 0, A2 = null;
    function b2(e2) {
      let t3 = true === e2.isScene ? e2.background : null;
      if (t3 && t3.isTexture) {
        t3 = (e2.backgroundBlurriness > 0 ? i2 : n2).get(t3);
      }
      return t3;
    }
    function C2(e2, n3) {
      e2.getRGB(In2, Hn(t2)), r2.buffers.color.setClear(In2.r, In2.g, In2.b, n3, v2);
    }
    return { getClearColor: function() {
      return E2;
    }, setClearColor: function(e2, t3 = 1) {
      E2.set(e2), M2 = t3, C2(E2, M2);
    }, getClearAlpha: function() {
      return M2;
    }, setClearAlpha: function(e2) {
      M2 = e2, C2(E2, M2);
    }, render: function(e2) {
      let n3 = false;
      const i3 = b2(e2);
      null === i3 ? C2(E2, M2) : i3 && i3.isColor && (C2(i3, 1), n3 = true);
      const a2 = t2.xr.getEnvironmentBlendMode();
      "additive" === a2 ? r2.buffers.color.setClear(0, 0, 0, 1, v2) : "alpha-blend" === a2 && r2.buffers.color.setClear(0, 0, 0, 0, v2), (t2.autoClear || n3) && (r2.buffers.depth.setTest(true), r2.buffers.depth.setMask(true), r2.buffers.color.setMask(true), t2.clear(t2.autoClearColor, t2.autoClearDepth, t2.autoClearStencil));
    }, addToRenderList: function(e2, n3) {
      const i3 = b2(n3);
      i3 && (i3.isCubeTexture || i3.mapping === dt) ? (void 0 === T2 && (T2 = new Vn(new jn(1, 1, 1), new Jn({ name: "BackgroundCubeMaterial", uniforms: Un(yn2.backgroundCube.uniforms), vertexShader: yn2.backgroundCube.vertexShader, fragmentShader: yn2.backgroundCube.fragmentShader, side: d, depthTest: false, depthWrite: false, fog: false })), T2.geometry.deleteAttribute("normal"), T2.geometry.deleteAttribute("uv"), T2.onBeforeRender = function(e3, t3, n4) {
        this.matrixWorld.copyPosition(n4.matrixWorld);
      }, Object.defineProperty(T2.material, "envMap", { get: function() {
        return this.uniforms.envMap.value;
      } }), _2.update(T2)), Nn2.copy(n3.backgroundRotation), Nn2.x *= -1, Nn2.y *= -1, Nn2.z *= -1, i3.isCubeTexture && false === i3.isRenderTargetTexture && (Nn2.y *= -1, Nn2.z *= -1), T2.material.uniforms.envMap.value = i3, T2.material.uniforms.flipEnvMap.value = i3.isCubeTexture && false === i3.isRenderTargetTexture ? -1 : 1, T2.material.uniforms.backgroundBlurriness.value = n3.backgroundBlurriness, T2.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, T2.material.uniforms.backgroundRotation.value.setFromMatrix4(On2.makeRotationFromEuler(Nn2)), T2.material.toneMapped = ui.getTransfer(i3.colorSpace) !== Ke, x2 === i3 && R2 === i3.version && A2 === t2.toneMapping || (T2.material.needsUpdate = true, x2 = i3, R2 = i3.version, A2 = t2.toneMapping), T2.layers.enableAll(), e2.unshift(T2, T2.geometry, T2.material, 0, 0, null)) : i3 && i3.isTexture && (void 0 === S2 && (S2 = new Vn(new ul(2, 2), new Jn({ name: "BackgroundMaterial", uniforms: Un(yn2.background.uniforms), vertexShader: yn2.background.vertexShader, fragmentShader: yn2.background.fragmentShader, side: u, depthTest: false, depthWrite: false, fog: false })), S2.geometry.deleteAttribute("normal"), Object.defineProperty(S2.material, "map", { get: function() {
        return this.uniforms.t2D.value;
      } }), _2.update(S2)), S2.material.uniforms.t2D.value = i3, S2.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, S2.material.toneMapped = ui.getTransfer(i3.colorSpace) !== Ke, true === i3.matrixAutoUpdate && i3.updateMatrix(), S2.material.uniforms.uvTransform.value.copy(i3.matrix), x2 === i3 && R2 === i3.version && A2 === t2.toneMapping || (S2.material.needsUpdate = true, x2 = i3, R2 = i3.version, A2 = t2.toneMapping), S2.layers.enableAll(), e2.unshift(S2, S2.geometry, S2.material, 0, 0, null));
    }, dispose: function() {
      void 0 !== T2 && (T2.geometry.dispose(), T2.material.dispose()), void 0 !== S2 && (S2.geometry.dispose(), S2.material.dispose());
    } };
  }
  function Bn2(e2, t2) {
    const n2 = e2.getParameter(e2.MAX_VERTEX_ATTRIBS), i2 = {}, r2 = c2(null);
    let a2 = r2, o2 = false;
    function s2(t3) {
      return e2.bindVertexArray(t3);
    }
    function l2(t3) {
      return e2.deleteVertexArray(t3);
    }
    function c2(e3) {
      const t3 = [], i3 = [], r3 = [];
      for (let e4 = 0; e4 < n2; e4++) t3[e4] = 0, i3[e4] = 0, r3[e4] = 0;
      return { geometry: null, program: null, wireframe: false, newAttributes: t3, enabledAttributes: i3, attributeDivisors: r3, object: e3, attributes: {}, index: null };
    }
    function d2() {
      const e3 = a2.newAttributes;
      for (let t3 = 0, n3 = e3.length; t3 < n3; t3++) e3[t3] = 0;
    }
    function u2(e3) {
      f2(e3, 0);
    }
    function f2(t3, n3) {
      const i3 = a2.newAttributes, r3 = a2.enabledAttributes, o3 = a2.attributeDivisors;
      i3[t3] = 1, 0 === r3[t3] && (e2.enableVertexAttribArray(t3), r3[t3] = 1), o3[t3] !== n3 && (e2.vertexAttribDivisor(t3, n3), o3[t3] = n3);
    }
    function p2() {
      const t3 = a2.newAttributes, n3 = a2.enabledAttributes;
      for (let i3 = 0, r3 = n3.length; i3 < r3; i3++) n3[i3] !== t3[i3] && (e2.disableVertexAttribArray(i3), n3[i3] = 0);
    }
    function m2(t3, n3, i3, r3, a3, o3, s3) {
      true === s3 ? e2.vertexAttribIPointer(t3, n3, i3, a3, o3) : e2.vertexAttribPointer(t3, n3, i3, r3, a3, o3);
    }
    function h2() {
      _2(), o2 = true, a2 !== r2 && (a2 = r2, s2(a2.object));
    }
    function _2() {
      r2.geometry = null, r2.program = null, r2.wireframe = false;
    }
    return { setup: function(n3, r3, l3, h3, _3) {
      let g2 = false;
      const E2 = (function(t3, n4, r4) {
        const a3 = true === r4.wireframe;
        let o3 = i2[t3.id];
        void 0 === o3 && (o3 = {}, i2[t3.id] = o3);
        let s3 = o3[n4.id];
        void 0 === s3 && (s3 = {}, o3[n4.id] = s3);
        let l4 = s3[a3];
        void 0 === l4 && (l4 = c2(e2.createVertexArray()), s3[a3] = l4);
        return l4;
      })(h3, l3, r3);
      a2 !== E2 && (a2 = E2, s2(a2.object)), g2 = (function(e3, t3, n4, i3) {
        const r4 = a2.attributes, o3 = t3.attributes;
        let s3 = 0;
        const l4 = n4.getAttributes();
        for (const t4 in l4) {
          if (l4[t4].location >= 0) {
            const n5 = r4[t4];
            let i4 = o3[t4];
            if (void 0 === i4 && ("instanceMatrix" === t4 && e3.instanceMatrix && (i4 = e3.instanceMatrix), "instanceColor" === t4 && e3.instanceColor && (i4 = e3.instanceColor)), void 0 === n5) return true;
            if (n5.attribute !== i4) return true;
            if (i4 && n5.data !== i4.data) return true;
            s3++;
          }
        }
        return a2.attributesNum !== s3 || a2.index !== i3;
      })(n3, h3, l3, _3), g2 && (function(e3, t3, n4, i3) {
        const r4 = {}, o3 = t3.attributes;
        let s3 = 0;
        const l4 = n4.getAttributes();
        for (const t4 in l4) {
          if (l4[t4].location >= 0) {
            let n5 = o3[t4];
            void 0 === n5 && ("instanceMatrix" === t4 && e3.instanceMatrix && (n5 = e3.instanceMatrix), "instanceColor" === t4 && e3.instanceColor && (n5 = e3.instanceColor));
            const i4 = {};
            i4.attribute = n5, n5 && n5.data && (i4.data = n5.data), r4[t4] = i4, s3++;
          }
        }
        a2.attributes = r4, a2.attributesNum = s3, a2.index = i3;
      })(n3, h3, l3, _3), null !== _3 && t2.update(_3, e2.ELEMENT_ARRAY_BUFFER), (g2 || o2) && (o2 = false, (function(n4, i3, r4, a3) {
        d2();
        const o3 = a3.attributes, s3 = r4.getAttributes(), l4 = i3.defaultAttributeValues;
        for (const i4 in s3) {
          const r5 = s3[i4];
          if (r5.location >= 0) {
            let s4 = o3[i4];
            if (void 0 === s4 && ("instanceMatrix" === i4 && n4.instanceMatrix && (s4 = n4.instanceMatrix), "instanceColor" === i4 && n4.instanceColor && (s4 = n4.instanceColor)), void 0 !== s4) {
              const i5 = s4.normalized, o4 = s4.itemSize, l5 = t2.get(s4);
              if (void 0 === l5) continue;
              const c3 = l5.buffer, d3 = l5.type, p3 = l5.bytesPerElement, h4 = d3 === e2.INT || d3 === e2.UNSIGNED_INT || s4.gpuType === Bt;
              if (s4.isInterleavedBufferAttribute) {
                const t3 = s4.data, l6 = t3.stride, _4 = s4.offset;
                if (t3.isInstancedInterleavedBuffer) {
                  for (let e3 = 0; e3 < r5.locationSize; e3++) f2(r5.location + e3, t3.meshPerAttribute);
                  true !== n4.isInstancedMesh && void 0 === a3._maxInstanceCount && (a3._maxInstanceCount = t3.meshPerAttribute * t3.count);
                } else for (let e3 = 0; e3 < r5.locationSize; e3++) u2(r5.location + e3);
                e2.bindBuffer(e2.ARRAY_BUFFER, c3);
                for (let e3 = 0; e3 < r5.locationSize; e3++) m2(r5.location + e3, o4 / r5.locationSize, d3, i5, l6 * p3, (_4 + o4 / r5.locationSize * e3) * p3, h4);
              } else {
                if (s4.isInstancedBufferAttribute) {
                  for (let e3 = 0; e3 < r5.locationSize; e3++) f2(r5.location + e3, s4.meshPerAttribute);
                  true !== n4.isInstancedMesh && void 0 === a3._maxInstanceCount && (a3._maxInstanceCount = s4.meshPerAttribute * s4.count);
                } else for (let e3 = 0; e3 < r5.locationSize; e3++) u2(r5.location + e3);
                e2.bindBuffer(e2.ARRAY_BUFFER, c3);
                for (let e3 = 0; e3 < r5.locationSize; e3++) m2(r5.location + e3, o4 / r5.locationSize, d3, i5, o4 * p3, o4 / r5.locationSize * e3 * p3, h4);
              }
            } else if (void 0 !== l4) {
              const t3 = l4[i4];
              if (void 0 !== t3) switch (t3.length) {
                case 2:
                  e2.vertexAttrib2fv(r5.location, t3);
                  break;
                case 3:
                  e2.vertexAttrib3fv(r5.location, t3);
                  break;
                case 4:
                  e2.vertexAttrib4fv(r5.location, t3);
                  break;
                default:
                  e2.vertexAttrib1fv(r5.location, t3);
              }
            }
          }
        }
        p2();
      })(n3, r3, l3, h3), null !== _3 && e2.bindBuffer(e2.ELEMENT_ARRAY_BUFFER, t2.get(_3).buffer));
    }, reset: h2, resetDefaultState: _2, dispose: function() {
      h2();
      for (const e3 in i2) {
        const t3 = i2[e3];
        for (const e4 in t3) {
          const n3 = t3[e4];
          for (const e5 in n3) l2(n3[e5].object), delete n3[e5];
          delete t3[e4];
        }
        delete i2[e3];
      }
    }, releaseStatesOfGeometry: function(e3) {
      if (void 0 === i2[e3.id]) return;
      const t3 = i2[e3.id];
      for (const e4 in t3) {
        const n3 = t3[e4];
        for (const e5 in n3) l2(n3[e5].object), delete n3[e5];
        delete t3[e4];
      }
      delete i2[e3.id];
    }, releaseStatesOfProgram: function(e3) {
      for (const t3 in i2) {
        const n3 = i2[t3];
        if (void 0 === n3[e3.id]) continue;
        const r3 = n3[e3.id];
        for (const e4 in r3) l2(r3[e4].object), delete r3[e4];
        delete n3[e3.id];
      }
    }, initAttributes: d2, enableAttribute: u2, disableUnusedAttributes: p2 };
  }
  function Hn2(e2, t2, n2) {
    let i2;
    function r2(t3, r3, a2) {
      0 !== a2 && (e2.drawArraysInstanced(i2, t3, r3, a2), n2.update(r3, i2, a2));
    }
    this.setMode = function(e3) {
      i2 = e3;
    }, this.render = function(t3, r3) {
      e2.drawArrays(i2, t3, r3), n2.update(r3, i2, 1);
    }, this.renderInstances = r2, this.renderMultiDraw = function(e3, r3, a2) {
      if (0 === a2) return;
      t2.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i2, e3, 0, r3, 0, a2);
      let o2 = 0;
      for (let e4 = 0; e4 < a2; e4++) o2 += r3[e4];
      n2.update(o2, i2, 1);
    }, this.renderMultiDrawInstances = function(e3, a2, o2, s2) {
      if (0 === o2) return;
      const l2 = t2.get("WEBGL_multi_draw");
      if (null === l2) for (let t3 = 0; t3 < e3.length; t3++) r2(e3[t3], a2[t3], s2[t3]);
      else {
        l2.multiDrawArraysInstancedWEBGL(i2, e3, 0, a2, 0, s2, 0, o2);
        let t3 = 0;
        for (let e4 = 0; e4 < o2; e4++) t3 += a2[e4] * s2[e4];
        n2.update(t3, i2, 1);
      }
    };
  }
  function Gn2(e2, t2, n2, i2) {
    let r2;
    function a2(t3) {
      if ("highp" === t3) {
        if (e2.getShaderPrecisionFormat(e2.VERTEX_SHADER, e2.HIGH_FLOAT).precision > 0 && e2.getShaderPrecisionFormat(e2.FRAGMENT_SHADER, e2.HIGH_FLOAT).precision > 0) return "highp";
        t3 = "mediump";
      }
      return "mediump" === t3 && e2.getShaderPrecisionFormat(e2.VERTEX_SHADER, e2.MEDIUM_FLOAT).precision > 0 && e2.getShaderPrecisionFormat(e2.FRAGMENT_SHADER, e2.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
    }
    let o2 = void 0 !== n2.precision ? n2.precision : "highp";
    const s2 = a2(o2);
    s2 !== o2 && (console.warn("THREE.WebGLRenderer:", o2, "not supported, using", s2, "instead."), o2 = s2);
    const l2 = true === n2.logarithmicDepthBuffer, c2 = true === n2.reverseDepthBuffer && t2.has("EXT_clip_control"), d2 = e2.getParameter(e2.MAX_TEXTURE_IMAGE_UNITS), u2 = e2.getParameter(e2.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
    return { isWebGL2: true, getMaxAnisotropy: function() {
      if (void 0 !== r2) return r2;
      if (true === t2.has("EXT_texture_filter_anisotropic")) {
        const n3 = t2.get("EXT_texture_filter_anisotropic");
        r2 = e2.getParameter(n3.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else r2 = 0;
      return r2;
    }, getMaxPrecision: a2, textureFormatReadable: function(t3) {
      return t3 === Wt || i2.convert(t3) === e2.getParameter(e2.IMPLEMENTATION_COLOR_READ_FORMAT);
    }, textureTypeReadable: function(n3) {
      const r3 = n3 === Et && (t2.has("EXT_color_buffer_half_float") || t2.has("EXT_color_buffer_float"));
      return !(n3 !== Tt && i2.convert(n3) !== e2.getParameter(e2.IMPLEMENTATION_COLOR_READ_TYPE) && n3 !== Rt && !r3);
    }, precision: o2, logarithmicDepthBuffer: l2, reverseDepthBuffer: c2, maxTextures: d2, maxVertexTextures: u2, maxTextureSize: e2.getParameter(e2.MAX_TEXTURE_SIZE), maxCubemapSize: e2.getParameter(e2.MAX_CUBE_MAP_TEXTURE_SIZE), maxAttributes: e2.getParameter(e2.MAX_VERTEX_ATTRIBS), maxVertexUniforms: e2.getParameter(e2.MAX_VERTEX_UNIFORM_VECTORS), maxVaryings: e2.getParameter(e2.MAX_VARYING_VECTORS), maxFragmentUniforms: e2.getParameter(e2.MAX_FRAGMENT_UNIFORM_VECTORS), vertexTextures: u2 > 0, maxSamples: e2.getParameter(e2.MAX_SAMPLES) };
  }
  function Vn2(e2) {
    const n2 = this;
    let i2 = null, r2 = 0, a2 = false, o2 = false;
    const s2 = new ea(), l2 = new Gs(), c2 = { value: null, needsUpdate: false };
    function d2(e3, t2, i3, r3) {
      const a3 = null !== e3 ? e3.length : 0;
      let o3 = null;
      if (0 !== a3) {
        if (o3 = c2.value, true !== r3 || null === o3) {
          const n3 = i3 + 4 * a3, r4 = t2.matrixWorldInverse;
          l2.getNormalMatrix(r4), (null === o3 || o3.length < n3) && (o3 = new Float32Array(n3));
          for (let t3 = 0, n4 = i3; t3 !== a3; ++t3, n4 += 4) s2.copy(e3[t3]).applyMatrix4(r4, l2), s2.normal.toArray(o3, n4), o3[n4 + 3] = s2.constant;
        }
        c2.value = o3, c2.needsUpdate = true;
      }
      return n2.numPlanes = a3, n2.numIntersection = 0, o3;
    }
    this.uniform = c2, this.numPlanes = 0, this.numIntersection = 0, this.init = function(e3, t2) {
      const n3 = 0 !== e3.length || t2 || 0 !== r2 || a2;
      return a2 = t2, r2 = e3.length, n3;
    }, this.beginShadows = function() {
      o2 = true, d2(null);
    }, this.endShadows = function() {
      o2 = false;
    }, this.setGlobalState = function(e3, t2) {
      i2 = d2(e3, t2, 0);
    }, this.setState = function(t2, s3, l3) {
      const u2 = t2.clippingPlanes, f2 = t2.clipIntersection, p2 = t2.clipShadows, m2 = e2.get(t2);
      if (!a2 || null === u2 || 0 === u2.length || o2 && !p2) o2 ? d2(null) : (function() {
        c2.value !== i2 && (c2.value = i2, c2.needsUpdate = r2 > 0);
        n2.numPlanes = r2, n2.numIntersection = 0;
      })();
      else {
        const e3 = o2 ? 0 : r2, t3 = 4 * e3;
        let n3 = m2.clippingState || null;
        c2.value = n3, n3 = d2(u2, s3, t3, l3);
        for (let e4 = 0; e4 !== t3; ++e4) n3[e4] = i2[e4];
        m2.clippingState = n3, this.numIntersection = f2 ? this.numPlanes : 0, this.numPlanes += e3;
      }
    };
  }
  function zn2(e2) {
    let t2 = /* @__PURE__ */ new WeakMap();
    function n2(e3, t3) {
      return t3 === ct ? e3.mapping = ht : t3 === ut && (e3.mapping = lt), e3;
    }
    function i2(e3) {
      const n3 = e3.target;
      n3.removeEventListener("dispose", i2);
      const r2 = t2.get(n3);
      void 0 !== r2 && (t2.delete(n3), r2.dispose());
    }
    return { get: function(r2) {
      if (r2 && r2.isTexture) {
        const a2 = r2.mapping;
        if (a2 === ct || a2 === ut) {
          if (t2.has(r2)) {
            return n2(t2.get(r2).texture, r2.mapping);
          }
          {
            const a3 = r2.image;
            if (a3 && a3.height > 0) {
              const o2 = new eo(a3.height);
              return o2.fromEquirectangularTexture(e2, r2), t2.set(r2, o2), r2.addEventListener("dispose", i2), n2(o2.texture, r2.mapping);
            }
            return null;
          }
        }
      }
      return r2;
    }, dispose: function() {
      t2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function ti(e2, t2, n2) {
    const i2 = new Si(e2, t2, n2);
    return i2.texture.mapping = dt, i2.texture.name = "PMREM.cubeUv", i2.scissorTest = true, i2;
  }
  function ni2(e2, t2, n2, i2, r2) {
    e2.viewport.set(t2, n2, i2, r2), e2.scissor.set(t2, n2, i2, r2);
  }
  function ii2() {
    return new Jn({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: ai2(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n\n			#include <common>\n\n			void main() {\n\n				vec3 outputDirection = normalize( vOutputDirection );\n				vec2 uv = equirectUv( outputDirection );\n\n				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n			}\n		", blending: m, depthTest: false, depthWrite: false });
  }
  function ri2() {
    return new Jn({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: ai2(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			uniform float flipEnvMap;\n\n			varying vec3 vOutputDirection;\n\n			uniform samplerCube envMap;\n\n			void main() {\n\n				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n			}\n		", blending: m, depthTest: false, depthWrite: false });
  }
  function ai2() {
    return "\n\n		precision mediump float;\n		precision mediump int;\n\n		attribute float faceIndex;\n\n		varying vec3 vOutputDirection;\n\n		// RH coordinate system; PMREM face-indexing convention\n		vec3 getDirection( vec2 uv, float face ) {\n\n			uv = 2.0 * uv - 1.0;\n\n			vec3 direction = vec3( uv, 1.0 );\n\n			if ( face == 0.0 ) {\n\n				direction = direction.zyx; // ( 1, v, u ) pos x\n\n			} else if ( face == 1.0 ) {\n\n				direction = direction.xzy;\n				direction.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n			} else if ( face == 2.0 ) {\n\n				direction.x *= -1.0; // ( -u, v, 1 ) pos z\n\n			} else if ( face == 3.0 ) {\n\n				direction = direction.zyx;\n				direction.xz *= -1.0; // ( -1, v, -u ) neg x\n\n			} else if ( face == 4.0 ) {\n\n				direction = direction.xzy;\n				direction.xy *= -1.0; // ( -u, -1, v ) neg y\n\n			} else if ( face == 5.0 ) {\n\n				direction.z *= -1.0; // ( u, v, -1 ) neg z\n\n			}\n\n			return direction;\n\n		}\n\n		void main() {\n\n			vOutputDirection = getDirection( uv, faceIndex );\n			gl_Position = vec4( position, 1.0 );\n\n		}\n	";
  }
  function oi2(e2) {
    let t2 = /* @__PURE__ */ new WeakMap(), n2 = null;
    function i2(e3) {
      const n3 = e3.target;
      n3.removeEventListener("dispose", i2);
      const r2 = t2.get(n3);
      void 0 !== r2 && (t2.delete(n3), r2.dispose());
    }
    return { get: function(r2) {
      if (r2 && r2.isTexture) {
        const a2 = r2.mapping, o2 = a2 === ct || a2 === ut, s2 = a2 === ht || a2 === lt;
        if (o2 || s2) {
          let a3 = t2.get(r2);
          const l2 = void 0 !== a3 ? a3.texture.pmremVersion : 0;
          if (r2.isRenderTargetTexture && r2.pmremVersion !== l2) return null === n2 && (n2 = new ei2(e2)), a3 = o2 ? n2.fromEquirectangular(r2, a3) : n2.fromCubemap(r2, a3), a3.texture.pmremVersion = r2.pmremVersion, t2.set(r2, a3), a3.texture;
          if (void 0 !== a3) return a3.texture;
          {
            const l3 = r2.image;
            return o2 && l3 && l3.height > 0 || s2 && l3 && (function(e3) {
              let t3 = 0;
              const n3 = 6;
              for (let i3 = 0; i3 < n3; i3++) void 0 !== e3[i3] && t3++;
              return t3 === n3;
            })(l3) ? (null === n2 && (n2 = new ei2(e2)), a3 = o2 ? n2.fromEquirectangular(r2) : n2.fromCubemap(r2), a3.texture.pmremVersion = r2.pmremVersion, t2.set(r2, a3), r2.addEventListener("dispose", i2), a3.texture) : null;
          }
        }
      }
      return r2;
    }, dispose: function() {
      t2 = /* @__PURE__ */ new WeakMap(), null !== n2 && (n2.dispose(), n2 = null);
    } };
  }
  function si2(e2) {
    const t2 = {};
    function n2(n3) {
      if (void 0 !== t2[n3]) return t2[n3];
      let i2;
      switch (n3) {
        case "WEBGL_depth_texture":
          i2 = e2.getExtension("WEBGL_depth_texture") || e2.getExtension("MOZ_WEBGL_depth_texture") || e2.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          i2 = e2.getExtension("EXT_texture_filter_anisotropic") || e2.getExtension("MOZ_EXT_texture_filter_anisotropic") || e2.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          i2 = e2.getExtension("WEBGL_compressed_texture_s3tc") || e2.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || e2.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          i2 = e2.getExtension("WEBGL_compressed_texture_pvrtc") || e2.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          i2 = e2.getExtension(n3);
      }
      return t2[n3] = i2, i2;
    }
    return { has: function(e3) {
      return null !== n2(e3);
    }, init: function() {
      n2("EXT_color_buffer_float"), n2("WEBGL_clip_cull_distance"), n2("OES_texture_float_linear"), n2("EXT_color_buffer_half_float"), n2("WEBGL_multisampled_render_to_texture"), n2("WEBGL_render_shared_exponent");
    }, get: function(e3) {
      const t3 = n2(e3);
      return null === t3 && ri("THREE.WebGLRenderer: " + e3 + " extension not supported."), t3;
    } };
  }
  function li2(e2, t2, n2, i2) {
    const r2 = {}, a2 = /* @__PURE__ */ new WeakMap();
    function o2(e3) {
      const s3 = e3.target;
      null !== s3.index && t2.remove(s3.index);
      for (const e4 in s3.attributes) t2.remove(s3.attributes[e4]);
      s3.removeEventListener("dispose", o2), delete r2[s3.id];
      const l2 = a2.get(s3);
      l2 && (t2.remove(l2), a2.delete(s3)), i2.releaseStatesOfGeometry(s3), true === s3.isInstancedBufferGeometry && delete s3._maxInstanceCount, n2.memory.geometries--;
    }
    function s2(e3) {
      const n3 = [], i3 = e3.index, r3 = e3.attributes.position;
      let o3 = 0;
      if (null !== i3) {
        const e4 = i3.array;
        o3 = i3.version;
        for (let t3 = 0, i4 = e4.length; t3 < i4; t3 += 3) {
          const i5 = e4[t3 + 0], r4 = e4[t3 + 1], a3 = e4[t3 + 2];
          n3.push(i5, r4, r4, a3, a3, i5);
        }
      } else {
        if (void 0 === r3) return;
        {
          const e4 = r3.array;
          o3 = r3.version;
          for (let t3 = 0, i4 = e4.length / 3 - 1; t3 < i4; t3 += 3) {
            const e5 = t3 + 0, i5 = t3 + 1, r4 = t3 + 2;
            n3.push(e5, i5, i5, r4, r4, e5);
          }
        }
      }
      const s3 = new (Qs(n3) ? gn : yn)(n3, 1);
      s3.version = o3;
      const l2 = a2.get(e3);
      l2 && t2.remove(l2), a2.set(e3, s3);
    }
    return { get: function(e3, t3) {
      return true === r2[t3.id] || (t3.addEventListener("dispose", o2), r2[t3.id] = true, n2.memory.geometries++), t3;
    }, update: function(n3) {
      const i3 = n3.attributes;
      for (const n4 in i3) t2.update(i3[n4], e2.ARRAY_BUFFER);
    }, getWireframeAttribute: function(e3) {
      const t3 = a2.get(e3);
      if (t3) {
        const n3 = e3.index;
        null !== n3 && t3.version < n3.version && s2(e3);
      } else s2(e3);
      return a2.get(e3);
    } };
  }
  function ci2(e2, t2, n2) {
    let i2, r2, a2;
    function o2(t3, o3, s2) {
      0 !== s2 && (e2.drawElementsInstanced(i2, o3, r2, t3 * a2, s2), n2.update(o3, i2, s2));
    }
    this.setMode = function(e3) {
      i2 = e3;
    }, this.setIndex = function(e3) {
      r2 = e3.type, a2 = e3.bytesPerElement;
    }, this.render = function(t3, o3) {
      e2.drawElements(i2, o3, r2, t3 * a2), n2.update(o3, i2, 1);
    }, this.renderInstances = o2, this.renderMultiDraw = function(e3, a3, o3) {
      if (0 === o3) return;
      t2.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i2, a3, 0, r2, e3, 0, o3);
      let s2 = 0;
      for (let e4 = 0; e4 < o3; e4++) s2 += a3[e4];
      n2.update(s2, i2, 1);
    }, this.renderMultiDrawInstances = function(e3, s2, l2, c2) {
      if (0 === l2) return;
      const d2 = t2.get("WEBGL_multi_draw");
      if (null === d2) for (let t3 = 0; t3 < e3.length; t3++) o2(e3[t3] / a2, s2[t3], c2[t3]);
      else {
        d2.multiDrawElementsInstancedWEBGL(i2, s2, 0, r2, e3, 0, c2, 0, l2);
        let t3 = 0;
        for (let e4 = 0; e4 < l2; e4++) t3 += s2[e4] * c2[e4];
        n2.update(t3, i2, 1);
      }
    };
  }
  function di2(e2) {
    const t2 = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    return { memory: { geometries: 0, textures: 0 }, render: t2, programs: null, autoReset: true, reset: function() {
      t2.calls = 0, t2.triangles = 0, t2.points = 0, t2.lines = 0;
    }, update: function(n2, i2, r2) {
      switch (t2.calls++, i2) {
        case e2.TRIANGLES:
          t2.triangles += r2 * (n2 / 3);
          break;
        case e2.LINES:
          t2.lines += r2 * (n2 / 2);
          break;
        case e2.LINE_STRIP:
          t2.lines += r2 * (n2 - 1);
          break;
        case e2.LINE_LOOP:
          t2.lines += r2 * n2;
          break;
        case e2.POINTS:
          t2.points += r2 * n2;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", i2);
      }
    } };
  }
  function ui2(e2, t2, i2) {
    const r2 = /* @__PURE__ */ new WeakMap(), a2 = new wi();
    return { update: function(o2, s2, l2) {
      const c2 = o2.morphTargetInfluences, d2 = s2.morphAttributes.position || s2.morphAttributes.normal || s2.morphAttributes.color, u2 = void 0 !== d2 ? d2.length : 0;
      let f2 = r2.get(s2);
      if (void 0 === f2 || f2.count !== u2) {
        let b2 = function() {
          R2.dispose(), r2.delete(s2), s2.removeEventListener("dispose", b2);
        };
        void 0 !== f2 && f2.texture.dispose();
        const p2 = void 0 !== s2.morphAttributes.position, m2 = void 0 !== s2.morphAttributes.normal, h2 = void 0 !== s2.morphAttributes.color, _2 = s2.morphAttributes.position || [], g2 = s2.morphAttributes.normal || [], v2 = s2.morphAttributes.color || [];
        let E2 = 0;
        true === p2 && (E2 = 1), true === m2 && (E2 = 2), true === h2 && (E2 = 3);
        let S2 = s2.attributes.position.count * E2, T2 = 1;
        S2 > t2.maxTextureSize && (T2 = Math.ceil(S2 / t2.maxTextureSize), S2 = t2.maxTextureSize);
        const x2 = new Float32Array(S2 * T2 * 4 * u2), R2 = new _i(x2, S2, T2, u2);
        R2.type = Rt, R2.needsUpdate = true;
        const A2 = 4 * E2;
        for (let C2 = 0; C2 < u2; C2++) {
          const L2 = _2[C2], P2 = g2[C2], U2 = v2[C2], w2 = S2 * T2 * 4 * C2;
          for (let D2 = 0; D2 < L2.count; D2++) {
            const y2 = D2 * A2;
            true === p2 && (a2.fromBufferAttribute(L2, D2), x2[w2 + y2 + 0] = a2.x, x2[w2 + y2 + 1] = a2.y, x2[w2 + y2 + 2] = a2.z, x2[w2 + y2 + 3] = 0), true === m2 && (a2.fromBufferAttribute(P2, D2), x2[w2 + y2 + 4] = a2.x, x2[w2 + y2 + 5] = a2.y, x2[w2 + y2 + 6] = a2.z, x2[w2 + y2 + 7] = 0), true === h2 && (a2.fromBufferAttribute(U2, D2), x2[w2 + y2 + 8] = a2.x, x2[w2 + y2 + 9] = a2.y, x2[w2 + y2 + 10] = a2.z, x2[w2 + y2 + 11] = 4 === U2.itemSize ? a2.w : 1);
          }
        }
        f2 = { count: u2, texture: R2, size: new Zs(S2, T2) }, r2.set(s2, f2), s2.addEventListener("dispose", b2);
      }
      if (true === o2.isInstancedMesh && null !== o2.morphTexture) l2.getUniforms().setValue(e2, "morphTexture", o2.morphTexture, i2);
      else {
        let I2 = 0;
        for (let O2 = 0; O2 < c2.length; O2++) I2 += c2[O2];
        const N2 = s2.morphTargetsRelative ? 1 : 1 - I2;
        l2.getUniforms().setValue(e2, "morphTargetBaseInfluence", N2), l2.getUniforms().setValue(e2, "morphTargetInfluences", c2);
      }
      l2.getUniforms().setValue(e2, "morphTargetsTexture", f2.texture, i2), l2.getUniforms().setValue(e2, "morphTargetsTextureSize", f2.size);
    } };
  }
  function fi2(e2, t2, n2, i2) {
    let r2 = /* @__PURE__ */ new WeakMap();
    function a2(e3) {
      const t3 = e3.target;
      t3.removeEventListener("dispose", a2), n2.remove(t3.instanceMatrix), null !== t3.instanceColor && n2.remove(t3.instanceColor);
    }
    return { update: function(o2) {
      const s2 = i2.render.frame, l2 = o2.geometry, c2 = t2.get(o2, l2);
      if (r2.get(c2) !== s2 && (t2.update(c2), r2.set(c2, s2)), o2.isInstancedMesh && (false === o2.hasEventListener("dispose", a2) && o2.addEventListener("dispose", a2), r2.get(o2) !== s2 && (n2.update(o2.instanceMatrix, e2.ARRAY_BUFFER), null !== o2.instanceColor && n2.update(o2.instanceColor, e2.ARRAY_BUFFER), r2.set(o2, s2))), o2.isSkinnedMesh) {
        const e3 = o2.skeleton;
        r2.get(e3) !== s2 && (e3.update(), r2.set(e3, s2));
      }
      return c2;
    }, dispose: function() {
      r2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function xi2(e2, t2, n2) {
    const i2 = e2[0];
    if (i2 <= 0 || i2 > 0) return e2;
    const r2 = t2 * n2;
    let a2 = vi2[r2];
    if (void 0 === a2 && (a2 = new Float32Array(r2), vi2[r2] = a2), 0 !== t2) {
      i2.toArray(a2, 0);
      for (let i3 = 1, r3 = 0; i3 !== t2; ++i3) r3 += n2, e2[i3].toArray(a2, r3);
    }
    return a2;
  }
  function Ri2(e2, t2) {
    if (e2.length !== t2.length) return false;
    for (let n2 = 0, i2 = e2.length; n2 < i2; n2++) if (e2[n2] !== t2[n2]) return false;
    return true;
  }
  function Ai2(e2, t2) {
    for (let n2 = 0, i2 = t2.length; n2 < i2; n2++) e2[n2] = t2[n2];
  }
  function bi2(e2, t2) {
    let n2 = Ei2[t2];
    void 0 === n2 && (n2 = new Int32Array(t2), Ei2[t2] = n2);
    for (let i2 = 0; i2 !== t2; ++i2) n2[i2] = e2.allocateTextureUnit();
    return n2;
  }
  function Ci2(e2, t2) {
    const n2 = this.cache;
    n2[0] !== t2 && (e2.uniform1f(this.addr, t2), n2[0] = t2);
  }
  function Li2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y || (e2.uniform2f(this.addr, t2.x, t2.y), n2[0] = t2.x, n2[1] = t2.y);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform2fv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function Pi2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y && n2[2] === t2.z || (e2.uniform3f(this.addr, t2.x, t2.y, t2.z), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z);
    else if (void 0 !== t2.r) n2[0] === t2.r && n2[1] === t2.g && n2[2] === t2.b || (e2.uniform3f(this.addr, t2.r, t2.g, t2.b), n2[0] = t2.r, n2[1] = t2.g, n2[2] = t2.b);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform3fv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function Ui2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y && n2[2] === t2.z && n2[3] === t2.w || (e2.uniform4f(this.addr, t2.x, t2.y, t2.z, t2.w), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z, n2[3] = t2.w);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform4fv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function wi2(e2, t2) {
    const n2 = this.cache, i2 = t2.elements;
    if (void 0 === i2) {
      if (Ri2(n2, t2)) return;
      e2.uniformMatrix2fv(this.addr, false, t2), Ai2(n2, t2);
    } else {
      if (Ri2(n2, i2)) return;
      Mi2.set(i2), e2.uniformMatrix2fv(this.addr, false, Mi2), Ai2(n2, i2);
    }
  }
  function Di2(e2, t2) {
    const n2 = this.cache, i2 = t2.elements;
    if (void 0 === i2) {
      if (Ri2(n2, t2)) return;
      e2.uniformMatrix3fv(this.addr, false, t2), Ai2(n2, t2);
    } else {
      if (Ri2(n2, i2)) return;
      Ti2.set(i2), e2.uniformMatrix3fv(this.addr, false, Ti2), Ai2(n2, i2);
    }
  }
  function yi2(e2, t2) {
    const n2 = this.cache, i2 = t2.elements;
    if (void 0 === i2) {
      if (Ri2(n2, t2)) return;
      e2.uniformMatrix4fv(this.addr, false, t2), Ai2(n2, t2);
    } else {
      if (Ri2(n2, i2)) return;
      Si2.set(i2), e2.uniformMatrix4fv(this.addr, false, Si2), Ai2(n2, i2);
    }
  }
  function Ii2(e2, t2) {
    const n2 = this.cache;
    n2[0] !== t2 && (e2.uniform1i(this.addr, t2), n2[0] = t2);
  }
  function Ni2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y || (e2.uniform2i(this.addr, t2.x, t2.y), n2[0] = t2.x, n2[1] = t2.y);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform2iv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function Oi2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y && n2[2] === t2.z || (e2.uniform3i(this.addr, t2.x, t2.y, t2.z), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform3iv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function Fi2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y && n2[2] === t2.z && n2[3] === t2.w || (e2.uniform4i(this.addr, t2.x, t2.y, t2.z, t2.w), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z, n2[3] = t2.w);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform4iv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function Bi2(e2, t2) {
    const n2 = this.cache;
    n2[0] !== t2 && (e2.uniform1ui(this.addr, t2), n2[0] = t2);
  }
  function Hi2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y || (e2.uniform2ui(this.addr, t2.x, t2.y), n2[0] = t2.x, n2[1] = t2.y);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform2uiv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function Gi2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y && n2[2] === t2.z || (e2.uniform3ui(this.addr, t2.x, t2.y, t2.z), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform3uiv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function Vi2(e2, t2) {
    const n2 = this.cache;
    if (void 0 !== t2.x) n2[0] === t2.x && n2[1] === t2.y && n2[2] === t2.z && n2[3] === t2.w || (e2.uniform4ui(this.addr, t2.x, t2.y, t2.z, t2.w), n2[0] = t2.x, n2[1] = t2.y, n2[2] = t2.z, n2[3] = t2.w);
    else {
      if (Ri2(n2, t2)) return;
      e2.uniform4uiv(this.addr, t2), Ai2(n2, t2);
    }
  }
  function zi2(e2, t2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    let a2;
    i2[0] !== r2 && (e2.uniform1i(this.addr, r2), i2[0] = r2), this.type === e2.SAMPLER_2D_SHADOW ? (mi2.compareFunction = bs, a2 = mi2) : a2 = pi2, n2.setTexture2D(t2 || a2, r2);
  }
  function ki2(e2, t2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    i2[0] !== r2 && (e2.uniform1i(this.addr, r2), i2[0] = r2), n2.setTexture3D(t2 || _i2, r2);
  }
  function Wi2(e2, t2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    i2[0] !== r2 && (e2.uniform1i(this.addr, r2), i2[0] = r2), n2.setTextureCube(t2 || gi2, r2);
  }
  function Xi2(e2, t2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    i2[0] !== r2 && (e2.uniform1i(this.addr, r2), i2[0] = r2), n2.setTexture2DArray(t2 || hi2, r2);
  }
  function Yi2(e2, t2) {
    e2.uniform1fv(this.addr, t2);
  }
  function ji2(e2, t2) {
    const n2 = xi2(t2, this.size, 2);
    e2.uniform2fv(this.addr, n2);
  }
  function Ki2(e2, t2) {
    const n2 = xi2(t2, this.size, 3);
    e2.uniform3fv(this.addr, n2);
  }
  function qi2(e2, t2) {
    const n2 = xi2(t2, this.size, 4);
    e2.uniform4fv(this.addr, n2);
  }
  function Zi2(e2, t2) {
    const n2 = xi2(t2, this.size, 4);
    e2.uniformMatrix2fv(this.addr, false, n2);
  }
  function $i2(e2, t2) {
    const n2 = xi2(t2, this.size, 9);
    e2.uniformMatrix3fv(this.addr, false, n2);
  }
  function Qi2(e2, t2) {
    const n2 = xi2(t2, this.size, 16);
    e2.uniformMatrix4fv(this.addr, false, n2);
  }
  function Ji2(e2, t2) {
    e2.uniform1iv(this.addr, t2);
  }
  function er2(e2, t2) {
    e2.uniform2iv(this.addr, t2);
  }
  function tr2(e2, t2) {
    e2.uniform3iv(this.addr, t2);
  }
  function nr2(e2, t2) {
    e2.uniform4iv(this.addr, t2);
  }
  function ir2(e2, t2) {
    e2.uniform1uiv(this.addr, t2);
  }
  function rr2(e2, t2) {
    e2.uniform2uiv(this.addr, t2);
  }
  function ar2(e2, t2) {
    e2.uniform3uiv(this.addr, t2);
  }
  function or2(e2, t2) {
    e2.uniform4uiv(this.addr, t2);
  }
  function sr2(e2, t2, n2) {
    const i2 = this.cache, r2 = t2.length, a2 = bi2(n2, r2);
    Ri2(i2, a2) || (e2.uniform1iv(this.addr, a2), Ai2(i2, a2));
    for (let e3 = 0; e3 !== r2; ++e3) n2.setTexture2D(t2[e3] || pi2, a2[e3]);
  }
  function lr2(e2, t2, n2) {
    const i2 = this.cache, r2 = t2.length, a2 = bi2(n2, r2);
    Ri2(i2, a2) || (e2.uniform1iv(this.addr, a2), Ai2(i2, a2));
    for (let e3 = 0; e3 !== r2; ++e3) n2.setTexture3D(t2[e3] || _i2, a2[e3]);
  }
  function cr2(e2, t2, n2) {
    const i2 = this.cache, r2 = t2.length, a2 = bi2(n2, r2);
    Ri2(i2, a2) || (e2.uniform1iv(this.addr, a2), Ai2(i2, a2));
    for (let e3 = 0; e3 !== r2; ++e3) n2.setTextureCube(t2[e3] || gi2, a2[e3]);
  }
  function dr2(e2, t2, n2) {
    const i2 = this.cache, r2 = t2.length, a2 = bi2(n2, r2);
    Ri2(i2, a2) || (e2.uniform1iv(this.addr, a2), Ai2(i2, a2));
    for (let e3 = 0; e3 !== r2; ++e3) n2.setTexture2DArray(t2[e3] || hi2, a2[e3]);
  }
  function hr2(e2, t2) {
    e2.seq.push(t2), e2.map[t2.id] = t2;
  }
  function _r2(e2, t2, n2) {
    const i2 = e2.name, r2 = i2.length;
    for (mr2.lastIndex = 0; ; ) {
      const a2 = mr2.exec(i2), o2 = mr2.lastIndex;
      let s2 = a2[1];
      const l2 = "]" === a2[2], c2 = a2[3];
      if (l2 && (s2 |= 0), void 0 === c2 || "[" === c2 && o2 + 2 === r2) {
        hr2(n2, void 0 === c2 ? new ur2(s2, e2, t2) : new fr2(s2, e2, t2));
        break;
      }
      {
        let e3 = n2.map[s2];
        void 0 === e3 && (e3 = new pr2(s2), hr2(n2, e3)), n2 = e3;
      }
    }
  }
  function vr2(e2, t2, n2) {
    const i2 = e2.createShader(t2);
    return e2.shaderSource(i2, n2), e2.compileShader(i2), i2;
  }
  function Tr2(e2, t2, n2) {
    const i2 = e2.getShaderParameter(t2, e2.COMPILE_STATUS), r2 = e2.getShaderInfoLog(t2).trim();
    if (i2 && "" === r2) return "";
    const a2 = /ERROR: 0:(\d+)/.exec(r2);
    if (a2) {
      const i3 = parseInt(a2[1]);
      return n2.toUpperCase() + "\n\n" + r2 + "\n\n" + (function(e3, t3) {
        const n3 = e3.split("\n"), i4 = [], r3 = Math.max(t3 - 6, 0), a3 = Math.min(t3 + 6, n3.length);
        for (let e4 = r3; e4 < a3; e4++) {
          const r4 = e4 + 1;
          i4.push(`${r4 === t3 ? ">" : " "} ${r4}: ${n3[e4]}`);
        }
        return i4.join("\n");
      })(e2.getShaderSource(t2), i3);
    }
    return r2;
  }
  function Mr2(e2, t2) {
    const n2 = (function(e3) {
      ui._getMatrix(Sr2, ui.workingColorSpace, e3);
      const t3 = `mat3( ${Sr2.elements.map(((e4) => e4.toFixed(4)))} )`;
      switch (ui.getTransfer(e3)) {
        case Qe:
          return [t3, "LinearTransferOETF"];
        case Ke:
          return [t3, "sRGBTransferOETF"];
        default:
          return console.warn("THREE.WebGLProgram: Unsupported color space: ", e3), [t3, "LinearTransferOETF"];
      }
    })(t2);
    return [`vec4 ${e2}( vec4 value ) {`, `	return ${n2[1]}( vec4( value.rgb * ${n2[0]}, value.a ) );`, "}"].join("\n");
  }
  function xr2(e2, t2) {
    let n2;
    switch (t2) {
      case Q:
        n2 = "Linear";
        break;
      case K:
        n2 = "Reinhard";
        break;
      case tt:
        n2 = "Cineon";
        break;
      case et:
        n2 = "ACESFilmic";
        break;
      case it:
        n2 = "AgX";
        break;
      case rt:
        n2 = "Neutral";
        break;
      case st:
        n2 = "Custom";
        break;
      default:
        console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t2), n2 = "Linear";
    }
    return "vec3 " + e2 + "( vec3 color ) { return " + n2 + "ToneMapping( color ); }";
  }
  function Ar2() {
    ui.getLuminanceCoefficients(Rr2);
    return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${Rr2.x.toFixed(4)}, ${Rr2.y.toFixed(4)}, ${Rr2.z.toFixed(4)} );`, "	return dot( weights, rgb );", "}"].join("\n");
  }
  function br2(e2) {
    return "" !== e2;
  }
  function Cr2(e2, t2) {
    const n2 = t2.numSpotLightShadows + t2.numSpotLightMaps - t2.numSpotLightShadowsWithMaps;
    return e2.replace(/NUM_DIR_LIGHTS/g, t2.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t2.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t2.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n2).replace(/NUM_RECT_AREA_LIGHTS/g, t2.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t2.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t2.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t2.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t2.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t2.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t2.numPointLightShadows);
  }
  function Lr2(e2, t2) {
    return e2.replace(/NUM_CLIPPING_PLANES/g, t2.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t2.numClippingPlanes - t2.numClipIntersection);
  }
  function Ur2(e2) {
    return e2.replace(Pr2, Dr2);
  }
  function Dr2(e2, t2) {
    let n2 = wn2[t2];
    if (void 0 === n2) {
      const e3 = wr2.get(t2);
      if (void 0 === e3) throw new Error("Can not resolve #include <" + t2 + ">");
      n2 = wn2[e3], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t2, e3);
    }
    return Ur2(n2);
  }
  function Ir2(e2) {
    return e2.replace(yr2, Nr2);
  }
  function Nr2(e2, t2, n2, i2) {
    let r2 = "";
    for (let e3 = parseInt(t2); e3 < parseInt(n2); e3++) r2 += i2.replace(/\[\s*i\s*\]/g, "[ " + e3 + " ]").replace(/UNROLLED_LOOP_INDEX/g, e3);
    return r2;
  }
  function Or2(e2) {
    let t2 = `precision ${e2.precision} float;
	precision ${e2.precision} int;
	precision ${e2.precision} sampler2D;
	precision ${e2.precision} samplerCube;
	precision ${e2.precision} sampler3D;
	precision ${e2.precision} sampler2DArray;
	precision ${e2.precision} sampler2DShadow;
	precision ${e2.precision} samplerCubeShadow;
	precision ${e2.precision} sampler2DArrayShadow;
	precision ${e2.precision} isampler2D;
	precision ${e2.precision} isampler3D;
	precision ${e2.precision} isamplerCube;
	precision ${e2.precision} isampler2DArray;
	precision ${e2.precision} usampler2D;
	precision ${e2.precision} usampler3D;
	precision ${e2.precision} usamplerCube;
	precision ${e2.precision} usampler2DArray;
	`;
    return "highp" === e2.precision ? t2 += "\n#define HIGH_PRECISION" : "mediump" === e2.precision ? t2 += "\n#define MEDIUM_PRECISION" : "lowp" === e2.precision && (t2 += "\n#define LOW_PRECISION"), t2;
  }
  function Fr2(e2, t2, n2, i2) {
    const r2 = e2.getContext(), o2 = n2.defines;
    let s2 = n2.vertexShader, l2 = n2.fragmentShader;
    const c2 = (function(e3) {
      let t3 = "SHADOWMAP_TYPE_BASIC";
      return e3.shadowMapType === h ? t3 = "SHADOWMAP_TYPE_PCF" : e3.shadowMapType === l ? t3 = "SHADOWMAP_TYPE_PCF_SOFT" : e3.shadowMapType === c && (t3 = "SHADOWMAP_TYPE_VSM"), t3;
    })(n2), d2 = (function(e3) {
      let t3 = "ENVMAP_TYPE_CUBE";
      if (e3.envMap) switch (e3.envMapMode) {
        case ht:
        case lt:
          t3 = "ENVMAP_TYPE_CUBE";
          break;
        case dt:
          t3 = "ENVMAP_TYPE_CUBE_UV";
      }
      return t3;
    })(n2), u2 = (function(e3) {
      let t3 = "ENVMAP_MODE_REFLECTION";
      e3.envMap && e3.envMapMode === lt && (t3 = "ENVMAP_MODE_REFRACTION");
      return t3;
    })(n2), f2 = (function(e3) {
      let t3 = "ENVMAP_BLENDING_NONE";
      if (e3.envMap) switch (e3.combine) {
        case Y:
          t3 = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case Z:
          t3 = "ENVMAP_BLENDING_MIX";
          break;
        case G:
          t3 = "ENVMAP_BLENDING_ADD";
      }
      return t3;
    })(n2), p2 = (function(e3) {
      const t3 = e3.envMapCubeUVHeight;
      if (null === t3) return null;
      const n3 = Math.log2(t3) - 2, i3 = 1 / t3;
      return { texelWidth: 1 / (3 * Math.max(Math.pow(2, n3), 112)), texelHeight: i3, maxMip: n3 };
    })(n2), m2 = (function(e3) {
      return [e3.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", e3.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(br2).join("\n");
    })(n2), h2 = (function(e3) {
      const t3 = [];
      for (const n3 in e3) {
        const i3 = e3[n3];
        false !== i3 && t3.push("#define " + n3 + " " + i3);
      }
      return t3.join("\n");
    })(o2), _2 = r2.createProgram();
    let g2, v2, E2 = n2.glslVersion ? "#version " + n2.glslVersion + "\n" : "";
    n2.isRawShaderMaterial ? (g2 = ["#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, h2].filter(br2).join("\n"), g2.length > 0 && (g2 += "\n"), v2 = ["#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, h2].filter(br2).join("\n"), v2.length > 0 && (v2 += "\n")) : (g2 = [Or2(n2), "#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, h2, n2.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", n2.batching ? "#define USE_BATCHING" : "", n2.batchingColor ? "#define USE_BATCHING_COLOR" : "", n2.instancing ? "#define USE_INSTANCING" : "", n2.instancingColor ? "#define USE_INSTANCING_COLOR" : "", n2.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", n2.useFog && n2.fog ? "#define USE_FOG" : "", n2.useFog && n2.fogExp2 ? "#define FOG_EXP2" : "", n2.map ? "#define USE_MAP" : "", n2.envMap ? "#define USE_ENVMAP" : "", n2.envMap ? "#define " + u2 : "", n2.lightMap ? "#define USE_LIGHTMAP" : "", n2.aoMap ? "#define USE_AOMAP" : "", n2.bumpMap ? "#define USE_BUMPMAP" : "", n2.normalMap ? "#define USE_NORMALMAP" : "", n2.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n2.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n2.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", n2.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n2.anisotropy ? "#define USE_ANISOTROPY" : "", n2.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n2.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n2.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n2.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n2.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n2.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n2.specularMap ? "#define USE_SPECULARMAP" : "", n2.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n2.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n2.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n2.metalnessMap ? "#define USE_METALNESSMAP" : "", n2.alphaMap ? "#define USE_ALPHAMAP" : "", n2.alphaHash ? "#define USE_ALPHAHASH" : "", n2.transmission ? "#define USE_TRANSMISSION" : "", n2.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n2.thicknessMap ? "#define USE_THICKNESSMAP" : "", n2.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n2.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n2.mapUv ? "#define MAP_UV " + n2.mapUv : "", n2.alphaMapUv ? "#define ALPHAMAP_UV " + n2.alphaMapUv : "", n2.lightMapUv ? "#define LIGHTMAP_UV " + n2.lightMapUv : "", n2.aoMapUv ? "#define AOMAP_UV " + n2.aoMapUv : "", n2.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n2.emissiveMapUv : "", n2.bumpMapUv ? "#define BUMPMAP_UV " + n2.bumpMapUv : "", n2.normalMapUv ? "#define NORMALMAP_UV " + n2.normalMapUv : "", n2.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n2.displacementMapUv : "", n2.metalnessMapUv ? "#define METALNESSMAP_UV " + n2.metalnessMapUv : "", n2.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n2.roughnessMapUv : "", n2.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n2.anisotropyMapUv : "", n2.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n2.clearcoatMapUv : "", n2.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n2.clearcoatNormalMapUv : "", n2.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n2.clearcoatRoughnessMapUv : "", n2.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n2.iridescenceMapUv : "", n2.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n2.iridescenceThicknessMapUv : "", n2.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n2.sheenColorMapUv : "", n2.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n2.sheenRoughnessMapUv : "", n2.specularMapUv ? "#define SPECULARMAP_UV " + n2.specularMapUv : "", n2.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n2.specularColorMapUv : "", n2.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n2.specularIntensityMapUv : "", n2.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n2.transmissionMapUv : "", n2.thicknessMapUv ? "#define THICKNESSMAP_UV " + n2.thicknessMapUv : "", n2.vertexTangents && false === n2.flatShading ? "#define USE_TANGENT" : "", n2.vertexColors ? "#define USE_COLOR" : "", n2.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", n2.vertexUv1s ? "#define USE_UV1" : "", n2.vertexUv2s ? "#define USE_UV2" : "", n2.vertexUv3s ? "#define USE_UV3" : "", n2.pointsUvs ? "#define USE_POINTS_UV" : "", n2.flatShading ? "#define FLAT_SHADED" : "", n2.skinning ? "#define USE_SKINNING" : "", n2.morphTargets ? "#define USE_MORPHTARGETS" : "", n2.morphNormals && false === n2.flatShading ? "#define USE_MORPHNORMALS" : "", n2.morphColors ? "#define USE_MORPHCOLORS" : "", n2.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n2.morphTextureStride : "", n2.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n2.morphTargetsCount : "", n2.doubleSided ? "#define DOUBLE_SIDED" : "", n2.flipSided ? "#define FLIP_SIDED" : "", n2.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n2.shadowMapEnabled ? "#define " + c2 : "", n2.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", n2.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n2.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", n2.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", "\n"].filter(br2).join("\n"), v2 = [Or2(n2), "#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, h2, n2.useFog && n2.fog ? "#define USE_FOG" : "", n2.useFog && n2.fogExp2 ? "#define FOG_EXP2" : "", n2.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", n2.map ? "#define USE_MAP" : "", n2.matcap ? "#define USE_MATCAP" : "", n2.envMap ? "#define USE_ENVMAP" : "", n2.envMap ? "#define " + d2 : "", n2.envMap ? "#define " + u2 : "", n2.envMap ? "#define " + f2 : "", p2 ? "#define CUBEUV_TEXEL_WIDTH " + p2.texelWidth : "", p2 ? "#define CUBEUV_TEXEL_HEIGHT " + p2.texelHeight : "", p2 ? "#define CUBEUV_MAX_MIP " + p2.maxMip + ".0" : "", n2.lightMap ? "#define USE_LIGHTMAP" : "", n2.aoMap ? "#define USE_AOMAP" : "", n2.bumpMap ? "#define USE_BUMPMAP" : "", n2.normalMap ? "#define USE_NORMALMAP" : "", n2.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n2.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n2.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n2.anisotropy ? "#define USE_ANISOTROPY" : "", n2.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n2.clearcoat ? "#define USE_CLEARCOAT" : "", n2.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n2.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n2.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n2.dispersion ? "#define USE_DISPERSION" : "", n2.iridescence ? "#define USE_IRIDESCENCE" : "", n2.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n2.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n2.specularMap ? "#define USE_SPECULARMAP" : "", n2.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n2.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n2.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n2.metalnessMap ? "#define USE_METALNESSMAP" : "", n2.alphaMap ? "#define USE_ALPHAMAP" : "", n2.alphaTest ? "#define USE_ALPHATEST" : "", n2.alphaHash ? "#define USE_ALPHAHASH" : "", n2.sheen ? "#define USE_SHEEN" : "", n2.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n2.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n2.transmission ? "#define USE_TRANSMISSION" : "", n2.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n2.thicknessMap ? "#define USE_THICKNESSMAP" : "", n2.vertexTangents && false === n2.flatShading ? "#define USE_TANGENT" : "", n2.vertexColors || n2.instancingColor || n2.batchingColor ? "#define USE_COLOR" : "", n2.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", n2.vertexUv1s ? "#define USE_UV1" : "", n2.vertexUv2s ? "#define USE_UV2" : "", n2.vertexUv3s ? "#define USE_UV3" : "", n2.pointsUvs ? "#define USE_POINTS_UV" : "", n2.gradientMap ? "#define USE_GRADIENTMAP" : "", n2.flatShading ? "#define FLAT_SHADED" : "", n2.doubleSided ? "#define DOUBLE_SIDED" : "", n2.flipSided ? "#define FLIP_SIDED" : "", n2.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n2.shadowMapEnabled ? "#define " + c2 : "", n2.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", n2.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n2.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", n2.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", n2.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", n2.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", n2.toneMapping !== $ ? "#define TONE_MAPPING" : "", n2.toneMapping !== $ ? wn2.tonemapping_pars_fragment : "", n2.toneMapping !== $ ? xr2("toneMapping", n2.toneMapping) : "", n2.dithering ? "#define DITHERING" : "", n2.opaque ? "#define OPAQUE" : "", wn2.colorspace_pars_fragment, Mr2("linearToOutputTexel", n2.outputColorSpace), Ar2(), n2.useDepthPacking ? "#define DEPTH_PACKING " + n2.depthPacking : "", "\n"].filter(br2).join("\n")), s2 = Ur2(s2), s2 = Cr2(s2, n2), s2 = Lr2(s2, n2), l2 = Ur2(l2), l2 = Cr2(l2, n2), l2 = Lr2(l2, n2), s2 = Ir2(s2), l2 = Ir2(l2), true !== n2.isRawShaderMaterial && (E2 = "#version 300 es\n", g2 = [m2, "#define attribute in", "#define varying out", "#define texture2D texture"].join("\n") + "\n" + g2, v2 = ["#define varying in", n2.glslVersion === Ps ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", n2.glslVersion === Ps ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join("\n") + "\n" + v2);
    const S2 = E2 + g2 + s2, T2 = E2 + v2 + l2, M2 = vr2(r2, r2.VERTEX_SHADER, S2), x2 = vr2(r2, r2.FRAGMENT_SHADER, T2);
    function R2(t3) {
      if (e2.debug.checkShaderErrors) {
        const n3 = r2.getProgramInfoLog(_2).trim(), i3 = r2.getShaderInfoLog(M2).trim(), a2 = r2.getShaderInfoLog(x2).trim();
        let o3 = true, s3 = true;
        if (false === r2.getProgramParameter(_2, r2.LINK_STATUS)) if (o3 = false, "function" == typeof e2.debug.onShaderError) e2.debug.onShaderError(r2, _2, M2, x2);
        else {
          const e3 = Tr2(r2, M2, "vertex"), i4 = Tr2(r2, x2, "fragment");
          console.error("THREE.WebGLProgram: Shader Error " + r2.getError() + " - VALIDATE_STATUS " + r2.getProgramParameter(_2, r2.VALIDATE_STATUS) + "\n\nMaterial Name: " + t3.name + "\nMaterial Type: " + t3.type + "\n\nProgram Info Log: " + n3 + "\n" + e3 + "\n" + i4);
        }
        else "" !== n3 ? console.warn("THREE.WebGLProgram: Program Info Log:", n3) : "" !== i3 && "" !== a2 || (s3 = false);
        s3 && (t3.diagnostics = { runnable: o3, programLog: n3, vertexShader: { log: i3, prefix: g2 }, fragmentShader: { log: a2, prefix: v2 } });
      }
      r2.deleteShader(M2), r2.deleteShader(x2), A2 = new gr2(r2, _2), b2 = (function(e3, t4) {
        const n3 = {}, i3 = e3.getProgramParameter(t4, e3.ACTIVE_ATTRIBUTES);
        for (let r3 = 0; r3 < i3; r3++) {
          const i4 = e3.getActiveAttrib(t4, r3), a2 = i4.name;
          let o3 = 1;
          i4.type === e3.FLOAT_MAT2 && (o3 = 2), i4.type === e3.FLOAT_MAT3 && (o3 = 3), i4.type === e3.FLOAT_MAT4 && (o3 = 4), n3[a2] = { type: i4.type, location: e3.getAttribLocation(t4, a2), locationSize: o3 };
        }
        return n3;
      })(r2, _2);
    }
    let A2, b2;
    r2.attachShader(_2, M2), r2.attachShader(_2, x2), void 0 !== n2.index0AttributeName ? r2.bindAttribLocation(_2, 0, n2.index0AttributeName) : true === n2.morphTargets && r2.bindAttribLocation(_2, 0, "position"), r2.linkProgram(_2), this.getUniforms = function() {
      return void 0 === A2 && R2(this), A2;
    }, this.getAttributes = function() {
      return void 0 === b2 && R2(this), b2;
    };
    let P2 = false === n2.rendererExtensionParallelShaderCompile;
    return this.isReady = function() {
      return false === P2 && (P2 = r2.getProgramParameter(_2, 37297)), P2;
    }, this.destroy = function() {
      i2.releaseStatesOfProgram(this), r2.deleteProgram(_2), this.program = void 0;
    }, this.type = n2.shaderType, this.name = n2.shaderName, this.id = Er2++, this.cacheKey = t2, this.usedTimes = 1, this.program = _2, this.vertexShader = M2, this.fragmentShader = x2, this;
  }
  function Vr2(e2, t2, n2, i2, r2, o2, s2) {
    const l2 = new fr(), c2 = new Hr2(), p2 = /* @__PURE__ */ new Set(), m2 = [], h2 = r2.logarithmicDepthBuffer, _2 = r2.vertexTextures;
    let g2 = r2.precision;
    const v2 = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
    function E2(e3) {
      return p2.add(e3), 0 === e3 ? "uv" : `uv${e3}`;
    }
    return { getParameters: function(o3, l3, m3, S2, T2) {
      const M2 = S2.fog, x2 = T2.geometry, R2 = o3.isMeshStandardMaterial ? S2.environment : null, A2 = (o3.isMeshStandardMaterial ? n2 : t2).get(o3.envMap || R2), b2 = A2 && A2.mapping === dt ? A2.image.height : null, C2 = v2[o3.type];
      null !== o3.precision && (g2 = r2.getMaxPrecision(o3.precision), g2 !== o3.precision && console.warn("THREE.WebGLProgram.getParameters:", o3.precision, "not supported, using", g2, "instead."));
      const L2 = x2.morphAttributes.position || x2.morphAttributes.normal || x2.morphAttributes.color, P2 = void 0 !== L2 ? L2.length : 0;
      let w2, D2, y2, I2, N2 = 0;
      if (void 0 !== x2.morphAttributes.position && (N2 = 1), void 0 !== x2.morphAttributes.normal && (N2 = 2), void 0 !== x2.morphAttributes.color && (N2 = 3), C2) {
        const e3 = yn2[C2];
        w2 = e3.vertexShader, D2 = e3.fragmentShader;
      } else w2 = o3.vertexShader, D2 = o3.fragmentShader, c2.update(o3), y2 = c2.getVertexShaderID(o3), I2 = c2.getFragmentShaderID(o3);
      const O2 = e2.getRenderTarget(), F2 = e2.state.buffers.depth.getReversed(), H2 = true === T2.isInstancedMesh, G2 = true === T2.isBatchedMesh, V2 = !!o3.map, z2 = !!o3.matcap, k2 = !!A2, W2 = !!o3.aoMap, X2 = !!o3.lightMap, Y2 = !!o3.bumpMap, j2 = !!o3.normalMap, K2 = !!o3.displacementMap, q2 = !!o3.emissiveMap, Z2 = !!o3.metalnessMap, $2 = !!o3.roughnessMap, Q2 = o3.anisotropy > 0, J2 = o3.clearcoat > 0, ee2 = o3.dispersion > 0, te2 = o3.iridescence > 0, ne2 = o3.sheen > 0, ie2 = o3.transmission > 0, re2 = Q2 && !!o3.anisotropyMap, ae2 = J2 && !!o3.clearcoatMap, oe2 = J2 && !!o3.clearcoatNormalMap, se2 = J2 && !!o3.clearcoatRoughnessMap, le2 = te2 && !!o3.iridescenceMap, ce2 = te2 && !!o3.iridescenceThicknessMap, de2 = ne2 && !!o3.sheenColorMap, he2 = ne2 && !!o3.sheenRoughnessMap, _e2 = !!o3.specularMap, ge2 = !!o3.specularColorMap, ve2 = !!o3.specularIntensityMap, Ee2 = ie2 && !!o3.transmissionMap, Se2 = ie2 && !!o3.thicknessMap, Te2 = !!o3.gradientMap, Me2 = !!o3.alphaMap, xe2 = o3.alphaTest > 0, Re2 = !!o3.alphaHash, Ae2 = !!o3.extensions;
      let be2 = $;
      o3.toneMapped && (null !== O2 && true !== O2.isXRRenderTarget || (be2 = e2.toneMapping));
      const Ce2 = { shaderID: C2, shaderType: o3.type, shaderName: o3.name, vertexShader: w2, fragmentShader: D2, defines: o3.defines, customVertexShaderID: y2, customFragmentShaderID: I2, isRawShaderMaterial: true === o3.isRawShaderMaterial, glslVersion: o3.glslVersion, precision: g2, batching: G2, batchingColor: G2 && null !== T2._colorsTexture, instancing: H2, instancingColor: H2 && null !== T2.instanceColor, instancingMorph: H2 && null !== T2.morphTexture, supportsVertexTextures: _2, outputColorSpace: null === O2 ? e2.outputColorSpace : true === O2.isXRRenderTarget ? O2.texture.colorSpace : $e, alphaToCoverage: !!o3.alphaToCoverage, map: V2, matcap: z2, envMap: k2, envMapMode: k2 && A2.mapping, envMapCubeUVHeight: b2, aoMap: W2, lightMap: X2, bumpMap: Y2, normalMap: j2, displacementMap: _2 && K2, emissiveMap: q2, normalMapObjectSpace: j2 && o3.normalMapType === Ye, normalMapTangentSpace: j2 && o3.normalMapType === Xe, metalnessMap: Z2, roughnessMap: $2, anisotropy: Q2, anisotropyMap: re2, clearcoat: J2, clearcoatMap: ae2, clearcoatNormalMap: oe2, clearcoatRoughnessMap: se2, dispersion: ee2, iridescence: te2, iridescenceMap: le2, iridescenceThicknessMap: ce2, sheen: ne2, sheenColorMap: de2, sheenRoughnessMap: he2, specularMap: _e2, specularColorMap: ge2, specularIntensityMap: ve2, transmission: ie2, transmissionMap: Ee2, thicknessMap: Se2, gradientMap: Te2, opaque: false === o3.transparent && o3.blending === y && false === o3.alphaToCoverage, alphaMap: Me2, alphaTest: xe2, alphaHash: Re2, combine: o3.combine, mapUv: V2 && E2(o3.map.channel), aoMapUv: W2 && E2(o3.aoMap.channel), lightMapUv: X2 && E2(o3.lightMap.channel), bumpMapUv: Y2 && E2(o3.bumpMap.channel), normalMapUv: j2 && E2(o3.normalMap.channel), displacementMapUv: K2 && E2(o3.displacementMap.channel), emissiveMapUv: q2 && E2(o3.emissiveMap.channel), metalnessMapUv: Z2 && E2(o3.metalnessMap.channel), roughnessMapUv: $2 && E2(o3.roughnessMap.channel), anisotropyMapUv: re2 && E2(o3.anisotropyMap.channel), clearcoatMapUv: ae2 && E2(o3.clearcoatMap.channel), clearcoatNormalMapUv: oe2 && E2(o3.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: se2 && E2(o3.clearcoatRoughnessMap.channel), iridescenceMapUv: le2 && E2(o3.iridescenceMap.channel), iridescenceThicknessMapUv: ce2 && E2(o3.iridescenceThicknessMap.channel), sheenColorMapUv: de2 && E2(o3.sheenColorMap.channel), sheenRoughnessMapUv: he2 && E2(o3.sheenRoughnessMap.channel), specularMapUv: _e2 && E2(o3.specularMap.channel), specularColorMapUv: ge2 && E2(o3.specularColorMap.channel), specularIntensityMapUv: ve2 && E2(o3.specularIntensityMap.channel), transmissionMapUv: Ee2 && E2(o3.transmissionMap.channel), thicknessMapUv: Se2 && E2(o3.thicknessMap.channel), alphaMapUv: Me2 && E2(o3.alphaMap.channel), vertexTangents: !!x2.attributes.tangent && (j2 || Q2), vertexColors: o3.vertexColors, vertexAlphas: true === o3.vertexColors && !!x2.attributes.color && 4 === x2.attributes.color.itemSize, pointsUvs: true === T2.isPoints && !!x2.attributes.uv && (V2 || Me2), fog: !!M2, useFog: true === o3.fog, fogExp2: !!M2 && M2.isFogExp2, flatShading: true === o3.flatShading, sizeAttenuation: true === o3.sizeAttenuation, logarithmicDepthBuffer: h2, reverseDepthBuffer: F2, skinning: true === T2.isSkinnedMesh, morphTargets: void 0 !== x2.morphAttributes.position, morphNormals: void 0 !== x2.morphAttributes.normal, morphColors: void 0 !== x2.morphAttributes.color, morphTargetsCount: P2, morphTextureStride: N2, numDirLights: l3.directional.length, numPointLights: l3.point.length, numSpotLights: l3.spot.length, numSpotLightMaps: l3.spotLightMap.length, numRectAreaLights: l3.rectArea.length, numHemiLights: l3.hemi.length, numDirLightShadows: l3.directionalShadowMap.length, numPointLightShadows: l3.pointShadowMap.length, numSpotLightShadows: l3.spotShadowMap.length, numSpotLightShadowsWithMaps: l3.numSpotLightShadowsWithMaps, numLightProbes: l3.numLightProbes, numClippingPlanes: s2.numPlanes, numClipIntersection: s2.numIntersection, dithering: o3.dithering, shadowMapEnabled: e2.shadowMap.enabled && m3.length > 0, shadowMapType: e2.shadowMap.type, toneMapping: be2, decodeVideoTexture: V2 && true === o3.map.isVideoTexture && ui.getTransfer(o3.map.colorSpace) === Ke, decodeVideoTextureEmissive: q2 && true === o3.emissiveMap.isVideoTexture && ui.getTransfer(o3.emissiveMap.colorSpace) === Ke, premultipliedAlpha: o3.premultipliedAlpha, doubleSided: o3.side === p, flipSided: o3.side === d, useDepthPacking: o3.depthPacking >= 0, depthPacking: o3.depthPacking || 0, index0AttributeName: o3.index0AttributeName, extensionClipCullDistance: Ae2 && true === o3.extensions.clipCullDistance && i2.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ae2 && true === o3.extensions.multiDraw || G2) && i2.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: i2.has("KHR_parallel_shader_compile"), customProgramCacheKey: o3.customProgramCacheKey() };
      return Ce2.vertexUv1s = p2.has(1), Ce2.vertexUv2s = p2.has(2), Ce2.vertexUv3s = p2.has(3), p2.clear(), Ce2;
    }, getProgramCacheKey: function(t3) {
      const n3 = [];
      if (t3.shaderID ? n3.push(t3.shaderID) : (n3.push(t3.customVertexShaderID), n3.push(t3.customFragmentShaderID)), void 0 !== t3.defines) for (const e3 in t3.defines) n3.push(e3), n3.push(t3.defines[e3]);
      return false === t3.isRawShaderMaterial && (!(function(e3, t4) {
        e3.push(t4.precision), e3.push(t4.outputColorSpace), e3.push(t4.envMapMode), e3.push(t4.envMapCubeUVHeight), e3.push(t4.mapUv), e3.push(t4.alphaMapUv), e3.push(t4.lightMapUv), e3.push(t4.aoMapUv), e3.push(t4.bumpMapUv), e3.push(t4.normalMapUv), e3.push(t4.displacementMapUv), e3.push(t4.emissiveMapUv), e3.push(t4.metalnessMapUv), e3.push(t4.roughnessMapUv), e3.push(t4.anisotropyMapUv), e3.push(t4.clearcoatMapUv), e3.push(t4.clearcoatNormalMapUv), e3.push(t4.clearcoatRoughnessMapUv), e3.push(t4.iridescenceMapUv), e3.push(t4.iridescenceThicknessMapUv), e3.push(t4.sheenColorMapUv), e3.push(t4.sheenRoughnessMapUv), e3.push(t4.specularMapUv), e3.push(t4.specularColorMapUv), e3.push(t4.specularIntensityMapUv), e3.push(t4.transmissionMapUv), e3.push(t4.thicknessMapUv), e3.push(t4.combine), e3.push(t4.fogExp2), e3.push(t4.sizeAttenuation), e3.push(t4.morphTargetsCount), e3.push(t4.morphAttributeCount), e3.push(t4.numDirLights), e3.push(t4.numPointLights), e3.push(t4.numSpotLights), e3.push(t4.numSpotLightMaps), e3.push(t4.numHemiLights), e3.push(t4.numRectAreaLights), e3.push(t4.numDirLightShadows), e3.push(t4.numPointLightShadows), e3.push(t4.numSpotLightShadows), e3.push(t4.numSpotLightShadowsWithMaps), e3.push(t4.numLightProbes), e3.push(t4.shadowMapType), e3.push(t4.toneMapping), e3.push(t4.numClippingPlanes), e3.push(t4.numClipIntersection), e3.push(t4.depthPacking);
      })(n3, t3), (function(e3, t4) {
        l2.disableAll(), t4.supportsVertexTextures && l2.enable(0);
        t4.instancing && l2.enable(1);
        t4.instancingColor && l2.enable(2);
        t4.instancingMorph && l2.enable(3);
        t4.matcap && l2.enable(4);
        t4.envMap && l2.enable(5);
        t4.normalMapObjectSpace && l2.enable(6);
        t4.normalMapTangentSpace && l2.enable(7);
        t4.clearcoat && l2.enable(8);
        t4.iridescence && l2.enable(9);
        t4.alphaTest && l2.enable(10);
        t4.vertexColors && l2.enable(11);
        t4.vertexAlphas && l2.enable(12);
        t4.vertexUv1s && l2.enable(13);
        t4.vertexUv2s && l2.enable(14);
        t4.vertexUv3s && l2.enable(15);
        t4.vertexTangents && l2.enable(16);
        t4.anisotropy && l2.enable(17);
        t4.alphaHash && l2.enable(18);
        t4.batching && l2.enable(19);
        t4.dispersion && l2.enable(20);
        t4.batchingColor && l2.enable(21);
        e3.push(l2.mask), l2.disableAll(), t4.fog && l2.enable(0);
        t4.useFog && l2.enable(1);
        t4.flatShading && l2.enable(2);
        t4.logarithmicDepthBuffer && l2.enable(3);
        t4.reverseDepthBuffer && l2.enable(4);
        t4.skinning && l2.enable(5);
        t4.morphTargets && l2.enable(6);
        t4.morphNormals && l2.enable(7);
        t4.morphColors && l2.enable(8);
        t4.premultipliedAlpha && l2.enable(9);
        t4.shadowMapEnabled && l2.enable(10);
        t4.doubleSided && l2.enable(11);
        t4.flipSided && l2.enable(12);
        t4.useDepthPacking && l2.enable(13);
        t4.dithering && l2.enable(14);
        t4.transmission && l2.enable(15);
        t4.sheen && l2.enable(16);
        t4.opaque && l2.enable(17);
        t4.pointsUvs && l2.enable(18);
        t4.decodeVideoTexture && l2.enable(19);
        t4.decodeVideoTextureEmissive && l2.enable(20);
        t4.alphaToCoverage && l2.enable(21);
        e3.push(l2.mask);
      })(n3, t3), n3.push(e2.outputColorSpace)), n3.push(t3.customProgramCacheKey), n3.join();
    }, getUniforms: function(e3) {
      const t3 = v2[e3.type];
      let n3;
      if (t3) {
        const e4 = yn2[t3];
        n3 = qn.clone(e4.uniforms);
      } else n3 = e3.uniforms;
      return n3;
    }, acquireProgram: function(t3, n3) {
      let i3;
      for (let e3 = 0, t4 = m2.length; e3 < t4; e3++) {
        const t5 = m2[e3];
        if (t5.cacheKey === n3) {
          i3 = t5, ++i3.usedTimes;
          break;
        }
      }
      return void 0 === i3 && (i3 = new Fr2(e2, n3, t3, o2), m2.push(i3)), i3;
    }, releaseProgram: function(e3) {
      if (0 == --e3.usedTimes) {
        const t3 = m2.indexOf(e3);
        m2[t3] = m2[m2.length - 1], m2.pop(), e3.destroy();
      }
    }, releaseShaderCache: function(e3) {
      c2.remove(e3);
    }, programs: m2, dispose: function() {
      c2.dispose();
    } };
  }
  function zr2() {
    let e2 = /* @__PURE__ */ new WeakMap();
    return { has: function(t2) {
      return e2.has(t2);
    }, get: function(t2) {
      let n2 = e2.get(t2);
      return void 0 === n2 && (n2 = {}, e2.set(t2, n2)), n2;
    }, remove: function(t2) {
      e2.delete(t2);
    }, update: function(t2, n2, i2) {
      e2.get(t2)[n2] = i2;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function kr2(e2, t2) {
    return e2.groupOrder !== t2.groupOrder ? e2.groupOrder - t2.groupOrder : e2.renderOrder !== t2.renderOrder ? e2.renderOrder - t2.renderOrder : e2.material.id !== t2.material.id ? e2.material.id - t2.material.id : e2.z !== t2.z ? e2.z - t2.z : e2.id - t2.id;
  }
  function Wr2(e2, t2) {
    return e2.groupOrder !== t2.groupOrder ? e2.groupOrder - t2.groupOrder : e2.renderOrder !== t2.renderOrder ? e2.renderOrder - t2.renderOrder : e2.z !== t2.z ? t2.z - e2.z : e2.id - t2.id;
  }
  function Xr2() {
    const e2 = [];
    let t2 = 0;
    const n2 = [], i2 = [], r2 = [];
    function a2(n3, i3, r3, a3, o2, s2) {
      let l2 = e2[t2];
      return void 0 === l2 ? (l2 = { id: n3.id, object: n3, geometry: i3, material: r3, groupOrder: a3, renderOrder: n3.renderOrder, z: o2, group: s2 }, e2[t2] = l2) : (l2.id = n3.id, l2.object = n3, l2.geometry = i3, l2.material = r3, l2.groupOrder = a3, l2.renderOrder = n3.renderOrder, l2.z = o2, l2.group = s2), t2++, l2;
    }
    return { opaque: n2, transmissive: i2, transparent: r2, init: function() {
      t2 = 0, n2.length = 0, i2.length = 0, r2.length = 0;
    }, push: function(e3, t3, o2, s2, l2, c2) {
      const d2 = a2(e3, t3, o2, s2, l2, c2);
      o2.transmission > 0 ? i2.push(d2) : true === o2.transparent ? r2.push(d2) : n2.push(d2);
    }, unshift: function(e3, t3, o2, s2, l2, c2) {
      const d2 = a2(e3, t3, o2, s2, l2, c2);
      o2.transmission > 0 ? i2.unshift(d2) : true === o2.transparent ? r2.unshift(d2) : n2.unshift(d2);
    }, finish: function() {
      for (let n3 = t2, i3 = e2.length; n3 < i3; n3++) {
        const t3 = e2[n3];
        if (null === t3.id) break;
        t3.id = null, t3.object = null, t3.geometry = null, t3.material = null, t3.group = null;
      }
    }, sort: function(e3, t3) {
      n2.length > 1 && n2.sort(e3 || kr2), i2.length > 1 && i2.sort(t3 || Wr2), r2.length > 1 && r2.sort(t3 || Wr2);
    } };
  }
  function Yr2() {
    let e2 = /* @__PURE__ */ new WeakMap();
    return { get: function(t2, n2) {
      const i2 = e2.get(t2);
      let r2;
      return void 0 === i2 ? (r2 = new Xr2(), e2.set(t2, [r2])) : n2 >= i2.length ? (r2 = new Xr2(), i2.push(r2)) : r2 = i2[n2], r2;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function jr2() {
    const t2 = {};
    return { get: function(n2) {
      if (void 0 !== t2[n2.id]) return t2[n2.id];
      let i2;
      switch (n2.type) {
        case "DirectionalLight":
          i2 = { direction: new Ii(), color: new $r() };
          break;
        case "SpotLight":
          i2 = { position: new Ii(), direction: new Ii(), color: new $r(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
          break;
        case "PointLight":
          i2 = { position: new Ii(), color: new $r(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          i2 = { direction: new Ii(), skyColor: new $r(), groundColor: new $r() };
          break;
        case "RectAreaLight":
          i2 = { color: new $r(), position: new Ii(), halfWidth: new Ii(), halfHeight: new Ii() };
      }
      return t2[n2.id] = i2, i2;
    } };
  }
  function qr2(e2, t2) {
    return (t2.castShadow ? 2 : 0) - (e2.castShadow ? 2 : 0) + (t2.map ? 1 : 0) - (e2.map ? 1 : 0);
  }
  function Zr2(e2) {
    const t2 = new jr2(), i2 = /* @__PURE__ */ (function() {
      const e3 = {};
      return { get: function(t3) {
        if (void 0 !== e3[t3.id]) return e3[t3.id];
        let i3;
        switch (t3.type) {
          case "DirectionalLight":
          case "SpotLight":
            i3 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Zs() };
            break;
          case "PointLight":
            i3 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Zs(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        }
        return e3[t3.id] = i3, i3;
      } };
    })(), a2 = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
    for (let e3 = 0; e3 < 9; e3++) a2.probe.push(new Ii());
    const o2 = new Ii(), s2 = new nr(), l2 = new nr();
    return { setup: function(n2) {
      let r2 = 0, o3 = 0, s3 = 0;
      for (let e3 = 0; e3 < 9; e3++) a2.probe[e3].set(0, 0, 0);
      let l3 = 0, c2 = 0, d2 = 0, u2 = 0, f2 = 0, p2 = 0, m2 = 0, h2 = 0, _2 = 0, g2 = 0, v2 = 0;
      n2.sort(qr2);
      for (let e3 = 0, E3 = n2.length; e3 < E3; e3++) {
        const E4 = n2[e3], S2 = E4.color, T2 = E4.intensity, M2 = E4.distance, x2 = E4.shadow && E4.shadow.map ? E4.shadow.map.texture : null;
        if (E4.isAmbientLight) r2 += S2.r * T2, o3 += S2.g * T2, s3 += S2.b * T2;
        else if (E4.isLightProbe) {
          for (let e4 = 0; e4 < 9; e4++) a2.probe[e4].addScaledVector(E4.sh.coefficients[e4], T2);
          v2++;
        } else if (E4.isDirectionalLight) {
          const e4 = t2.get(E4);
          if (e4.color.copy(E4.color).multiplyScalar(E4.intensity), E4.castShadow) {
            const e5 = E4.shadow, t3 = i2.get(E4);
            t3.shadowIntensity = e5.intensity, t3.shadowBias = e5.bias, t3.shadowNormalBias = e5.normalBias, t3.shadowRadius = e5.radius, t3.shadowMapSize = e5.mapSize, a2.directionalShadow[l3] = t3, a2.directionalShadowMap[l3] = x2, a2.directionalShadowMatrix[l3] = E4.shadow.matrix, p2++;
          }
          a2.directional[l3] = e4, l3++;
        } else if (E4.isSpotLight) {
          const e4 = t2.get(E4);
          e4.position.setFromMatrixPosition(E4.matrixWorld), e4.color.copy(S2).multiplyScalar(T2), e4.distance = M2, e4.coneCos = Math.cos(E4.angle), e4.penumbraCos = Math.cos(E4.angle * (1 - E4.penumbra)), e4.decay = E4.decay, a2.spot[d2] = e4;
          const n3 = E4.shadow;
          if (E4.map && (a2.spotLightMap[_2] = E4.map, _2++, n3.updateMatrices(E4), E4.castShadow && g2++), a2.spotLightMatrix[d2] = n3.matrix, E4.castShadow) {
            const e5 = i2.get(E4);
            e5.shadowIntensity = n3.intensity, e5.shadowBias = n3.bias, e5.shadowNormalBias = n3.normalBias, e5.shadowRadius = n3.radius, e5.shadowMapSize = n3.mapSize, a2.spotShadow[d2] = e5, a2.spotShadowMap[d2] = x2, h2++;
          }
          d2++;
        } else if (E4.isRectAreaLight) {
          const e4 = t2.get(E4);
          e4.color.copy(S2).multiplyScalar(T2), e4.halfWidth.set(0.5 * E4.width, 0, 0), e4.halfHeight.set(0, 0.5 * E4.height, 0), a2.rectArea[u2] = e4, u2++;
        } else if (E4.isPointLight) {
          const e4 = t2.get(E4);
          if (e4.color.copy(E4.color).multiplyScalar(E4.intensity), e4.distance = E4.distance, e4.decay = E4.decay, E4.castShadow) {
            const e5 = E4.shadow, t3 = i2.get(E4);
            t3.shadowIntensity = e5.intensity, t3.shadowBias = e5.bias, t3.shadowNormalBias = e5.normalBias, t3.shadowRadius = e5.radius, t3.shadowMapSize = e5.mapSize, t3.shadowCameraNear = e5.camera.near, t3.shadowCameraFar = e5.camera.far, a2.pointShadow[c2] = t3, a2.pointShadowMap[c2] = x2, a2.pointShadowMatrix[c2] = E4.shadow.matrix, m2++;
          }
          a2.point[c2] = e4, c2++;
        } else if (E4.isHemisphereLight) {
          const e4 = t2.get(E4);
          e4.skyColor.copy(E4.color).multiplyScalar(T2), e4.groundColor.copy(E4.groundColor).multiplyScalar(T2), a2.hemi[f2] = e4, f2++;
        }
      }
      u2 > 0 && (true === e2.has("OES_texture_float_linear") ? (a2.rectAreaLTC1 = Dn2.LTC_FLOAT_1, a2.rectAreaLTC2 = Dn2.LTC_FLOAT_2) : (a2.rectAreaLTC1 = Dn2.LTC_HALF_1, a2.rectAreaLTC2 = Dn2.LTC_HALF_2)), a2.ambient[0] = r2, a2.ambient[1] = o3, a2.ambient[2] = s3;
      const E2 = a2.hash;
      E2.directionalLength === l3 && E2.pointLength === c2 && E2.spotLength === d2 && E2.rectAreaLength === u2 && E2.hemiLength === f2 && E2.numDirectionalShadows === p2 && E2.numPointShadows === m2 && E2.numSpotShadows === h2 && E2.numSpotMaps === _2 && E2.numLightProbes === v2 || (a2.directional.length = l3, a2.spot.length = d2, a2.rectArea.length = u2, a2.point.length = c2, a2.hemi.length = f2, a2.directionalShadow.length = p2, a2.directionalShadowMap.length = p2, a2.pointShadow.length = m2, a2.pointShadowMap.length = m2, a2.spotShadow.length = h2, a2.spotShadowMap.length = h2, a2.directionalShadowMatrix.length = p2, a2.pointShadowMatrix.length = m2, a2.spotLightMatrix.length = h2 + _2 - g2, a2.spotLightMap.length = _2, a2.numSpotLightShadowsWithMaps = g2, a2.numLightProbes = v2, E2.directionalLength = l3, E2.pointLength = c2, E2.spotLength = d2, E2.rectAreaLength = u2, E2.hemiLength = f2, E2.numDirectionalShadows = p2, E2.numPointShadows = m2, E2.numSpotShadows = h2, E2.numSpotMaps = _2, E2.numLightProbes = v2, a2.version = Kr2++);
    }, setupView: function(e3, t3) {
      let n2 = 0, i3 = 0, r2 = 0, c2 = 0, d2 = 0;
      const u2 = t3.matrixWorldInverse;
      for (let t4 = 0, f2 = e3.length; t4 < f2; t4++) {
        const f3 = e3[t4];
        if (f3.isDirectionalLight) {
          const e4 = a2.directional[n2];
          e4.direction.setFromMatrixPosition(f3.matrixWorld), o2.setFromMatrixPosition(f3.target.matrixWorld), e4.direction.sub(o2), e4.direction.transformDirection(u2), n2++;
        } else if (f3.isSpotLight) {
          const e4 = a2.spot[r2];
          e4.position.setFromMatrixPosition(f3.matrixWorld), e4.position.applyMatrix4(u2), e4.direction.setFromMatrixPosition(f3.matrixWorld), o2.setFromMatrixPosition(f3.target.matrixWorld), e4.direction.sub(o2), e4.direction.transformDirection(u2), r2++;
        } else if (f3.isRectAreaLight) {
          const e4 = a2.rectArea[c2];
          e4.position.setFromMatrixPosition(f3.matrixWorld), e4.position.applyMatrix4(u2), l2.identity(), s2.copy(f3.matrixWorld), s2.premultiply(u2), l2.extractRotation(s2), e4.halfWidth.set(0.5 * f3.width, 0, 0), e4.halfHeight.set(0, 0.5 * f3.height, 0), e4.halfWidth.applyMatrix4(l2), e4.halfHeight.applyMatrix4(l2), c2++;
        } else if (f3.isPointLight) {
          const e4 = a2.point[i3];
          e4.position.setFromMatrixPosition(f3.matrixWorld), e4.position.applyMatrix4(u2), i3++;
        } else if (f3.isHemisphereLight) {
          const e4 = a2.hemi[d2];
          e4.direction.setFromMatrixPosition(f3.matrixWorld), e4.direction.transformDirection(u2), d2++;
        }
      }
    }, state: a2 };
  }
  function $r2(e2) {
    const t2 = new Zr2(e2), n2 = [], i2 = [];
    const r2 = { lightsArray: n2, shadowsArray: i2, camera: null, lights: t2, transmissionRenderTarget: {} };
    return { init: function(e3) {
      r2.camera = e3, n2.length = 0, i2.length = 0;
    }, state: r2, setupLights: function() {
      t2.setup(n2);
    }, setupLightsView: function(e3) {
      t2.setupView(n2, e3);
    }, pushLight: function(e3) {
      n2.push(e3);
    }, pushShadow: function(e3) {
      i2.push(e3);
    } };
  }
  function Qr2(e2) {
    let t2 = /* @__PURE__ */ new WeakMap();
    return { get: function(n2, i2 = 0) {
      const r2 = t2.get(n2);
      let a2;
      return void 0 === r2 ? (a2 = new $r2(e2), t2.set(n2, [a2])) : i2 >= r2.length ? (a2 = new $r2(e2), r2.push(a2)) : a2 = r2[i2], a2;
    }, dispose: function() {
      t2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function Jr2(e2, t2, i2) {
    let r2 = new ra();
    const a2 = new Zs(), s2 = new Zs(), c2 = new wi(), u2 = new Bl({ depthPacking: He }), f2 = new kl(), p2 = {}, h2 = i2.maxTextureSize, _2 = { [u]: d, [d]: u, [p]: p }, g2 = new Jn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Zs() }, radius: { value: 4 } }, vertexShader: "void main() {\n	gl_Position = vec4( position, 1.0 );\n}", fragmentShader: "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( squared_mean - mean * mean );\n	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}" }), v2 = g2.clone();
    v2.defines.HORIZONTAL_PASS = 1;
    const E2 = new zn();
    E2.setAttribute("position", new cn(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    const S2 = new Vn(E2, g2), T2 = this;
    this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = h;
    let M2 = this.type;
    function x2(n2, i3) {
      const r3 = t2.update(S2);
      g2.defines.VSM_SAMPLES !== n2.blurSamples && (g2.defines.VSM_SAMPLES = n2.blurSamples, v2.defines.VSM_SAMPLES = n2.blurSamples, g2.needsUpdate = true, v2.needsUpdate = true), null === n2.mapPass && (n2.mapPass = new Si(a2.x, a2.y)), g2.uniforms.shadow_pass.value = n2.map.texture, g2.uniforms.resolution.value = n2.mapSize, g2.uniforms.radius.value = n2.radius, e2.setRenderTarget(n2.mapPass), e2.clear(), e2.renderBufferDirect(i3, null, r3, g2, S2, null), v2.uniforms.shadow_pass.value = n2.mapPass.texture, v2.uniforms.resolution.value = n2.mapSize, v2.uniforms.radius.value = n2.radius, e2.setRenderTarget(n2.map), e2.clear(), e2.renderBufferDirect(i3, null, r3, v2, S2, null);
    }
    function R2(t3, n2, i3, r3) {
      let a3 = null;
      const o2 = true === i3.isPointLight ? t3.customDistanceMaterial : t3.customDepthMaterial;
      if (void 0 !== o2) a3 = o2;
      else if (a3 = true === i3.isPointLight ? f2 : u2, e2.localClippingEnabled && true === n2.clipShadows && Array.isArray(n2.clippingPlanes) && 0 !== n2.clippingPlanes.length || n2.displacementMap && 0 !== n2.displacementScale || n2.alphaMap && n2.alphaTest > 0 || n2.map && n2.alphaTest > 0) {
        const e3 = a3.uuid, t4 = n2.uuid;
        let i4 = p2[e3];
        void 0 === i4 && (i4 = {}, p2[e3] = i4);
        let r4 = i4[t4];
        void 0 === r4 && (r4 = a3.clone(), i4[t4] = r4, n2.addEventListener("dispose", b2)), a3 = r4;
      }
      if (a3.visible = n2.visible, a3.wireframe = n2.wireframe, a3.side = r3 === c ? null !== n2.shadowSide ? n2.shadowSide : n2.side : null !== n2.shadowSide ? n2.shadowSide : _2[n2.side], a3.alphaMap = n2.alphaMap, a3.alphaTest = n2.alphaTest, a3.map = n2.map, a3.clipShadows = n2.clipShadows, a3.clippingPlanes = n2.clippingPlanes, a3.clipIntersection = n2.clipIntersection, a3.displacementMap = n2.displacementMap, a3.displacementScale = n2.displacementScale, a3.displacementBias = n2.displacementBias, a3.wireframeLinewidth = n2.wireframeLinewidth, a3.linewidth = n2.linewidth, true === i3.isPointLight && true === a3.isMeshDistanceMaterial) {
        e2.properties.get(a3).light = i3;
      }
      return a3;
    }
    function A2(n2, i3, a3, o2, s3) {
      if (false === n2.visible) return;
      if (n2.layers.test(i3.layers) && (n2.isMesh || n2.isLine || n2.isPoints) && (n2.castShadow || n2.receiveShadow && s3 === c) && (!n2.frustumCulled || r2.intersectsObject(n2))) {
        n2.modelViewMatrix.multiplyMatrices(a3.matrixWorldInverse, n2.matrixWorld);
        const r3 = t2.update(n2), l3 = n2.material;
        if (Array.isArray(l3)) {
          const t3 = r3.groups;
          for (let c3 = 0, d2 = t3.length; c3 < d2; c3++) {
            const d3 = t3[c3], u3 = l3[d3.materialIndex];
            if (u3 && u3.visible) {
              const t4 = R2(n2, u3, o2, s3);
              n2.onBeforeShadow(e2, n2, i3, a3, r3, t4, d3), e2.renderBufferDirect(a3, null, r3, t4, n2, d3), n2.onAfterShadow(e2, n2, i3, a3, r3, t4, d3);
            }
          }
        } else if (l3.visible) {
          const t3 = R2(n2, l3, o2, s3);
          n2.onBeforeShadow(e2, n2, i3, a3, r3, t3, null), e2.renderBufferDirect(a3, null, r3, t3, n2, null), n2.onAfterShadow(e2, n2, i3, a3, r3, t3, null);
        }
      }
      const l2 = n2.children;
      for (let e3 = 0, t3 = l2.length; e3 < t3; e3++) A2(l2[e3], i3, a3, o2, s3);
    }
    function b2(e3) {
      e3.target.removeEventListener("dispose", b2);
      for (const t3 in p2) {
        const n2 = p2[t3], i3 = e3.target.uuid;
        if (i3 in n2) {
          n2[i3].dispose(), delete n2[i3];
        }
      }
    }
    this.render = function(t3, n2, i3) {
      if (false === T2.enabled) return;
      if (false === T2.autoUpdate && false === T2.needsUpdate) return;
      if (0 === t3.length) return;
      const o2 = e2.getRenderTarget(), l2 = e2.getActiveCubeFace(), d2 = e2.getActiveMipmapLevel(), u3 = e2.state;
      u3.setBlending(m), u3.buffers.color.setClear(1, 1, 1, 1), u3.buffers.depth.setTest(true), u3.setScissorTest(false);
      const f3 = M2 !== c && this.type === c, p3 = M2 === c && this.type !== c;
      for (let o3 = 0, l3 = t3.length; o3 < l3; o3++) {
        const l4 = t3[o3], d3 = l4.shadow;
        if (void 0 === d3) {
          console.warn("THREE.WebGLShadowMap:", l4, "has no shadow.");
          continue;
        }
        if (false === d3.autoUpdate && false === d3.needsUpdate) continue;
        a2.copy(d3.mapSize);
        const m2 = d3.getFrameExtents();
        if (a2.multiply(m2), s2.copy(d3.mapSize), (a2.x > h2 || a2.y > h2) && (a2.x > h2 && (s2.x = Math.floor(h2 / m2.x), a2.x = s2.x * m2.x, d3.mapSize.x = s2.x), a2.y > h2 && (s2.y = Math.floor(h2 / m2.y), a2.y = s2.y * m2.y, d3.mapSize.y = s2.y)), null === d3.map || true === f3 || true === p3) {
          const e3 = this.type !== c ? { minFilter: ft, magFilter: ft } : {};
          null !== d3.map && d3.map.dispose(), d3.map = new Si(a2.x, a2.y, e3), d3.map.texture.name = l4.name + ".shadowMap", d3.camera.updateProjectionMatrix();
        }
        e2.setRenderTarget(d3.map), e2.clear();
        const _3 = d3.getViewportCount();
        for (let e3 = 0; e3 < _3; e3++) {
          const t4 = d3.getViewport(e3);
          c2.set(s2.x * t4.x, s2.y * t4.y, s2.x * t4.z, s2.y * t4.w), u3.viewport(c2), d3.updateMatrices(l4, e3), r2 = d3.getFrustum(), A2(n2, i3, d3.camera, l4, this.type);
        }
        true !== d3.isPointLightShadow && this.type === c && x2(d3, i3), d3.needsUpdate = false;
      }
      M2 = this.type, T2.needsUpdate = false, e2.setRenderTarget(o2, l2, d2);
    };
  }
  function ta2(t2, n2) {
    const i2 = new function() {
      let e2 = false;
      const n3 = new wi();
      let i3 = null;
      const r3 = new wi(0, 0, 0, 0);
      return { setMask: function(n4) {
        i3 === n4 || e2 || (t2.colorMask(n4, n4, n4, n4), i3 = n4);
      }, setLocked: function(t3) {
        e2 = t3;
      }, setClear: function(e3, i4, a3, o3, s3) {
        true === s3 && (e3 *= o3, i4 *= o3, a3 *= o3), n3.set(e3, i4, a3, o3), false === r3.equals(n3) && (t2.clearColor(e3, i4, a3, o3), r3.copy(n3));
      }, reset: function() {
        e2 = false, i3 = null, r3.set(-1, 0, 0, 0);
      } };
    }(), r2 = new function() {
      let e2 = false, i3 = false, r3 = null, a3 = null, o3 = null;
      return { setReversed: function(e3) {
        if (i3 !== e3) {
          const e4 = n2.get("EXT_clip_control");
          i3 ? e4.clipControlEXT(e4.LOWER_LEFT_EXT, e4.ZERO_TO_ONE_EXT) : e4.clipControlEXT(e4.LOWER_LEFT_EXT, e4.NEGATIVE_ONE_TO_ONE_EXT);
          const t3 = o3;
          o3 = null, this.setClear(t3);
        }
        i3 = e3;
      }, getReversed: function() {
        return i3;
      }, setTest: function(e3) {
        e3 ? W2(t2.DEPTH_TEST) : X2(t2.DEPTH_TEST);
      }, setMask: function(n3) {
        r3 === n3 || e2 || (t2.depthMask(n3), r3 = n3);
      }, setFunc: function(e3) {
        if (i3 && (e3 = ea2[e3]), a3 !== e3) {
          switch (e3) {
            case W:
              t2.depthFunc(t2.NEVER);
              break;
            case j:
              t2.depthFunc(t2.ALWAYS);
              break;
            case U:
              t2.depthFunc(t2.LESS);
              break;
            case D:
              t2.depthFunc(t2.LEQUAL);
              break;
            case H:
              t2.depthFunc(t2.EQUAL);
              break;
            case q:
              t2.depthFunc(t2.GEQUAL);
              break;
            case J:
              t2.depthFunc(t2.GREATER);
              break;
            case X:
              t2.depthFunc(t2.NOTEQUAL);
              break;
            default:
              t2.depthFunc(t2.LEQUAL);
          }
          a3 = e3;
        }
      }, setLocked: function(t3) {
        e2 = t3;
      }, setClear: function(e3) {
        o3 !== e3 && (i3 && (e3 = 1 - e3), t2.clearDepth(e3), o3 = e3);
      }, reset: function() {
        e2 = false, r3 = null, a3 = null, o3 = null, i3 = false;
      } };
    }(), a2 = new function() {
      let e2 = false, n3 = null, i3 = null, r3 = null, a3 = null, o3 = null, s3 = null, l3 = null, c3 = null;
      return { setTest: function(n4) {
        e2 || (n4 ? W2(t2.STENCIL_TEST) : X2(t2.STENCIL_TEST));
      }, setMask: function(i4) {
        n3 === i4 || e2 || (t2.stencilMask(i4), n3 = i4);
      }, setFunc: function(e3, n4, o4) {
        i3 === e3 && r3 === n4 && a3 === o4 || (t2.stencilFunc(e3, n4, o4), i3 = e3, r3 = n4, a3 = o4);
      }, setOp: function(e3, n4, i4) {
        o3 === e3 && s3 === n4 && l3 === i4 || (t2.stencilOp(e3, n4, i4), o3 = e3, s3 = n4, l3 = i4);
      }, setLocked: function(t3) {
        e2 = t3;
      }, setClear: function(e3) {
        c3 !== e3 && (t2.clearStencil(e3), c3 = e3);
      }, reset: function() {
        e2 = false, n3 = null, i3 = null, r3 = null, a3 = null, o3 = null, s3 = null, l3 = null, c3 = null;
      } };
    }(), o2 = /* @__PURE__ */ new WeakMap(), s2 = /* @__PURE__ */ new WeakMap();
    let l2 = {}, c2 = {}, u2 = /* @__PURE__ */ new WeakMap(), f2 = [], p2 = null, m2 = false, h2 = null, _2 = null, g2 = null, v2 = null, E2 = null, S2 = null, T2 = null, M2 = new $r(0, 0, 0), x2 = 0, R2 = false, A2 = null, b2 = null, C2 = null, L2 = null, P2 = null;
    const U2 = t2.getParameter(t2.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
    let w2 = false, D2 = 0;
    const y2 = t2.getParameter(t2.VERSION);
    -1 !== y2.indexOf("WebGL") ? (D2 = parseFloat(/^WebGL (\d)/.exec(y2)[1]), w2 = D2 >= 1) : -1 !== y2.indexOf("OpenGL ES") && (D2 = parseFloat(/^OpenGL ES (\d)/.exec(y2)[1]), w2 = D2 >= 2);
    let I2 = null, O2 = {};
    const F2 = t2.getParameter(t2.SCISSOR_BOX), B2 = t2.getParameter(t2.VIEWPORT), H2 = new wi().fromArray(F2), G2 = new wi().fromArray(B2);
    function V2(e2, n3, i3, r3) {
      const a3 = new Uint8Array(4), o3 = t2.createTexture();
      t2.bindTexture(e2, o3), t2.texParameteri(e2, t2.TEXTURE_MIN_FILTER, t2.NEAREST), t2.texParameteri(e2, t2.TEXTURE_MAG_FILTER, t2.NEAREST);
      for (let o4 = 0; o4 < i3; o4++) e2 === t2.TEXTURE_3D || e2 === t2.TEXTURE_2D_ARRAY ? t2.texImage3D(n3, 0, t2.RGBA, 1, 1, r3, 0, t2.RGBA, t2.UNSIGNED_BYTE, a3) : t2.texImage2D(n3 + o4, 0, t2.RGBA, 1, 1, 0, t2.RGBA, t2.UNSIGNED_BYTE, a3);
      return o3;
    }
    const z2 = {};
    function W2(e2) {
      true !== l2[e2] && (t2.enable(e2), l2[e2] = true);
    }
    function X2(e2) {
      false !== l2[e2] && (t2.disable(e2), l2[e2] = false);
    }
    z2[t2.TEXTURE_2D] = V2(t2.TEXTURE_2D, t2.TEXTURE_2D, 1), z2[t2.TEXTURE_CUBE_MAP] = V2(t2.TEXTURE_CUBE_MAP, t2.TEXTURE_CUBE_MAP_POSITIVE_X, 6), z2[t2.TEXTURE_2D_ARRAY] = V2(t2.TEXTURE_2D_ARRAY, t2.TEXTURE_2D_ARRAY, 1, 1), z2[t2.TEXTURE_3D] = V2(t2.TEXTURE_3D, t2.TEXTURE_3D, 1, 1), i2.setClear(0, 0, 0, 1), r2.setClear(1), a2.setClear(0), W2(t2.DEPTH_TEST), r2.setFunc(D), q2(false), Z2(r), W2(t2.CULL_FACE), K2(m);
    const Y2 = { [v]: t2.FUNC_ADD, [w]: t2.FUNC_SUBTRACT, [M]: t2.FUNC_REVERSE_SUBTRACT };
    Y2[S] = t2.MIN, Y2[_] = t2.MAX;
    const j2 = { [A]: t2.ZERO, [T]: t2.ONE, [z]: t2.SRC_COLOR, [I]: t2.SRC_ALPHA, [O]: t2.SRC_ALPHA_SATURATE, [E]: t2.DST_COLOR, [k]: t2.DST_ALPHA, [C]: t2.ONE_MINUS_SRC_COLOR, [B]: t2.ONE_MINUS_SRC_ALPHA, [P]: t2.ONE_MINUS_DST_COLOR, [R]: t2.ONE_MINUS_DST_ALPHA, [F]: t2.CONSTANT_COLOR, [N]: t2.ONE_MINUS_CONSTANT_COLOR, [L]: t2.CONSTANT_ALPHA, [V]: t2.ONE_MINUS_CONSTANT_ALPHA };
    function K2(e2, n3, i3, r3, a3, o3, s3, l3, c3, d2) {
      if (e2 !== m) {
        if (false === m2 && (W2(t2.BLEND), m2 = true), e2 === b) a3 = a3 || n3, o3 = o3 || i3, s3 = s3 || r3, n3 === _2 && a3 === E2 || (t2.blendEquationSeparate(Y2[n3], Y2[a3]), _2 = n3, E2 = a3), i3 === g2 && r3 === v2 && o3 === S2 && s3 === T2 || (t2.blendFuncSeparate(j2[i3], j2[r3], j2[o3], j2[s3]), g2 = i3, v2 = r3, S2 = o3, T2 = s3), false !== l3.equals(M2) && c3 === x2 || (t2.blendColor(l3.r, l3.g, l3.b, c3), M2.copy(l3), x2 = c3), h2 = e2, R2 = false;
        else if (e2 !== h2 || d2 !== R2) {
          if (_2 === v && E2 === v || (t2.blendEquation(t2.FUNC_ADD), _2 = v, E2 = v), d2) switch (e2) {
            case y:
              t2.blendFuncSeparate(t2.ONE, t2.ONE_MINUS_SRC_ALPHA, t2.ONE, t2.ONE_MINUS_SRC_ALPHA);
              break;
            case f:
              t2.blendFunc(t2.ONE, t2.ONE);
              break;
            case g:
              t2.blendFuncSeparate(t2.ZERO, t2.ONE_MINUS_SRC_COLOR, t2.ZERO, t2.ONE);
              break;
            case x:
              t2.blendFuncSeparate(t2.ZERO, t2.SRC_COLOR, t2.ZERO, t2.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e2);
          }
          else switch (e2) {
            case y:
              t2.blendFuncSeparate(t2.SRC_ALPHA, t2.ONE_MINUS_SRC_ALPHA, t2.ONE, t2.ONE_MINUS_SRC_ALPHA);
              break;
            case f:
              t2.blendFunc(t2.SRC_ALPHA, t2.ONE);
              break;
            case g:
              t2.blendFuncSeparate(t2.ZERO, t2.ONE_MINUS_SRC_COLOR, t2.ZERO, t2.ONE);
              break;
            case x:
              t2.blendFunc(t2.ZERO, t2.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e2);
          }
          g2 = null, v2 = null, S2 = null, T2 = null, M2.set(0, 0, 0), x2 = 0, h2 = e2, R2 = d2;
        }
      } else true === m2 && (X2(t2.BLEND), m2 = false);
    }
    function q2(e2) {
      A2 !== e2 && (e2 ? t2.frontFace(t2.CW) : t2.frontFace(t2.CCW), A2 = e2);
    }
    function Z2(e2) {
      e2 !== i ? (W2(t2.CULL_FACE), e2 !== b2 && (e2 === r ? t2.cullFace(t2.BACK) : e2 === n ? t2.cullFace(t2.FRONT) : t2.cullFace(t2.FRONT_AND_BACK))) : X2(t2.CULL_FACE), b2 = e2;
    }
    function $2(e2, n3, i3) {
      e2 ? (W2(t2.POLYGON_OFFSET_FILL), L2 === n3 && P2 === i3 || (t2.polygonOffset(n3, i3), L2 = n3, P2 = i3)) : X2(t2.POLYGON_OFFSET_FILL);
    }
    return { buffers: { color: i2, depth: r2, stencil: a2 }, enable: W2, disable: X2, bindFramebuffer: function(e2, n3) {
      return c2[e2] !== n3 && (t2.bindFramebuffer(e2, n3), c2[e2] = n3, e2 === t2.DRAW_FRAMEBUFFER && (c2[t2.FRAMEBUFFER] = n3), e2 === t2.FRAMEBUFFER && (c2[t2.DRAW_FRAMEBUFFER] = n3), true);
    }, drawBuffers: function(e2, n3) {
      let i3 = f2, r3 = false;
      if (e2) {
        i3 = u2.get(n3), void 0 === i3 && (i3 = [], u2.set(n3, i3));
        const a3 = e2.textures;
        if (i3.length !== a3.length || i3[0] !== t2.COLOR_ATTACHMENT0) {
          for (let e3 = 0, n4 = a3.length; e3 < n4; e3++) i3[e3] = t2.COLOR_ATTACHMENT0 + e3;
          i3.length = a3.length, r3 = true;
        }
      } else i3[0] !== t2.BACK && (i3[0] = t2.BACK, r3 = true);
      r3 && t2.drawBuffers(i3);
    }, useProgram: function(e2) {
      return p2 !== e2 && (t2.useProgram(e2), p2 = e2, true);
    }, setBlending: K2, setMaterial: function(e2, n3) {
      e2.side === p ? X2(t2.CULL_FACE) : W2(t2.CULL_FACE);
      let o3 = e2.side === d;
      n3 && (o3 = !o3), q2(o3), e2.blending === y && false === e2.transparent ? K2(m) : K2(e2.blending, e2.blendEquation, e2.blendSrc, e2.blendDst, e2.blendEquationAlpha, e2.blendSrcAlpha, e2.blendDstAlpha, e2.blendColor, e2.blendAlpha, e2.premultipliedAlpha), r2.setFunc(e2.depthFunc), r2.setTest(e2.depthTest), r2.setMask(e2.depthWrite), i2.setMask(e2.colorWrite);
      const s3 = e2.stencilWrite;
      a2.setTest(s3), s3 && (a2.setMask(e2.stencilWriteMask), a2.setFunc(e2.stencilFunc, e2.stencilRef, e2.stencilFuncMask), a2.setOp(e2.stencilFail, e2.stencilZFail, e2.stencilZPass)), $2(e2.polygonOffset, e2.polygonOffsetFactor, e2.polygonOffsetUnits), true === e2.alphaToCoverage ? W2(t2.SAMPLE_ALPHA_TO_COVERAGE) : X2(t2.SAMPLE_ALPHA_TO_COVERAGE);
    }, setFlipSided: q2, setCullFace: Z2, setLineWidth: function(e2) {
      e2 !== C2 && (w2 && t2.lineWidth(e2), C2 = e2);
    }, setPolygonOffset: $2, setScissorTest: function(e2) {
      e2 ? W2(t2.SCISSOR_TEST) : X2(t2.SCISSOR_TEST);
    }, activeTexture: function(e2) {
      void 0 === e2 && (e2 = t2.TEXTURE0 + U2 - 1), I2 !== e2 && (t2.activeTexture(e2), I2 = e2);
    }, bindTexture: function(e2, n3, i3) {
      void 0 === i3 && (i3 = null === I2 ? t2.TEXTURE0 + U2 - 1 : I2);
      let r3 = O2[i3];
      void 0 === r3 && (r3 = { type: void 0, texture: void 0 }, O2[i3] = r3), r3.type === e2 && r3.texture === n3 || (I2 !== i3 && (t2.activeTexture(i3), I2 = i3), t2.bindTexture(e2, n3 || z2[e2]), r3.type = e2, r3.texture = n3);
    }, unbindTexture: function() {
      const e2 = O2[I2];
      void 0 !== e2 && void 0 !== e2.type && (t2.bindTexture(e2.type, null), e2.type = void 0, e2.texture = void 0);
    }, compressedTexImage2D: function() {
      try {
        t2.compressedTexImage2D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, compressedTexImage3D: function() {
      try {
        t2.compressedTexImage3D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, texImage2D: function() {
      try {
        t2.texImage2D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, texImage3D: function() {
      try {
        t2.texImage3D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, updateUBOMapping: function(e2, n3) {
      let i3 = s2.get(n3);
      void 0 === i3 && (i3 = /* @__PURE__ */ new WeakMap(), s2.set(n3, i3));
      let r3 = i3.get(e2);
      void 0 === r3 && (r3 = t2.getUniformBlockIndex(n3, e2.name), i3.set(e2, r3));
    }, uniformBlockBinding: function(e2, n3) {
      const i3 = s2.get(n3).get(e2);
      o2.get(n3) !== i3 && (t2.uniformBlockBinding(n3, i3, e2.__bindingPointIndex), o2.set(n3, i3));
    }, texStorage2D: function() {
      try {
        t2.texStorage2D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, texStorage3D: function() {
      try {
        t2.texStorage3D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, texSubImage2D: function() {
      try {
        t2.texSubImage2D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, texSubImage3D: function() {
      try {
        t2.texSubImage3D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, compressedTexSubImage2D: function() {
      try {
        t2.compressedTexSubImage2D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, compressedTexSubImage3D: function() {
      try {
        t2.compressedTexSubImage3D.apply(t2, arguments);
      } catch (e2) {
        console.error("THREE.WebGLState:", e2);
      }
    }, scissor: function(e2) {
      false === H2.equals(e2) && (t2.scissor(e2.x, e2.y, e2.z, e2.w), H2.copy(e2));
    }, viewport: function(e2) {
      false === G2.equals(e2) && (t2.viewport(e2.x, e2.y, e2.z, e2.w), G2.copy(e2));
    }, reset: function() {
      t2.disable(t2.BLEND), t2.disable(t2.CULL_FACE), t2.disable(t2.DEPTH_TEST), t2.disable(t2.POLYGON_OFFSET_FILL), t2.disable(t2.SCISSOR_TEST), t2.disable(t2.STENCIL_TEST), t2.disable(t2.SAMPLE_ALPHA_TO_COVERAGE), t2.blendEquation(t2.FUNC_ADD), t2.blendFunc(t2.ONE, t2.ZERO), t2.blendFuncSeparate(t2.ONE, t2.ZERO, t2.ONE, t2.ZERO), t2.blendColor(0, 0, 0, 0), t2.colorMask(true, true, true, true), t2.clearColor(0, 0, 0, 0), t2.depthMask(true), t2.depthFunc(t2.LESS), r2.setReversed(false), t2.clearDepth(1), t2.stencilMask(4294967295), t2.stencilFunc(t2.ALWAYS, 0, 4294967295), t2.stencilOp(t2.KEEP, t2.KEEP, t2.KEEP), t2.clearStencil(0), t2.cullFace(t2.BACK), t2.frontFace(t2.CCW), t2.polygonOffset(0, 0), t2.activeTexture(t2.TEXTURE0), t2.bindFramebuffer(t2.FRAMEBUFFER, null), t2.bindFramebuffer(t2.DRAW_FRAMEBUFFER, null), t2.bindFramebuffer(t2.READ_FRAMEBUFFER, null), t2.useProgram(null), t2.lineWidth(1), t2.scissor(0, 0, t2.canvas.width, t2.canvas.height), t2.viewport(0, 0, t2.canvas.width, t2.canvas.height), l2 = {}, I2 = null, O2 = {}, c2 = {}, u2 = /* @__PURE__ */ new WeakMap(), f2 = [], p2 = null, m2 = false, h2 = null, _2 = null, g2 = null, v2 = null, E2 = null, S2 = null, T2 = null, M2 = new $r(0, 0, 0), x2 = 0, R2 = false, A2 = null, b2 = null, C2 = null, L2 = null, P2 = null, H2.set(0, 0, t2.canvas.width, t2.canvas.height), G2.set(0, 0, t2.canvas.width, t2.canvas.height), i2.reset(), r2.reset(), a2.reset();
    } };
  }
  function na(e2, t2, i2, r2, a2, o2, s2) {
    const l2 = t2.has("WEBGL_multisampled_render_to_texture") ? t2.get("WEBGL_multisampled_render_to_texture") : null, c2 = "undefined" != typeof navigator && /OculusBrowser/g.test(navigator.userAgent), d2 = new Zs(), p2 = /* @__PURE__ */ new WeakMap();
    let m2;
    const h2 = /* @__PURE__ */ new WeakMap();
    let _2 = false;
    try {
      _2 = "undefined" != typeof OffscreenCanvas && null !== new OffscreenCanvas(1, 1).getContext("2d");
    } catch (e3) {
    }
    function g2(e3, t3) {
      return _2 ? new OffscreenCanvas(e3, t3) : ei("canvas");
    }
    function v2(e3, t3, n2) {
      let i3 = 1;
      const r3 = Z2(e3);
      if ((r3.width > n2 || r3.height > n2) && (i3 = n2 / Math.max(r3.width, r3.height)), i3 < 1) {
        if ("undefined" != typeof HTMLImageElement && e3 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && e3 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && e3 instanceof ImageBitmap || "undefined" != typeof VideoFrame && e3 instanceof VideoFrame) {
          const n3 = Math.floor(i3 * r3.width), a3 = Math.floor(i3 * r3.height);
          void 0 === m2 && (m2 = g2(n3, a3));
          const o3 = t3 ? g2(n3, a3) : m2;
          o3.width = n3, o3.height = a3;
          return o3.getContext("2d").drawImage(e3, 0, 0, n3, a3), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + r3.width + "x" + r3.height + ") to (" + n3 + "x" + a3 + ")."), o3;
        }
        return "data" in e3 && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + r3.width + "x" + r3.height + ")."), e3;
      }
      return e3;
    }
    function S2(e3) {
      return e3.generateMipmaps;
    }
    function x2(t3) {
      e2.generateMipmap(t3);
    }
    function R2(t3) {
      return t3.isWebGLCubeRenderTarget ? e2.TEXTURE_CUBE_MAP : t3.isWebGL3DRenderTarget ? e2.TEXTURE_3D : t3.isWebGLArrayRenderTarget || t3.isCompressedArrayTexture ? e2.TEXTURE_2D_ARRAY : e2.TEXTURE_2D;
    }
    function A2(n2, i3, r3, a3, o3 = false) {
      if (null !== n2) {
        if (void 0 !== e2[n2]) return e2[n2];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n2 + "'");
      }
      let s3 = i3;
      if (i3 === e2.RED && (r3 === e2.FLOAT && (s3 = e2.R32F), r3 === e2.HALF_FLOAT && (s3 = e2.R16F), r3 === e2.UNSIGNED_BYTE && (s3 = e2.R8)), i3 === e2.RED_INTEGER && (r3 === e2.UNSIGNED_BYTE && (s3 = e2.R8UI), r3 === e2.UNSIGNED_SHORT && (s3 = e2.R16UI), r3 === e2.UNSIGNED_INT && (s3 = e2.R32UI), r3 === e2.BYTE && (s3 = e2.R8I), r3 === e2.SHORT && (s3 = e2.R16I), r3 === e2.INT && (s3 = e2.R32I)), i3 === e2.RG && (r3 === e2.FLOAT && (s3 = e2.RG32F), r3 === e2.HALF_FLOAT && (s3 = e2.RG16F), r3 === e2.UNSIGNED_BYTE && (s3 = e2.RG8)), i3 === e2.RG_INTEGER && (r3 === e2.UNSIGNED_BYTE && (s3 = e2.RG8UI), r3 === e2.UNSIGNED_SHORT && (s3 = e2.RG16UI), r3 === e2.UNSIGNED_INT && (s3 = e2.RG32UI), r3 === e2.BYTE && (s3 = e2.RG8I), r3 === e2.SHORT && (s3 = e2.RG16I), r3 === e2.INT && (s3 = e2.RG32I)), i3 === e2.RGB_INTEGER && (r3 === e2.UNSIGNED_BYTE && (s3 = e2.RGB8UI), r3 === e2.UNSIGNED_SHORT && (s3 = e2.RGB16UI), r3 === e2.UNSIGNED_INT && (s3 = e2.RGB32UI), r3 === e2.BYTE && (s3 = e2.RGB8I), r3 === e2.SHORT && (s3 = e2.RGB16I), r3 === e2.INT && (s3 = e2.RGB32I)), i3 === e2.RGBA_INTEGER && (r3 === e2.UNSIGNED_BYTE && (s3 = e2.RGBA8UI), r3 === e2.UNSIGNED_SHORT && (s3 = e2.RGBA16UI), r3 === e2.UNSIGNED_INT && (s3 = e2.RGBA32UI), r3 === e2.BYTE && (s3 = e2.RGBA8I), r3 === e2.SHORT && (s3 = e2.RGBA16I), r3 === e2.INT && (s3 = e2.RGBA32I)), i3 === e2.RGB && r3 === e2.UNSIGNED_INT_5_9_9_9_REV && (s3 = e2.RGB9_E5), i3 === e2.RGBA) {
        const t3 = o3 ? Qe : ui.getTransfer(a3);
        r3 === e2.FLOAT && (s3 = e2.RGBA32F), r3 === e2.HALF_FLOAT && (s3 = e2.RGBA16F), r3 === e2.UNSIGNED_BYTE && (s3 = t3 === Ke ? e2.SRGB8_ALPHA8 : e2.RGBA8), r3 === e2.UNSIGNED_SHORT_4_4_4_4 && (s3 = e2.RGBA4), r3 === e2.UNSIGNED_SHORT_5_5_5_1 && (s3 = e2.RGB5_A1);
      }
      return s3 !== e2.R16F && s3 !== e2.R32F && s3 !== e2.RG16F && s3 !== e2.RG32F && s3 !== e2.RGBA16F && s3 !== e2.RGBA32F || t2.get("EXT_color_buffer_float"), s3;
    }
    function b2(t3, n2) {
      let i3;
      return t3 ? null === n2 || n2 === kt || n2 === Ft ? i3 = e2.DEPTH24_STENCIL8 : n2 === Rt ? i3 = e2.DEPTH32F_STENCIL8 : n2 === It && (i3 = e2.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : null === n2 || n2 === kt || n2 === Ft ? i3 = e2.DEPTH_COMPONENT24 : n2 === Rt ? i3 = e2.DEPTH_COMPONENT32F : n2 === It && (i3 = e2.DEPTH_COMPONENT16), i3;
    }
    function C2(e3, t3) {
      return true === S2(e3) || e3.isFramebufferTexture && e3.minFilter !== ft && e3.minFilter !== wt ? Math.log2(Math.max(t3.width, t3.height)) + 1 : void 0 !== e3.mipmaps && e3.mipmaps.length > 0 ? e3.mipmaps.length : e3.isCompressedTexture && Array.isArray(e3.image) ? t3.mipmaps.length : 1;
    }
    function L2(e3) {
      const t3 = e3.target;
      t3.removeEventListener("dispose", L2), (function(e4) {
        const t4 = r2.get(e4);
        if (void 0 === t4.__webglInit) return;
        const n2 = e4.source, i3 = h2.get(n2);
        if (i3) {
          const r3 = i3[t4.__cacheKey];
          r3.usedTimes--, 0 === r3.usedTimes && U2(e4), 0 === Object.keys(i3).length && h2.delete(n2);
        }
        r2.remove(e4);
      })(t3), t3.isVideoTexture && p2.delete(t3);
    }
    function P2(t3) {
      const n2 = t3.target;
      n2.removeEventListener("dispose", P2), (function(t4) {
        const n3 = r2.get(t4);
        t4.depthTexture && (t4.depthTexture.dispose(), r2.remove(t4.depthTexture));
        if (t4.isWebGLCubeRenderTarget) for (let t5 = 0; t5 < 6; t5++) {
          if (Array.isArray(n3.__webglFramebuffer[t5])) for (let i4 = 0; i4 < n3.__webglFramebuffer[t5].length; i4++) e2.deleteFramebuffer(n3.__webglFramebuffer[t5][i4]);
          else e2.deleteFramebuffer(n3.__webglFramebuffer[t5]);
          n3.__webglDepthbuffer && e2.deleteRenderbuffer(n3.__webglDepthbuffer[t5]);
        }
        else {
          if (Array.isArray(n3.__webglFramebuffer)) for (let t5 = 0; t5 < n3.__webglFramebuffer.length; t5++) e2.deleteFramebuffer(n3.__webglFramebuffer[t5]);
          else e2.deleteFramebuffer(n3.__webglFramebuffer);
          if (n3.__webglDepthbuffer && e2.deleteRenderbuffer(n3.__webglDepthbuffer), n3.__webglMultisampledFramebuffer && e2.deleteFramebuffer(n3.__webglMultisampledFramebuffer), n3.__webglColorRenderbuffer) for (let t5 = 0; t5 < n3.__webglColorRenderbuffer.length; t5++) n3.__webglColorRenderbuffer[t5] && e2.deleteRenderbuffer(n3.__webglColorRenderbuffer[t5]);
          n3.__webglDepthRenderbuffer && e2.deleteRenderbuffer(n3.__webglDepthRenderbuffer);
        }
        const i3 = t4.textures;
        for (let t5 = 0, n4 = i3.length; t5 < n4; t5++) {
          const n5 = r2.get(i3[t5]);
          n5.__webglTexture && (e2.deleteTexture(n5.__webglTexture), s2.memory.textures--), r2.remove(i3[t5]);
        }
        r2.remove(t4);
      })(n2);
    }
    function U2(t3) {
      const n2 = r2.get(t3);
      e2.deleteTexture(n2.__webglTexture);
      const i3 = t3.source;
      delete h2.get(i3)[n2.__cacheKey], s2.memory.textures--;
    }
    let w2 = 0;
    function D2(t3, n2) {
      const a3 = r2.get(t3);
      if (t3.isVideoTexture && (function(e3) {
        const t4 = s2.render.frame;
        p2.get(e3) !== t4 && (p2.set(e3, t4), e3.update());
      })(t3), false === t3.isRenderTargetTexture && t3.version > 0 && a3.__version !== t3.version) {
        const e3 = t3.image;
        if (null === e3) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
        else {
          if (false !== e3.complete) return void G2(a3, t3, n2);
          console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        }
      }
      i2.bindTexture(e2.TEXTURE_2D, a3.__webglTexture, e2.TEXTURE0 + n2);
    }
    const y2 = { [pt]: e2.REPEAT, [mt]: e2.CLAMP_TO_EDGE, [yt]: e2.MIRRORED_REPEAT }, I2 = { [ft]: e2.NEAREST, [gt]: e2.NEAREST_MIPMAP_NEAREST, [bt]: e2.NEAREST_MIPMAP_LINEAR, [wt]: e2.LINEAR, [Mt]: e2.LINEAR_MIPMAP_NEAREST, [_t]: e2.LINEAR_MIPMAP_LINEAR }, N2 = { [fs]: e2.NEVER, [Ss]: e2.ALWAYS, [gs]: e2.LESS, [bs]: e2.LEQUAL, [xs]: e2.EQUAL, [Ms]: e2.GEQUAL, [vs]: e2.GREATER, [ws]: e2.NOTEQUAL };
    function O2(n2, i3) {
      if (i3.type !== Rt || false !== t2.has("OES_texture_float_linear") || i3.magFilter !== wt && i3.magFilter !== Mt && i3.magFilter !== bt && i3.magFilter !== _t && i3.minFilter !== wt && i3.minFilter !== Mt && i3.minFilter !== bt && i3.minFilter !== _t || console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), e2.texParameteri(n2, e2.TEXTURE_WRAP_S, y2[i3.wrapS]), e2.texParameteri(n2, e2.TEXTURE_WRAP_T, y2[i3.wrapT]), n2 !== e2.TEXTURE_3D && n2 !== e2.TEXTURE_2D_ARRAY || e2.texParameteri(n2, e2.TEXTURE_WRAP_R, y2[i3.wrapR]), e2.texParameteri(n2, e2.TEXTURE_MAG_FILTER, I2[i3.magFilter]), e2.texParameteri(n2, e2.TEXTURE_MIN_FILTER, I2[i3.minFilter]), i3.compareFunction && (e2.texParameteri(n2, e2.TEXTURE_COMPARE_MODE, e2.COMPARE_REF_TO_TEXTURE), e2.texParameteri(n2, e2.TEXTURE_COMPARE_FUNC, N2[i3.compareFunction])), true === t2.has("EXT_texture_filter_anisotropic")) {
        if (i3.magFilter === ft) return;
        if (i3.minFilter !== bt && i3.minFilter !== _t) return;
        if (i3.type === Rt && false === t2.has("OES_texture_float_linear")) return;
        if (i3.anisotropy > 1 || r2.get(i3).__currentAnisotropy) {
          const o3 = t2.get("EXT_texture_filter_anisotropic");
          e2.texParameterf(n2, o3.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(i3.anisotropy, a2.getMaxAnisotropy())), r2.get(i3).__currentAnisotropy = i3.anisotropy;
        }
      }
    }
    function H2(t3, n2) {
      let i3 = false;
      void 0 === t3.__webglInit && (t3.__webglInit = true, n2.addEventListener("dispose", L2));
      const r3 = n2.source;
      let a3 = h2.get(r3);
      void 0 === a3 && (a3 = {}, h2.set(r3, a3));
      const o3 = (function(e3) {
        const t4 = [];
        return t4.push(e3.wrapS), t4.push(e3.wrapT), t4.push(e3.wrapR || 0), t4.push(e3.magFilter), t4.push(e3.minFilter), t4.push(e3.anisotropy), t4.push(e3.internalFormat), t4.push(e3.format), t4.push(e3.type), t4.push(e3.generateMipmaps), t4.push(e3.premultiplyAlpha), t4.push(e3.flipY), t4.push(e3.unpackAlignment), t4.push(e3.colorSpace), t4.join();
      })(n2);
      if (o3 !== t3.__cacheKey) {
        void 0 === a3[o3] && (a3[o3] = { texture: e2.createTexture(), usedTimes: 0 }, s2.memory.textures++, i3 = true), a3[o3].usedTimes++;
        const r4 = a3[t3.__cacheKey];
        void 0 !== r4 && (a3[t3.__cacheKey].usedTimes--, 0 === r4.usedTimes && U2(n2)), t3.__cacheKey = o3, t3.__webglTexture = a3[o3].texture;
      }
      return i3;
    }
    function G2(t3, n2, s3) {
      let l3 = e2.TEXTURE_2D;
      (n2.isDataArrayTexture || n2.isCompressedArrayTexture) && (l3 = e2.TEXTURE_2D_ARRAY), n2.isData3DTexture && (l3 = e2.TEXTURE_3D);
      const c3 = H2(t3, n2), d3 = n2.source;
      i2.bindTexture(l3, t3.__webglTexture, e2.TEXTURE0 + s3);
      const f2 = r2.get(d3);
      if (d3.version !== f2.__version || true === c3) {
        i2.activeTexture(e2.TEXTURE0 + s3);
        const t4 = ui.getPrimaries(ui.workingColorSpace), r3 = n2.colorSpace === Ze ? null : ui.getPrimaries(n2.colorSpace), p3 = n2.colorSpace === Ze || t4 === r3 ? e2.NONE : e2.BROWSER_DEFAULT_WEBGL;
        e2.pixelStorei(e2.UNPACK_FLIP_Y_WEBGL, n2.flipY), e2.pixelStorei(e2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n2.premultiplyAlpha), e2.pixelStorei(e2.UNPACK_ALIGNMENT, n2.unpackAlignment), e2.pixelStorei(e2.UNPACK_COLORSPACE_CONVERSION_WEBGL, p3);
        let m3 = v2(n2.image, false, a2.maxTextureSize);
        m3 = q2(n2, m3);
        const h3 = o2.convert(n2.format, n2.colorSpace), _3 = o2.convert(n2.type);
        let g3, T2 = A2(n2.internalFormat, h3, _3, n2.colorSpace, n2.isVideoTexture);
        O2(l3, n2);
        const M2 = n2.mipmaps, R3 = true !== n2.isVideoTexture, L3 = void 0 === f2.__version || true === c3, P3 = d3.dataReady, U3 = C2(n2, m3);
        if (n2.isDepthTexture) T2 = b2(n2.format === Ht, n2.type), L3 && (R3 ? i2.texStorage2D(e2.TEXTURE_2D, 1, T2, m3.width, m3.height) : i2.texImage2D(e2.TEXTURE_2D, 0, T2, m3.width, m3.height, 0, h3, _3, null));
        else if (n2.isDataTexture) if (M2.length > 0) {
          R3 && L3 && i2.texStorage2D(e2.TEXTURE_2D, U3, T2, M2[0].width, M2[0].height);
          for (let t5 = 0, n3 = M2.length; t5 < n3; t5++) g3 = M2[t5], R3 ? P3 && i2.texSubImage2D(e2.TEXTURE_2D, t5, 0, 0, g3.width, g3.height, h3, _3, g3.data) : i2.texImage2D(e2.TEXTURE_2D, t5, T2, g3.width, g3.height, 0, h3, _3, g3.data);
          n2.generateMipmaps = false;
        } else R3 ? (L3 && i2.texStorage2D(e2.TEXTURE_2D, U3, T2, m3.width, m3.height), P3 && i2.texSubImage2D(e2.TEXTURE_2D, 0, 0, 0, m3.width, m3.height, h3, _3, m3.data)) : i2.texImage2D(e2.TEXTURE_2D, 0, T2, m3.width, m3.height, 0, h3, _3, m3.data);
        else if (n2.isCompressedTexture) if (n2.isCompressedArrayTexture) {
          R3 && L3 && i2.texStorage3D(e2.TEXTURE_2D_ARRAY, U3, T2, M2[0].width, M2[0].height, m3.depth);
          for (let t5 = 0, r4 = M2.length; t5 < r4; t5++) if (g3 = M2[t5], n2.format !== Wt) if (null !== h3) if (R3) {
            if (P3) if (n2.layerUpdates.size > 0) {
              const r5 = vd(g3.width, g3.height, n2.format, n2.type);
              for (const a3 of n2.layerUpdates) {
                const n3 = g3.data.subarray(a3 * r5 / g3.data.BYTES_PER_ELEMENT, (a3 + 1) * r5 / g3.data.BYTES_PER_ELEMENT);
                i2.compressedTexSubImage3D(e2.TEXTURE_2D_ARRAY, t5, 0, 0, a3, g3.width, g3.height, 1, h3, n3);
              }
              n2.clearLayerUpdates();
            } else i2.compressedTexSubImage3D(e2.TEXTURE_2D_ARRAY, t5, 0, 0, 0, g3.width, g3.height, m3.depth, h3, g3.data);
          } else i2.compressedTexImage3D(e2.TEXTURE_2D_ARRAY, t5, T2, g3.width, g3.height, m3.depth, 0, g3.data, 0, 0);
          else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          else R3 ? P3 && i2.texSubImage3D(e2.TEXTURE_2D_ARRAY, t5, 0, 0, 0, g3.width, g3.height, m3.depth, h3, _3, g3.data) : i2.texImage3D(e2.TEXTURE_2D_ARRAY, t5, T2, g3.width, g3.height, m3.depth, 0, h3, _3, g3.data);
        } else {
          R3 && L3 && i2.texStorage2D(e2.TEXTURE_2D, U3, T2, M2[0].width, M2[0].height);
          for (let t5 = 0, r4 = M2.length; t5 < r4; t5++) g3 = M2[t5], n2.format !== Wt ? null !== h3 ? R3 ? P3 && i2.compressedTexSubImage2D(e2.TEXTURE_2D, t5, 0, 0, g3.width, g3.height, h3, g3.data) : i2.compressedTexImage2D(e2.TEXTURE_2D, t5, T2, g3.width, g3.height, 0, g3.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : R3 ? P3 && i2.texSubImage2D(e2.TEXTURE_2D, t5, 0, 0, g3.width, g3.height, h3, _3, g3.data) : i2.texImage2D(e2.TEXTURE_2D, t5, T2, g3.width, g3.height, 0, h3, _3, g3.data);
        }
        else if (n2.isDataArrayTexture) if (R3) {
          if (L3 && i2.texStorage3D(e2.TEXTURE_2D_ARRAY, U3, T2, m3.width, m3.height, m3.depth), P3) if (n2.layerUpdates.size > 0) {
            const t5 = vd(m3.width, m3.height, n2.format, n2.type);
            for (const r4 of n2.layerUpdates) {
              const n3 = m3.data.subarray(r4 * t5 / m3.data.BYTES_PER_ELEMENT, (r4 + 1) * t5 / m3.data.BYTES_PER_ELEMENT);
              i2.texSubImage3D(e2.TEXTURE_2D_ARRAY, 0, 0, 0, r4, m3.width, m3.height, 1, h3, _3, n3);
            }
            n2.clearLayerUpdates();
          } else i2.texSubImage3D(e2.TEXTURE_2D_ARRAY, 0, 0, 0, 0, m3.width, m3.height, m3.depth, h3, _3, m3.data);
        } else i2.texImage3D(e2.TEXTURE_2D_ARRAY, 0, T2, m3.width, m3.height, m3.depth, 0, h3, _3, m3.data);
        else if (n2.isData3DTexture) R3 ? (L3 && i2.texStorage3D(e2.TEXTURE_3D, U3, T2, m3.width, m3.height, m3.depth), P3 && i2.texSubImage3D(e2.TEXTURE_3D, 0, 0, 0, 0, m3.width, m3.height, m3.depth, h3, _3, m3.data)) : i2.texImage3D(e2.TEXTURE_3D, 0, T2, m3.width, m3.height, m3.depth, 0, h3, _3, m3.data);
        else if (n2.isFramebufferTexture) {
          if (L3) if (R3) i2.texStorage2D(e2.TEXTURE_2D, U3, T2, m3.width, m3.height);
          else {
            let t5 = m3.width, n3 = m3.height;
            for (let r4 = 0; r4 < U3; r4++) i2.texImage2D(e2.TEXTURE_2D, r4, T2, t5, n3, 0, h3, _3, null), t5 >>= 1, n3 >>= 1;
          }
        } else if (M2.length > 0) {
          if (R3 && L3) {
            const t5 = Z2(M2[0]);
            i2.texStorage2D(e2.TEXTURE_2D, U3, T2, t5.width, t5.height);
          }
          for (let t5 = 0, n3 = M2.length; t5 < n3; t5++) g3 = M2[t5], R3 ? P3 && i2.texSubImage2D(e2.TEXTURE_2D, t5, 0, 0, h3, _3, g3) : i2.texImage2D(e2.TEXTURE_2D, t5, T2, h3, _3, g3);
          n2.generateMipmaps = false;
        } else if (R3) {
          if (L3) {
            const t5 = Z2(m3);
            i2.texStorage2D(e2.TEXTURE_2D, U3, T2, t5.width, t5.height);
          }
          P3 && i2.texSubImage2D(e2.TEXTURE_2D, 0, 0, 0, h3, _3, m3);
        } else i2.texImage2D(e2.TEXTURE_2D, 0, T2, h3, _3, m3);
        S2(n2) && x2(l3), f2.__version = d3.version, n2.onUpdate && n2.onUpdate(n2);
      }
      t3.__version = n2.version;
    }
    function V2(t3, n2, a3, s3, c3, d3) {
      const u2 = o2.convert(a3.format, a3.colorSpace), f2 = o2.convert(a3.type), p3 = A2(a3.internalFormat, u2, f2, a3.colorSpace), m3 = r2.get(n2), h3 = r2.get(a3);
      if (h3.__renderTarget = n2, !m3.__hasExternalTextures) {
        const t4 = Math.max(1, n2.width >> d3), r3 = Math.max(1, n2.height >> d3);
        c3 === e2.TEXTURE_3D || c3 === e2.TEXTURE_2D_ARRAY ? i2.texImage3D(c3, d3, p3, t4, r3, n2.depth, 0, u2, f2, null) : i2.texImage2D(c3, d3, p3, t4, r3, 0, u2, f2, null);
      }
      i2.bindFramebuffer(e2.FRAMEBUFFER, t3), K2(n2) ? l2.framebufferTexture2DMultisampleEXT(e2.FRAMEBUFFER, s3, c3, h3.__webglTexture, 0, j2(n2)) : (c3 === e2.TEXTURE_2D || c3 >= e2.TEXTURE_CUBE_MAP_POSITIVE_X && c3 <= e2.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e2.framebufferTexture2D(e2.FRAMEBUFFER, s3, c3, h3.__webglTexture, d3), i2.bindFramebuffer(e2.FRAMEBUFFER, null);
    }
    function z2(t3, n2, i3) {
      if (e2.bindRenderbuffer(e2.RENDERBUFFER, t3), n2.depthBuffer) {
        const r3 = n2.depthTexture, a3 = r3 && r3.isDepthTexture ? r3.type : null, o3 = b2(n2.stencilBuffer, a3), s3 = n2.stencilBuffer ? e2.DEPTH_STENCIL_ATTACHMENT : e2.DEPTH_ATTACHMENT, c3 = j2(n2);
        K2(n2) ? l2.renderbufferStorageMultisampleEXT(e2.RENDERBUFFER, c3, o3, n2.width, n2.height) : i3 ? e2.renderbufferStorageMultisample(e2.RENDERBUFFER, c3, o3, n2.width, n2.height) : e2.renderbufferStorage(e2.RENDERBUFFER, o3, n2.width, n2.height), e2.framebufferRenderbuffer(e2.FRAMEBUFFER, s3, e2.RENDERBUFFER, t3);
      } else {
        const t4 = n2.textures;
        for (let r3 = 0; r3 < t4.length; r3++) {
          const a3 = t4[r3], s3 = o2.convert(a3.format, a3.colorSpace), c3 = o2.convert(a3.type), d3 = A2(a3.internalFormat, s3, c3, a3.colorSpace), u2 = j2(n2);
          i3 && false === K2(n2) ? e2.renderbufferStorageMultisample(e2.RENDERBUFFER, u2, d3, n2.width, n2.height) : K2(n2) ? l2.renderbufferStorageMultisampleEXT(e2.RENDERBUFFER, u2, d3, n2.width, n2.height) : e2.renderbufferStorage(e2.RENDERBUFFER, d3, n2.width, n2.height);
        }
      }
      e2.bindRenderbuffer(e2.RENDERBUFFER, null);
    }
    function k2(t3) {
      const n2 = r2.get(t3), a3 = true === t3.isWebGLCubeRenderTarget;
      if (n2.__boundDepthTexture !== t3.depthTexture) {
        const e3 = t3.depthTexture;
        if (n2.__depthDisposeCallback && n2.__depthDisposeCallback(), e3) {
          const t4 = () => {
            delete n2.__boundDepthTexture, delete n2.__depthDisposeCallback, e3.removeEventListener("dispose", t4);
          };
          e3.addEventListener("dispose", t4), n2.__depthDisposeCallback = t4;
        }
        n2.__boundDepthTexture = e3;
      }
      if (t3.depthTexture && !n2.__autoAllocateDepthBuffer) {
        if (a3) throw new Error("target.depthTexture not supported in Cube render targets");
        !(function(t4, n3) {
          if (n3 && n3.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
          if (i2.bindFramebuffer(e2.FRAMEBUFFER, t4), !n3.depthTexture || !n3.depthTexture.isDepthTexture) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
          const a4 = r2.get(n3.depthTexture);
          a4.__renderTarget = n3, a4.__webglTexture && n3.depthTexture.image.width === n3.width && n3.depthTexture.image.height === n3.height || (n3.depthTexture.image.width = n3.width, n3.depthTexture.image.height = n3.height, n3.depthTexture.needsUpdate = true), D2(n3.depthTexture, 0);
          const o3 = a4.__webglTexture, s3 = j2(n3);
          if (n3.depthTexture.format === Dt) K2(n3) ? l2.framebufferTexture2DMultisampleEXT(e2.FRAMEBUFFER, e2.DEPTH_ATTACHMENT, e2.TEXTURE_2D, o3, 0, s3) : e2.framebufferTexture2D(e2.FRAMEBUFFER, e2.DEPTH_ATTACHMENT, e2.TEXTURE_2D, o3, 0);
          else {
            if (n3.depthTexture.format !== Ht) throw new Error("Unknown depthTexture format");
            K2(n3) ? l2.framebufferTexture2DMultisampleEXT(e2.FRAMEBUFFER, e2.DEPTH_STENCIL_ATTACHMENT, e2.TEXTURE_2D, o3, 0, s3) : e2.framebufferTexture2D(e2.FRAMEBUFFER, e2.DEPTH_STENCIL_ATTACHMENT, e2.TEXTURE_2D, o3, 0);
          }
        })(n2.__webglFramebuffer, t3);
      } else if (a3) {
        n2.__webglDepthbuffer = [];
        for (let r3 = 0; r3 < 6; r3++) if (i2.bindFramebuffer(e2.FRAMEBUFFER, n2.__webglFramebuffer[r3]), void 0 === n2.__webglDepthbuffer[r3]) n2.__webglDepthbuffer[r3] = e2.createRenderbuffer(), z2(n2.__webglDepthbuffer[r3], t3, false);
        else {
          const i3 = t3.stencilBuffer ? e2.DEPTH_STENCIL_ATTACHMENT : e2.DEPTH_ATTACHMENT, a4 = n2.__webglDepthbuffer[r3];
          e2.bindRenderbuffer(e2.RENDERBUFFER, a4), e2.framebufferRenderbuffer(e2.FRAMEBUFFER, i3, e2.RENDERBUFFER, a4);
        }
      } else if (i2.bindFramebuffer(e2.FRAMEBUFFER, n2.__webglFramebuffer), void 0 === n2.__webglDepthbuffer) n2.__webglDepthbuffer = e2.createRenderbuffer(), z2(n2.__webglDepthbuffer, t3, false);
      else {
        const i3 = t3.stencilBuffer ? e2.DEPTH_STENCIL_ATTACHMENT : e2.DEPTH_ATTACHMENT, r3 = n2.__webglDepthbuffer;
        e2.bindRenderbuffer(e2.RENDERBUFFER, r3), e2.framebufferRenderbuffer(e2.FRAMEBUFFER, i3, e2.RENDERBUFFER, r3);
      }
      i2.bindFramebuffer(e2.FRAMEBUFFER, null);
    }
    const W2 = [], Y2 = [];
    function j2(e3) {
      return Math.min(a2.maxSamples, e3.samples);
    }
    function K2(e3) {
      const n2 = r2.get(e3);
      return e3.samples > 0 && true === t2.has("WEBGL_multisampled_render_to_texture") && false !== n2.__useRenderToTexture;
    }
    function q2(e3, t3) {
      const n2 = e3.colorSpace, i3 = e3.format, r3 = e3.type;
      return true === e3.isCompressedTexture || true === e3.isVideoTexture || n2 !== $e && n2 !== Ze && (ui.getTransfer(n2) === Ke ? i3 === Wt && r3 === Tt || console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", n2)), t3;
    }
    function Z2(e3) {
      return "undefined" != typeof HTMLImageElement && e3 instanceof HTMLImageElement ? (d2.width = e3.naturalWidth || e3.width, d2.height = e3.naturalHeight || e3.height) : "undefined" != typeof VideoFrame && e3 instanceof VideoFrame ? (d2.width = e3.displayWidth, d2.height = e3.displayHeight) : (d2.width = e3.width, d2.height = e3.height), d2;
    }
    this.allocateTextureUnit = function() {
      const e3 = w2;
      return e3 >= a2.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + e3 + " texture units while this GPU supports only " + a2.maxTextures), w2 += 1, e3;
    }, this.resetTextureUnits = function() {
      w2 = 0;
    }, this.setTexture2D = D2, this.setTexture2DArray = function(t3, n2) {
      const a3 = r2.get(t3);
      t3.version > 0 && a3.__version !== t3.version ? G2(a3, t3, n2) : i2.bindTexture(e2.TEXTURE_2D_ARRAY, a3.__webglTexture, e2.TEXTURE0 + n2);
    }, this.setTexture3D = function(t3, n2) {
      const a3 = r2.get(t3);
      t3.version > 0 && a3.__version !== t3.version ? G2(a3, t3, n2) : i2.bindTexture(e2.TEXTURE_3D, a3.__webglTexture, e2.TEXTURE0 + n2);
    }, this.setTextureCube = function(t3, n2) {
      const s3 = r2.get(t3);
      t3.version > 0 && s3.__version !== t3.version ? (function(t4, n3, s4) {
        if (6 !== n3.image.length) return;
        const l3 = H2(t4, n3), c3 = n3.source;
        i2.bindTexture(e2.TEXTURE_CUBE_MAP, t4.__webglTexture, e2.TEXTURE0 + s4);
        const d3 = r2.get(c3);
        if (c3.version !== d3.__version || true === l3) {
          i2.activeTexture(e2.TEXTURE0 + s4);
          const t5 = ui.getPrimaries(ui.workingColorSpace), r3 = n3.colorSpace === Ze ? null : ui.getPrimaries(n3.colorSpace), f2 = n3.colorSpace === Ze || t5 === r3 ? e2.NONE : e2.BROWSER_DEFAULT_WEBGL;
          e2.pixelStorei(e2.UNPACK_FLIP_Y_WEBGL, n3.flipY), e2.pixelStorei(e2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n3.premultiplyAlpha), e2.pixelStorei(e2.UNPACK_ALIGNMENT, n3.unpackAlignment), e2.pixelStorei(e2.UNPACK_COLORSPACE_CONVERSION_WEBGL, f2);
          const p3 = n3.isCompressedTexture || n3.image[0].isCompressedTexture, m3 = n3.image[0] && n3.image[0].isDataTexture, h3 = [];
          for (let e3 = 0; e3 < 6; e3++) h3[e3] = p3 || m3 ? m3 ? n3.image[e3].image : n3.image[e3] : v2(n3.image[e3], true, a2.maxCubemapSize), h3[e3] = q2(n3, h3[e3]);
          const _3 = h3[0], g3 = o2.convert(n3.format, n3.colorSpace), T2 = o2.convert(n3.type), M2 = A2(n3.internalFormat, g3, T2, n3.colorSpace), R3 = true !== n3.isVideoTexture, b3 = void 0 === d3.__version || true === l3, L3 = c3.dataReady;
          let P3, U3 = C2(n3, _3);
          if (O2(e2.TEXTURE_CUBE_MAP, n3), p3) {
            R3 && b3 && i2.texStorage2D(e2.TEXTURE_CUBE_MAP, U3, M2, _3.width, _3.height);
            for (let t6 = 0; t6 < 6; t6++) {
              P3 = h3[t6].mipmaps;
              for (let r4 = 0; r4 < P3.length; r4++) {
                const a3 = P3[r4];
                n3.format !== Wt ? null !== g3 ? R3 ? L3 && i2.compressedTexSubImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, r4, 0, 0, a3.width, a3.height, g3, a3.data) : i2.compressedTexImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, r4, M2, a3.width, a3.height, 0, a3.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : R3 ? L3 && i2.texSubImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, r4, 0, 0, a3.width, a3.height, g3, T2, a3.data) : i2.texImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, r4, M2, a3.width, a3.height, 0, g3, T2, a3.data);
              }
            }
          } else {
            if (P3 = n3.mipmaps, R3 && b3) {
              P3.length > 0 && U3++;
              const t6 = Z2(h3[0]);
              i2.texStorage2D(e2.TEXTURE_CUBE_MAP, U3, M2, t6.width, t6.height);
            }
            for (let t6 = 0; t6 < 6; t6++) if (m3) {
              R3 ? L3 && i2.texSubImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, 0, 0, 0, h3[t6].width, h3[t6].height, g3, T2, h3[t6].data) : i2.texImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, 0, M2, h3[t6].width, h3[t6].height, 0, g3, T2, h3[t6].data);
              for (let n4 = 0; n4 < P3.length; n4++) {
                const r4 = P3[n4].image[t6].image;
                R3 ? L3 && i2.texSubImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, n4 + 1, 0, 0, r4.width, r4.height, g3, T2, r4.data) : i2.texImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, n4 + 1, M2, r4.width, r4.height, 0, g3, T2, r4.data);
              }
            } else {
              R3 ? L3 && i2.texSubImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, 0, 0, 0, g3, T2, h3[t6]) : i2.texImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, 0, M2, g3, T2, h3[t6]);
              for (let n4 = 0; n4 < P3.length; n4++) {
                const r4 = P3[n4];
                R3 ? L3 && i2.texSubImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, n4 + 1, 0, 0, g3, T2, r4.image[t6]) : i2.texImage2D(e2.TEXTURE_CUBE_MAP_POSITIVE_X + t6, n4 + 1, M2, g3, T2, r4.image[t6]);
              }
            }
          }
          S2(n3) && x2(e2.TEXTURE_CUBE_MAP), d3.__version = c3.version, n3.onUpdate && n3.onUpdate(n3);
        }
        t4.__version = n3.version;
      })(s3, t3, n2) : i2.bindTexture(e2.TEXTURE_CUBE_MAP, s3.__webglTexture, e2.TEXTURE0 + n2);
    }, this.rebindTextures = function(t3, n2, i3) {
      const a3 = r2.get(t3);
      void 0 !== n2 && V2(a3.__webglFramebuffer, t3, t3.texture, e2.COLOR_ATTACHMENT0, e2.TEXTURE_2D, 0), void 0 !== i3 && k2(t3);
    }, this.setupRenderTarget = function(t3) {
      const n2 = t3.texture, a3 = r2.get(t3), l3 = r2.get(n2);
      t3.addEventListener("dispose", P2);
      const c3 = t3.textures, d3 = true === t3.isWebGLCubeRenderTarget, u2 = c3.length > 1;
      if (u2 || (void 0 === l3.__webglTexture && (l3.__webglTexture = e2.createTexture()), l3.__version = n2.version, s2.memory.textures++), d3) {
        a3.__webglFramebuffer = [];
        for (let t4 = 0; t4 < 6; t4++) if (n2.mipmaps && n2.mipmaps.length > 0) {
          a3.__webglFramebuffer[t4] = [];
          for (let i3 = 0; i3 < n2.mipmaps.length; i3++) a3.__webglFramebuffer[t4][i3] = e2.createFramebuffer();
        } else a3.__webglFramebuffer[t4] = e2.createFramebuffer();
      } else {
        if (n2.mipmaps && n2.mipmaps.length > 0) {
          a3.__webglFramebuffer = [];
          for (let t4 = 0; t4 < n2.mipmaps.length; t4++) a3.__webglFramebuffer[t4] = e2.createFramebuffer();
        } else a3.__webglFramebuffer = e2.createFramebuffer();
        if (u2) for (let t4 = 0, n3 = c3.length; t4 < n3; t4++) {
          const n4 = r2.get(c3[t4]);
          void 0 === n4.__webglTexture && (n4.__webglTexture = e2.createTexture(), s2.memory.textures++);
        }
        if (t3.samples > 0 && false === K2(t3)) {
          a3.__webglMultisampledFramebuffer = e2.createFramebuffer(), a3.__webglColorRenderbuffer = [], i2.bindFramebuffer(e2.FRAMEBUFFER, a3.__webglMultisampledFramebuffer);
          for (let n3 = 0; n3 < c3.length; n3++) {
            const i3 = c3[n3];
            a3.__webglColorRenderbuffer[n3] = e2.createRenderbuffer(), e2.bindRenderbuffer(e2.RENDERBUFFER, a3.__webglColorRenderbuffer[n3]);
            const r3 = o2.convert(i3.format, i3.colorSpace), s3 = o2.convert(i3.type), l4 = A2(i3.internalFormat, r3, s3, i3.colorSpace, true === t3.isXRRenderTarget), d4 = j2(t3);
            e2.renderbufferStorageMultisample(e2.RENDERBUFFER, d4, l4, t3.width, t3.height), e2.framebufferRenderbuffer(e2.FRAMEBUFFER, e2.COLOR_ATTACHMENT0 + n3, e2.RENDERBUFFER, a3.__webglColorRenderbuffer[n3]);
          }
          e2.bindRenderbuffer(e2.RENDERBUFFER, null), t3.depthBuffer && (a3.__webglDepthRenderbuffer = e2.createRenderbuffer(), z2(a3.__webglDepthRenderbuffer, t3, true)), i2.bindFramebuffer(e2.FRAMEBUFFER, null);
        }
      }
      if (d3) {
        i2.bindTexture(e2.TEXTURE_CUBE_MAP, l3.__webglTexture), O2(e2.TEXTURE_CUBE_MAP, n2);
        for (let i3 = 0; i3 < 6; i3++) if (n2.mipmaps && n2.mipmaps.length > 0) for (let r3 = 0; r3 < n2.mipmaps.length; r3++) V2(a3.__webglFramebuffer[i3][r3], t3, n2, e2.COLOR_ATTACHMENT0, e2.TEXTURE_CUBE_MAP_POSITIVE_X + i3, r3);
        else V2(a3.__webglFramebuffer[i3], t3, n2, e2.COLOR_ATTACHMENT0, e2.TEXTURE_CUBE_MAP_POSITIVE_X + i3, 0);
        S2(n2) && x2(e2.TEXTURE_CUBE_MAP), i2.unbindTexture();
      } else if (u2) {
        for (let n3 = 0, o3 = c3.length; n3 < o3; n3++) {
          const o4 = c3[n3], s3 = r2.get(o4);
          i2.bindTexture(e2.TEXTURE_2D, s3.__webglTexture), O2(e2.TEXTURE_2D, o4), V2(a3.__webglFramebuffer, t3, o4, e2.COLOR_ATTACHMENT0 + n3, e2.TEXTURE_2D, 0), S2(o4) && x2(e2.TEXTURE_2D);
        }
        i2.unbindTexture();
      } else {
        let r3 = e2.TEXTURE_2D;
        if ((t3.isWebGL3DRenderTarget || t3.isWebGLArrayRenderTarget) && (r3 = t3.isWebGL3DRenderTarget ? e2.TEXTURE_3D : e2.TEXTURE_2D_ARRAY), i2.bindTexture(r3, l3.__webglTexture), O2(r3, n2), n2.mipmaps && n2.mipmaps.length > 0) for (let i3 = 0; i3 < n2.mipmaps.length; i3++) V2(a3.__webglFramebuffer[i3], t3, n2, e2.COLOR_ATTACHMENT0, r3, i3);
        else V2(a3.__webglFramebuffer, t3, n2, e2.COLOR_ATTACHMENT0, r3, 0);
        S2(n2) && x2(r3), i2.unbindTexture();
      }
      t3.depthBuffer && k2(t3);
    }, this.updateRenderTargetMipmap = function(e3) {
      const t3 = e3.textures;
      for (let n2 = 0, a3 = t3.length; n2 < a3; n2++) {
        const a4 = t3[n2];
        if (S2(a4)) {
          const t4 = R2(e3), n3 = r2.get(a4).__webglTexture;
          i2.bindTexture(t4, n3), x2(t4), i2.unbindTexture();
        }
      }
    }, this.updateMultisampleRenderTarget = function(t3) {
      if (t3.samples > 0) {
        if (false === K2(t3)) {
          const n2 = t3.textures, a3 = t3.width, o3 = t3.height;
          let s3 = e2.COLOR_BUFFER_BIT;
          const l3 = t3.stencilBuffer ? e2.DEPTH_STENCIL_ATTACHMENT : e2.DEPTH_ATTACHMENT, d3 = r2.get(t3), u2 = n2.length > 1;
          if (u2) for (let t4 = 0; t4 < n2.length; t4++) i2.bindFramebuffer(e2.FRAMEBUFFER, d3.__webglMultisampledFramebuffer), e2.framebufferRenderbuffer(e2.FRAMEBUFFER, e2.COLOR_ATTACHMENT0 + t4, e2.RENDERBUFFER, null), i2.bindFramebuffer(e2.FRAMEBUFFER, d3.__webglFramebuffer), e2.framebufferTexture2D(e2.DRAW_FRAMEBUFFER, e2.COLOR_ATTACHMENT0 + t4, e2.TEXTURE_2D, null, 0);
          i2.bindFramebuffer(e2.READ_FRAMEBUFFER, d3.__webglMultisampledFramebuffer), i2.bindFramebuffer(e2.DRAW_FRAMEBUFFER, d3.__webglFramebuffer);
          for (let i3 = 0; i3 < n2.length; i3++) {
            if (t3.resolveDepthBuffer && (t3.depthBuffer && (s3 |= e2.DEPTH_BUFFER_BIT), t3.stencilBuffer && t3.resolveStencilBuffer && (s3 |= e2.STENCIL_BUFFER_BIT)), u2) {
              e2.framebufferRenderbuffer(e2.READ_FRAMEBUFFER, e2.COLOR_ATTACHMENT0, e2.RENDERBUFFER, d3.__webglColorRenderbuffer[i3]);
              const t4 = r2.get(n2[i3]).__webglTexture;
              e2.framebufferTexture2D(e2.DRAW_FRAMEBUFFER, e2.COLOR_ATTACHMENT0, e2.TEXTURE_2D, t4, 0);
            }
            e2.blitFramebuffer(0, 0, a3, o3, 0, 0, a3, o3, s3, e2.NEAREST), true === c2 && (W2.length = 0, Y2.length = 0, W2.push(e2.COLOR_ATTACHMENT0 + i3), t3.depthBuffer && false === t3.resolveDepthBuffer && (W2.push(l3), Y2.push(l3), e2.invalidateFramebuffer(e2.DRAW_FRAMEBUFFER, Y2)), e2.invalidateFramebuffer(e2.READ_FRAMEBUFFER, W2));
          }
          if (i2.bindFramebuffer(e2.READ_FRAMEBUFFER, null), i2.bindFramebuffer(e2.DRAW_FRAMEBUFFER, null), u2) for (let t4 = 0; t4 < n2.length; t4++) {
            i2.bindFramebuffer(e2.FRAMEBUFFER, d3.__webglMultisampledFramebuffer), e2.framebufferRenderbuffer(e2.FRAMEBUFFER, e2.COLOR_ATTACHMENT0 + t4, e2.RENDERBUFFER, d3.__webglColorRenderbuffer[t4]);
            const a4 = r2.get(n2[t4]).__webglTexture;
            i2.bindFramebuffer(e2.FRAMEBUFFER, d3.__webglFramebuffer), e2.framebufferTexture2D(e2.DRAW_FRAMEBUFFER, e2.COLOR_ATTACHMENT0 + t4, e2.TEXTURE_2D, a4, 0);
          }
          i2.bindFramebuffer(e2.DRAW_FRAMEBUFFER, d3.__webglMultisampledFramebuffer);
        } else if (t3.depthBuffer && false === t3.resolveDepthBuffer && c2) {
          const n2 = t3.stencilBuffer ? e2.DEPTH_STENCIL_ATTACHMENT : e2.DEPTH_ATTACHMENT;
          e2.invalidateFramebuffer(e2.DRAW_FRAMEBUFFER, [n2]);
        }
      }
    }, this.setupDepthRenderbuffer = k2, this.setupFrameBufferTexture = V2, this.useMultisampledRTT = K2;
  }
  function ia2(e2, t2) {
    return { convert: function(n2, i2 = Ze) {
      let r2;
      const a2 = ui.getTransfer(i2);
      if (n2 === Tt) return e2.UNSIGNED_BYTE;
      if (n2 === Pt) return e2.UNSIGNED_SHORT_4_4_4_4;
      if (n2 === Ot) return e2.UNSIGNED_SHORT_5_5_5_1;
      if (n2 === Nt) return e2.UNSIGNED_INT_5_9_9_9_REV;
      if (n2 === zt) return e2.BYTE;
      if (n2 === Ct) return e2.SHORT;
      if (n2 === It) return e2.UNSIGNED_SHORT;
      if (n2 === Bt) return e2.INT;
      if (n2 === kt) return e2.UNSIGNED_INT;
      if (n2 === Rt) return e2.FLOAT;
      if (n2 === Et) return e2.HALF_FLOAT;
      if (n2 === Lt) return e2.ALPHA;
      if (n2 === Vt) return e2.RGB;
      if (n2 === Wt) return e2.RGBA;
      if (n2 === jt) return e2.LUMINANCE;
      if (n2 === Ut) return e2.LUMINANCE_ALPHA;
      if (n2 === Dt) return e2.DEPTH_COMPONENT;
      if (n2 === Ht) return e2.DEPTH_STENCIL;
      if (n2 === qt) return e2.RED;
      if (n2 === Jt) return e2.RED_INTEGER;
      if (n2 === Xt) return e2.RG;
      if (n2 === Yt) return e2.RG_INTEGER;
      if (n2 === Gt) return e2.RGBA_INTEGER;
      if (n2 === $t || n2 === Qt || n2 === Kt || n2 === te) if (a2 === Ke) {
        if (r2 = t2.get("WEBGL_compressed_texture_s3tc_srgb"), null === r2) return null;
        if (n2 === $t) return r2.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (n2 === Qt) return r2.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (n2 === Kt) return r2.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (n2 === te) return r2.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else {
        if (r2 = t2.get("WEBGL_compressed_texture_s3tc"), null === r2) return null;
        if (n2 === $t) return r2.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n2 === Qt) return r2.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n2 === Kt) return r2.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n2 === te) return r2.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      }
      if (n2 === ee || n2 === se || n2 === ie || n2 === re) {
        if (r2 = t2.get("WEBGL_compressed_texture_pvrtc"), null === r2) return null;
        if (n2 === ee) return r2.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n2 === se) return r2.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n2 === ie) return r2.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n2 === re) return r2.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      }
      if (n2 === ne || n2 === oe || n2 === ae) {
        if (r2 = t2.get("WEBGL_compressed_texture_etc"), null === r2) return null;
        if (n2 === ne || n2 === oe) return a2 === Ke ? r2.COMPRESSED_SRGB8_ETC2 : r2.COMPRESSED_RGB8_ETC2;
        if (n2 === ae) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r2.COMPRESSED_RGBA8_ETC2_EAC;
      }
      if (n2 === he || n2 === le || n2 === ce || n2 === ue || n2 === de || n2 === pe || n2 === me || n2 === ye || n2 === fe || n2 === ge || n2 === xe || n2 === be || n2 === ve || n2 === we) {
        if (r2 = t2.get("WEBGL_compressed_texture_astc"), null === r2) return null;
        if (n2 === he) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r2.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n2 === le) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r2.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n2 === ce) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r2.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n2 === ue) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r2.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n2 === de) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r2.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n2 === pe) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r2.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n2 === me) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r2.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n2 === ye) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r2.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n2 === fe) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r2.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n2 === ge) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r2.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n2 === xe) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r2.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n2 === be) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r2.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n2 === ve) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r2.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n2 === we) return a2 === Ke ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r2.COMPRESSED_RGBA_ASTC_12x12_KHR;
      }
      if (n2 === Me || n2 === Se || n2 === _e) {
        if (r2 = t2.get("EXT_texture_compression_bptc"), null === r2) return null;
        if (n2 === Me) return a2 === Ke ? r2.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r2.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n2 === Se) return r2.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n2 === _e) return r2.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      }
      if (n2 === Ae || n2 === Te || n2 === ze || n2 === Ce) {
        if (r2 = t2.get("EXT_texture_compression_rgtc"), null === r2) return null;
        if (n2 === Me) return r2.COMPRESSED_RED_RGTC1_EXT;
        if (n2 === Te) return r2.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n2 === ze) return r2.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n2 === Ce) return r2.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      }
      return n2 === Ft ? e2.UNSIGNED_INT_24_8 : void 0 !== e2[n2] ? e2[n2] : null;
    } };
  }
  function da2(e2, t2) {
    function n2(e3, t3) {
      true === e3.matrixAutoUpdate && e3.updateMatrix(), t3.value.copy(e3.matrix);
    }
    function i2(e3, i3) {
      e3.opacity.value = i3.opacity, i3.color && e3.diffuse.value.copy(i3.color), i3.emissive && e3.emissive.value.copy(i3.emissive).multiplyScalar(i3.emissiveIntensity), i3.map && (e3.map.value = i3.map, n2(i3.map, e3.mapTransform)), i3.alphaMap && (e3.alphaMap.value = i3.alphaMap, n2(i3.alphaMap, e3.alphaMapTransform)), i3.bumpMap && (e3.bumpMap.value = i3.bumpMap, n2(i3.bumpMap, e3.bumpMapTransform), e3.bumpScale.value = i3.bumpScale, i3.side === d && (e3.bumpScale.value *= -1)), i3.normalMap && (e3.normalMap.value = i3.normalMap, n2(i3.normalMap, e3.normalMapTransform), e3.normalScale.value.copy(i3.normalScale), i3.side === d && e3.normalScale.value.negate()), i3.displacementMap && (e3.displacementMap.value = i3.displacementMap, n2(i3.displacementMap, e3.displacementMapTransform), e3.displacementScale.value = i3.displacementScale, e3.displacementBias.value = i3.displacementBias), i3.emissiveMap && (e3.emissiveMap.value = i3.emissiveMap, n2(i3.emissiveMap, e3.emissiveMapTransform)), i3.specularMap && (e3.specularMap.value = i3.specularMap, n2(i3.specularMap, e3.specularMapTransform)), i3.alphaTest > 0 && (e3.alphaTest.value = i3.alphaTest);
      const r2 = t2.get(i3), a2 = r2.envMap, o2 = r2.envMapRotation;
      a2 && (e3.envMap.value = a2, la2.copy(o2), la2.x *= -1, la2.y *= -1, la2.z *= -1, a2.isCubeTexture && false === a2.isRenderTargetTexture && (la2.y *= -1, la2.z *= -1), e3.envMapRotation.value.setFromMatrix4(ca2.makeRotationFromEuler(la2)), e3.flipEnvMap.value = a2.isCubeTexture && false === a2.isRenderTargetTexture ? -1 : 1, e3.reflectivity.value = i3.reflectivity, e3.ior.value = i3.ior, e3.refractionRatio.value = i3.refractionRatio), i3.lightMap && (e3.lightMap.value = i3.lightMap, e3.lightMapIntensity.value = i3.lightMapIntensity, n2(i3.lightMap, e3.lightMapTransform)), i3.aoMap && (e3.aoMap.value = i3.aoMap, e3.aoMapIntensity.value = i3.aoMapIntensity, n2(i3.aoMap, e3.aoMapTransform));
    }
    return { refreshFogUniforms: function(t3, n3) {
      n3.color.getRGB(t3.fogColor.value, Hn(e2)), n3.isFog ? (t3.fogNear.value = n3.near, t3.fogFar.value = n3.far) : n3.isFogExp2 && (t3.fogDensity.value = n3.density);
    }, refreshMaterialUniforms: function(e3, r2, a2, o2, s2) {
      r2.isMeshBasicMaterial || r2.isMeshLambertMaterial ? i2(e3, r2) : r2.isMeshToonMaterial ? (i2(e3, r2), (function(e4, t3) {
        t3.gradientMap && (e4.gradientMap.value = t3.gradientMap);
      })(e3, r2)) : r2.isMeshPhongMaterial ? (i2(e3, r2), (function(e4, t3) {
        e4.specular.value.copy(t3.specular), e4.shininess.value = Math.max(t3.shininess, 1e-4);
      })(e3, r2)) : r2.isMeshStandardMaterial ? (i2(e3, r2), (function(e4, t3) {
        e4.metalness.value = t3.metalness, t3.metalnessMap && (e4.metalnessMap.value = t3.metalnessMap, n2(t3.metalnessMap, e4.metalnessMapTransform));
        e4.roughness.value = t3.roughness, t3.roughnessMap && (e4.roughnessMap.value = t3.roughnessMap, n2(t3.roughnessMap, e4.roughnessMapTransform));
        t3.envMap && (e4.envMapIntensity.value = t3.envMapIntensity);
      })(e3, r2), r2.isMeshPhysicalMaterial && (function(e4, t3, i3) {
        e4.ior.value = t3.ior, t3.sheen > 0 && (e4.sheenColor.value.copy(t3.sheenColor).multiplyScalar(t3.sheen), e4.sheenRoughness.value = t3.sheenRoughness, t3.sheenColorMap && (e4.sheenColorMap.value = t3.sheenColorMap, n2(t3.sheenColorMap, e4.sheenColorMapTransform)), t3.sheenRoughnessMap && (e4.sheenRoughnessMap.value = t3.sheenRoughnessMap, n2(t3.sheenRoughnessMap, e4.sheenRoughnessMapTransform)));
        t3.clearcoat > 0 && (e4.clearcoat.value = t3.clearcoat, e4.clearcoatRoughness.value = t3.clearcoatRoughness, t3.clearcoatMap && (e4.clearcoatMap.value = t3.clearcoatMap, n2(t3.clearcoatMap, e4.clearcoatMapTransform)), t3.clearcoatRoughnessMap && (e4.clearcoatRoughnessMap.value = t3.clearcoatRoughnessMap, n2(t3.clearcoatRoughnessMap, e4.clearcoatRoughnessMapTransform)), t3.clearcoatNormalMap && (e4.clearcoatNormalMap.value = t3.clearcoatNormalMap, n2(t3.clearcoatNormalMap, e4.clearcoatNormalMapTransform), e4.clearcoatNormalScale.value.copy(t3.clearcoatNormalScale), t3.side === d && e4.clearcoatNormalScale.value.negate()));
        t3.dispersion > 0 && (e4.dispersion.value = t3.dispersion);
        t3.iridescence > 0 && (e4.iridescence.value = t3.iridescence, e4.iridescenceIOR.value = t3.iridescenceIOR, e4.iridescenceThicknessMinimum.value = t3.iridescenceThicknessRange[0], e4.iridescenceThicknessMaximum.value = t3.iridescenceThicknessRange[1], t3.iridescenceMap && (e4.iridescenceMap.value = t3.iridescenceMap, n2(t3.iridescenceMap, e4.iridescenceMapTransform)), t3.iridescenceThicknessMap && (e4.iridescenceThicknessMap.value = t3.iridescenceThicknessMap, n2(t3.iridescenceThicknessMap, e4.iridescenceThicknessMapTransform)));
        t3.transmission > 0 && (e4.transmission.value = t3.transmission, e4.transmissionSamplerMap.value = i3.texture, e4.transmissionSamplerSize.value.set(i3.width, i3.height), t3.transmissionMap && (e4.transmissionMap.value = t3.transmissionMap, n2(t3.transmissionMap, e4.transmissionMapTransform)), e4.thickness.value = t3.thickness, t3.thicknessMap && (e4.thicknessMap.value = t3.thicknessMap, n2(t3.thicknessMap, e4.thicknessMapTransform)), e4.attenuationDistance.value = t3.attenuationDistance, e4.attenuationColor.value.copy(t3.attenuationColor));
        t3.anisotropy > 0 && (e4.anisotropyVector.value.set(t3.anisotropy * Math.cos(t3.anisotropyRotation), t3.anisotropy * Math.sin(t3.anisotropyRotation)), t3.anisotropyMap && (e4.anisotropyMap.value = t3.anisotropyMap, n2(t3.anisotropyMap, e4.anisotropyMapTransform)));
        e4.specularIntensity.value = t3.specularIntensity, e4.specularColor.value.copy(t3.specularColor), t3.specularColorMap && (e4.specularColorMap.value = t3.specularColorMap, n2(t3.specularColorMap, e4.specularColorMapTransform));
        t3.specularIntensityMap && (e4.specularIntensityMap.value = t3.specularIntensityMap, n2(t3.specularIntensityMap, e4.specularIntensityMapTransform));
      })(e3, r2, s2)) : r2.isMeshMatcapMaterial ? (i2(e3, r2), (function(e4, t3) {
        t3.matcap && (e4.matcap.value = t3.matcap);
      })(e3, r2)) : r2.isMeshDepthMaterial ? i2(e3, r2) : r2.isMeshDistanceMaterial ? (i2(e3, r2), (function(e4, n3) {
        const i3 = t2.get(n3).light;
        e4.referencePosition.value.setFromMatrixPosition(i3.matrixWorld), e4.nearDistance.value = i3.shadow.camera.near, e4.farDistance.value = i3.shadow.camera.far;
      })(e3, r2)) : r2.isMeshNormalMaterial ? i2(e3, r2) : r2.isLineBasicMaterial ? ((function(e4, t3) {
        e4.diffuse.value.copy(t3.color), e4.opacity.value = t3.opacity, t3.map && (e4.map.value = t3.map, n2(t3.map, e4.mapTransform));
      })(e3, r2), r2.isLineDashedMaterial && (function(e4, t3) {
        e4.dashSize.value = t3.dashSize, e4.totalSize.value = t3.dashSize + t3.gapSize, e4.scale.value = t3.scale;
      })(e3, r2)) : r2.isPointsMaterial ? (function(e4, t3, i3, r3) {
        e4.diffuse.value.copy(t3.color), e4.opacity.value = t3.opacity, e4.size.value = t3.size * i3, e4.scale.value = 0.5 * r3, t3.map && (e4.map.value = t3.map, n2(t3.map, e4.uvTransform));
        t3.alphaMap && (e4.alphaMap.value = t3.alphaMap, n2(t3.alphaMap, e4.alphaMapTransform));
        t3.alphaTest > 0 && (e4.alphaTest.value = t3.alphaTest);
      })(e3, r2, a2, o2) : r2.isSpriteMaterial ? (function(e4, t3) {
        e4.diffuse.value.copy(t3.color), e4.opacity.value = t3.opacity, e4.rotation.value = t3.rotation, t3.map && (e4.map.value = t3.map, n2(t3.map, e4.mapTransform));
        t3.alphaMap && (e4.alphaMap.value = t3.alphaMap, n2(t3.alphaMap, e4.alphaMapTransform));
        t3.alphaTest > 0 && (e4.alphaTest.value = t3.alphaTest);
      })(e3, r2) : r2.isShadowMaterial ? (e3.color.value.copy(r2.color), e3.opacity.value = r2.opacity) : r2.isShaderMaterial && (r2.uniformsNeedUpdate = false);
    } };
  }
  function ua2(e2, t2, n2, i2) {
    let r2 = {}, a2 = {}, o2 = [];
    const s2 = e2.getParameter(e2.MAX_UNIFORM_BUFFER_BINDINGS);
    function l2(e3, t3, n3, i3) {
      const r3 = e3.value, a3 = t3 + "_" + n3;
      if (void 0 === i3[a3]) return i3[a3] = "number" == typeof r3 || "boolean" == typeof r3 ? r3 : r3.clone(), true;
      {
        const e4 = i3[a3];
        if ("number" == typeof r3 || "boolean" == typeof r3) {
          if (e4 !== r3) return i3[a3] = r3, true;
        } else if (false === e4.equals(r3)) return e4.copy(r3), true;
      }
      return false;
    }
    function c2(e3) {
      const t3 = { boundary: 0, storage: 0 };
      return "number" == typeof e3 || "boolean" == typeof e3 ? (t3.boundary = 4, t3.storage = 4) : e3.isVector2 ? (t3.boundary = 8, t3.storage = 8) : e3.isVector3 || e3.isColor ? (t3.boundary = 16, t3.storage = 12) : e3.isVector4 ? (t3.boundary = 16, t3.storage = 16) : e3.isMatrix3 ? (t3.boundary = 48, t3.storage = 48) : e3.isMatrix4 ? (t3.boundary = 64, t3.storage = 64) : e3.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", e3), t3;
    }
    function d2(t3) {
      const n3 = t3.target;
      n3.removeEventListener("dispose", d2);
      const i3 = o2.indexOf(n3.__bindingPointIndex);
      o2.splice(i3, 1), e2.deleteBuffer(r2[n3.id]), delete r2[n3.id], delete a2[n3.id];
    }
    return { bind: function(e3, t3) {
      const n3 = t3.program;
      i2.uniformBlockBinding(e3, n3);
    }, update: function(n3, u2) {
      let f2 = r2[n3.id];
      void 0 === f2 && (!(function(e3) {
        const t3 = e3.uniforms;
        let n4 = 0;
        const i3 = 16;
        for (let e4 = 0, r4 = t3.length; e4 < r4; e4++) {
          const r5 = Array.isArray(t3[e4]) ? t3[e4] : [t3[e4]];
          for (let e5 = 0, t4 = r5.length; e5 < t4; e5++) {
            const t5 = r5[e5], a3 = Array.isArray(t5.value) ? t5.value : [t5.value];
            for (let e6 = 0, r6 = a3.length; e6 < r6; e6++) {
              const r7 = c2(a3[e6]), o3 = n4 % i3, s3 = o3 % r7.boundary, l3 = o3 + s3;
              n4 += s3, 0 !== l3 && i3 - l3 < r7.storage && (n4 += i3 - l3), t5.__data = new Float32Array(r7.storage / Float32Array.BYTES_PER_ELEMENT), t5.__offset = n4, n4 += r7.storage;
            }
          }
        }
        const r3 = n4 % i3;
        r3 > 0 && (n4 += i3 - r3);
        e3.__size = n4, e3.__cache = {};
      })(n3), f2 = (function(t3) {
        const n4 = (function() {
          for (let e3 = 0; e3 < s2; e3++) if (-1 === o2.indexOf(e3)) return o2.push(e3), e3;
          return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
        })();
        t3.__bindingPointIndex = n4;
        const i3 = e2.createBuffer(), r3 = t3.__size, a3 = t3.usage;
        return e2.bindBuffer(e2.UNIFORM_BUFFER, i3), e2.bufferData(e2.UNIFORM_BUFFER, r3, a3), e2.bindBuffer(e2.UNIFORM_BUFFER, null), e2.bindBufferBase(e2.UNIFORM_BUFFER, n4, i3), i3;
      })(n3), r2[n3.id] = f2, n3.addEventListener("dispose", d2));
      const p2 = u2.program;
      i2.updateUBOMapping(n3, p2);
      const m2 = t2.render.frame;
      a2[n3.id] !== m2 && (!(function(t3) {
        const n4 = r2[t3.id], i3 = t3.uniforms, a3 = t3.__cache;
        e2.bindBuffer(e2.UNIFORM_BUFFER, n4);
        for (let t4 = 0, n5 = i3.length; t4 < n5; t4++) {
          const n6 = Array.isArray(i3[t4]) ? i3[t4] : [i3[t4]];
          for (let i4 = 0, r3 = n6.length; i4 < r3; i4++) {
            const r4 = n6[i4];
            if (true === l2(r4, t4, i4, a3)) {
              const t5 = r4.__offset, n7 = Array.isArray(r4.value) ? r4.value : [r4.value];
              let i5 = 0;
              for (let a4 = 0; a4 < n7.length; a4++) {
                const o3 = n7[a4], s3 = c2(o3);
                "number" == typeof o3 || "boolean" == typeof o3 ? (r4.__data[0] = o3, e2.bufferSubData(e2.UNIFORM_BUFFER, t5 + i5, r4.__data)) : o3.isMatrix3 ? (r4.__data[0] = o3.elements[0], r4.__data[1] = o3.elements[1], r4.__data[2] = o3.elements[2], r4.__data[3] = 0, r4.__data[4] = o3.elements[3], r4.__data[5] = o3.elements[4], r4.__data[6] = o3.elements[5], r4.__data[7] = 0, r4.__data[8] = o3.elements[6], r4.__data[9] = o3.elements[7], r4.__data[10] = o3.elements[8], r4.__data[11] = 0) : (o3.toArray(r4.__data, i5), i5 += s3.storage / Float32Array.BYTES_PER_ELEMENT);
              }
              e2.bufferSubData(e2.UNIFORM_BUFFER, t5, r4.__data);
            }
          }
        }
        e2.bindBuffer(e2.UNIFORM_BUFFER, null);
      })(n3), a2[n3.id] = m2);
    }, dispose: function() {
      for (const t3 in r2) e2.deleteBuffer(r2[t3]);
      o2 = [], r2 = {}, a2 = {};
    } };
  }
  var wn2, Dn2, yn2, In2, Nn2, On2, kn2, Wn2, Xn2, Yn2, jn2, Kn2, qn2, Zn2, $n2, Qn2, Jn2, ei2, pi2, mi2, hi2, _i2, gi2, vi2, Ei2, Si2, Ti2, Mi2, ur2, fr2, pr2, mr2, gr2, Er2, Sr2, Rr2, Pr2, wr2, yr2, Br2, Hr2, Gr2, Kr2, ea2, ra2, aa, oa, sa2, la2, ca2, fa2;
  var init_three_module_min = __esm({
    "src/vendor/three.module.min.js"() {
      init_three_core_min();
      init_three_core_min();
      wn2 = { alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif", alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif", alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif", alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif", alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif", alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif", aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif", aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif", batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec3 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n	}\n#endif", batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif", begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif", beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif", bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated", iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif", bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif", clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif", clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif", clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif", clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif", color_fragment: "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif", color_pars_fragment: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif", color_pars_vertex: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec3 vColor;\n#endif", color_vertex: "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n	vColor.xyz *= batchingColor.xyz;\n#endif", common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n	mat3 tmp;\n	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n	return tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated", cube_uv_reflection_fragment: "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		uv.x += filterInt * 3.0 * cubeUV_minTileSize;\n		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n		uv.x *= CUBEUV_TEXEL_WIDTH;\n		uv.y *= CUBEUV_TEXEL_HEIGHT;\n		#ifdef texture2DGradEXT\n			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n		#else\n			return texture2D( envMap, uv ).rgb;\n		#endif\n	}\n	#define cubeUV_r0 1.0\n	#define cubeUV_m0 - 2.0\n	#define cubeUV_r1 0.8\n	#define cubeUV_m1 - 1.0\n	#define cubeUV_r4 0.4\n	#define cubeUV_m4 2.0\n	#define cubeUV_r5 0.305\n	#define cubeUV_m5 3.0\n	#define cubeUV_r6 0.21\n	#define cubeUV_m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= cubeUV_r1 ) {\n			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n		} else if ( roughness >= cubeUV_r4 ) {\n			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n		} else if ( roughness >= cubeUV_r5 ) {\n			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n		} else if ( roughness >= cubeUV_r6 ) {\n			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif", defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif", displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif", displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif", emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif", emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif", colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );", colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}", envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif", envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform mat3 envMapRotation;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n	\n#endif", envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif", envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif", envmap_physical_pars_fragment: "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_CUBE_UV\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n#endif", envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif", fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif", fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif", fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif", fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif", gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}", lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif", lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;", lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert", lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif", lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;", lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon", lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;", lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong", lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif", lights_physical_pars_fragment: "struct PhysicalMaterial {\n	vec3 diffuseColor;\n	float roughness;\n	vec3 specularColor;\n	float specularF90;\n	float dispersion;\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		float v = 0.5 / ( gv + gl );\n		return saturate(v);\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = material.clearcoatRoughness;\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColor;\n	float f90 = material.specularF90;\n	float roughness = material.roughness;\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n	return saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n	vec4 r = roughness * c0 + c1;\n	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n	return fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n	#endif\n	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n	#endif\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n	#endif\n	vec3 totalScattering = singleScattering + multiScattering;\n	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n	reflectedLight.indirectSpecular += radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}", lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n	}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif", lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getIBLIrradiance( geometryNormal );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif", lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif", logdepthbuf_fragment: "#if defined( USE_LOGDEPTHBUF )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif", logdepthbuf_pars_fragment: "#if defined( USE_LOGDEPTHBUF )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif", logdepthbuf_pars_vertex: "#ifdef USE_LOGDEPTHBUF\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif", logdepthbuf_vertex: "#ifdef USE_LOGDEPTHBUF\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif", map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif", map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif", map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif", map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif", metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif", metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif", morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif", morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	vColor *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif", morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif", morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif", morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif", normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;", normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif", normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif", normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif", normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif", normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif", clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif", clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif", clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif", iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif", opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );", packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * depth - far );\n}", premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif", project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;", dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif", dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif", roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif", roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif", shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		float hard_shadow = step( compare , distribution.x );\n		if (hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x ;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		\n		float lightToPositionLength = length( lightToPosition );\n		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n				shadow = (\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n				) * ( 1.0 / 9.0 );\n			#else\n				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n			#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n#endif", shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif", shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif", shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}", skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif", skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif", skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif", skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif", specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif", specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif", tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif", tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }", transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = inverseTransformDirection( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif", transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif", uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif", uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif", uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif", worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif", background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}", background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}", backgroundCube_frag: "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}", cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}", depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}", distanceRGBA_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}", distanceRGBA_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}", equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}", equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}", linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}", meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}", meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}", meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}", meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}", meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}", meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}", points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}", shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}", sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}", sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}" };
      Dn2 = { common: { diffuse: { value: new $r(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Gs() }, alphaMap: { value: null }, alphaMapTransform: { value: new Gs() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Gs() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Gs() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Gs() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Gs() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Gs() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Gs() }, normalScale: { value: new Zs(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Gs() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Gs() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Gs() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Gs() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new $r(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new $r(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Gs() }, alphaTest: { value: 0 }, uvTransform: { value: new Gs() } }, sprite: { diffuse: { value: new $r(16777215) }, opacity: { value: 1 }, center: { value: new Zs(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Gs() }, alphaMap: { value: null }, alphaMapTransform: { value: new Gs() }, alphaTest: { value: 0 } } };
      yn2 = { basic: { uniforms: Dn([Dn2.common, Dn2.specularmap, Dn2.envmap, Dn2.aomap, Dn2.lightmap, Dn2.fog]), vertexShader: wn2.meshbasic_vert, fragmentShader: wn2.meshbasic_frag }, lambert: { uniforms: Dn([Dn2.common, Dn2.specularmap, Dn2.envmap, Dn2.aomap, Dn2.lightmap, Dn2.emissivemap, Dn2.bumpmap, Dn2.normalmap, Dn2.displacementmap, Dn2.fog, Dn2.lights, { emissive: { value: new $r(0) } }]), vertexShader: wn2.meshlambert_vert, fragmentShader: wn2.meshlambert_frag }, phong: { uniforms: Dn([Dn2.common, Dn2.specularmap, Dn2.envmap, Dn2.aomap, Dn2.lightmap, Dn2.emissivemap, Dn2.bumpmap, Dn2.normalmap, Dn2.displacementmap, Dn2.fog, Dn2.lights, { emissive: { value: new $r(0) }, specular: { value: new $r(1118481) }, shininess: { value: 30 } }]), vertexShader: wn2.meshphong_vert, fragmentShader: wn2.meshphong_frag }, standard: { uniforms: Dn([Dn2.common, Dn2.envmap, Dn2.aomap, Dn2.lightmap, Dn2.emissivemap, Dn2.bumpmap, Dn2.normalmap, Dn2.displacementmap, Dn2.roughnessmap, Dn2.metalnessmap, Dn2.fog, Dn2.lights, { emissive: { value: new $r(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: wn2.meshphysical_vert, fragmentShader: wn2.meshphysical_frag }, toon: { uniforms: Dn([Dn2.common, Dn2.aomap, Dn2.lightmap, Dn2.emissivemap, Dn2.bumpmap, Dn2.normalmap, Dn2.displacementmap, Dn2.gradientmap, Dn2.fog, Dn2.lights, { emissive: { value: new $r(0) } }]), vertexShader: wn2.meshtoon_vert, fragmentShader: wn2.meshtoon_frag }, matcap: { uniforms: Dn([Dn2.common, Dn2.bumpmap, Dn2.normalmap, Dn2.displacementmap, Dn2.fog, { matcap: { value: null } }]), vertexShader: wn2.meshmatcap_vert, fragmentShader: wn2.meshmatcap_frag }, points: { uniforms: Dn([Dn2.points, Dn2.fog]), vertexShader: wn2.points_vert, fragmentShader: wn2.points_frag }, dashed: { uniforms: Dn([Dn2.common, Dn2.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: wn2.linedashed_vert, fragmentShader: wn2.linedashed_frag }, depth: { uniforms: Dn([Dn2.common, Dn2.displacementmap]), vertexShader: wn2.depth_vert, fragmentShader: wn2.depth_frag }, normal: { uniforms: Dn([Dn2.common, Dn2.bumpmap, Dn2.normalmap, Dn2.displacementmap, { opacity: { value: 1 } }]), vertexShader: wn2.meshnormal_vert, fragmentShader: wn2.meshnormal_frag }, sprite: { uniforms: Dn([Dn2.sprite, Dn2.fog]), vertexShader: wn2.sprite_vert, fragmentShader: wn2.sprite_frag }, background: { uniforms: { uvTransform: { value: new Gs() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: wn2.background_vert, fragmentShader: wn2.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Gs() } }, vertexShader: wn2.backgroundCube_vert, fragmentShader: wn2.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: wn2.cube_vert, fragmentShader: wn2.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: wn2.equirect_vert, fragmentShader: wn2.equirect_frag }, distanceRGBA: { uniforms: Dn([Dn2.common, Dn2.displacementmap, { referencePosition: { value: new Ii() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: wn2.distanceRGBA_vert, fragmentShader: wn2.distanceRGBA_frag }, shadow: { uniforms: Dn([Dn2.lights, Dn2.fog, { color: { value: new $r(0) }, opacity: { value: 1 } }]), vertexShader: wn2.shadow_vert, fragmentShader: wn2.shadow_frag } };
      yn2.physical = { uniforms: Dn([yn2.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Gs() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Gs() }, clearcoatNormalScale: { value: new Zs(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Gs() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Gs() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Gs() }, sheen: { value: 0 }, sheenColor: { value: new $r(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Gs() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Gs() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Gs() }, transmissionSamplerSize: { value: new Zs() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Gs() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new $r(0) }, specularColor: { value: new $r(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Gs() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Gs() }, anisotropyVector: { value: new Zs() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Gs() } }]), vertexShader: wn2.meshphysical_vert, fragmentShader: wn2.meshphysical_frag };
      In2 = { r: 0, b: 0, g: 0 };
      Nn2 = new yr();
      On2 = new nr();
      kn2 = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
      Wn2 = 20;
      Xn2 = new Tc();
      Yn2 = new $r();
      jn2 = null;
      Kn2 = 0;
      qn2 = 0;
      Zn2 = false;
      $n2 = (1 + Math.sqrt(5)) / 2;
      Qn2 = 1 / $n2;
      Jn2 = [new Ii(-$n2, Qn2, 0), new Ii($n2, Qn2, 0), new Ii(-Qn2, 0, $n2), new Ii(Qn2, 0, $n2), new Ii(0, $n2, -Qn2), new Ii(0, $n2, Qn2), new Ii(-1, 1, -1), new Ii(1, 1, -1), new Ii(-1, 1, 1), new Ii(1, 1, 1)];
      ei2 = class {
        constructor(e2) {
          this._renderer = e2, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
        }
        fromScene(e2, t2 = 0, n2 = 0.1, i2 = 100) {
          jn2 = this._renderer.getRenderTarget(), Kn2 = this._renderer.getActiveCubeFace(), qn2 = this._renderer.getActiveMipmapLevel(), Zn2 = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(256);
          const r2 = this._allocateTargets();
          return r2.depthBuffer = true, this._sceneToCubeUV(e2, n2, i2, r2), t2 > 0 && this._blur(r2, 0, 0, t2), this._applyPMREM(r2), this._cleanup(r2), r2;
        }
        fromEquirectangular(e2, t2 = null) {
          return this._fromTexture(e2, t2);
        }
        fromCubemap(e2, t2 = null) {
          return this._fromTexture(e2, t2);
        }
        compileCubemapShader() {
          null === this._cubemapMaterial && (this._cubemapMaterial = ri2(), this._compileMaterial(this._cubemapMaterial));
        }
        compileEquirectangularShader() {
          null === this._equirectMaterial && (this._equirectMaterial = ii2(), this._compileMaterial(this._equirectMaterial));
        }
        dispose() {
          this._dispose(), null !== this._cubemapMaterial && this._cubemapMaterial.dispose(), null !== this._equirectMaterial && this._equirectMaterial.dispose();
        }
        _setSize(e2) {
          this._lodMax = Math.floor(Math.log2(e2)), this._cubeSize = Math.pow(2, this._lodMax);
        }
        _dispose() {
          null !== this._blurMaterial && this._blurMaterial.dispose(), null !== this._pingPongRenderTarget && this._pingPongRenderTarget.dispose();
          for (let e2 = 0; e2 < this._lodPlanes.length; e2++) this._lodPlanes[e2].dispose();
        }
        _cleanup(e2) {
          this._renderer.setRenderTarget(jn2, Kn2, qn2), this._renderer.xr.enabled = Zn2, e2.scissorTest = false, ni2(e2, 0, 0, e2.width, e2.height);
        }
        _fromTexture(e2, t2) {
          e2.mapping === ht || e2.mapping === lt ? this._setSize(0 === e2.image.length ? 16 : e2.image[0].width || e2.image[0].image.width) : this._setSize(e2.image.width / 4), jn2 = this._renderer.getRenderTarget(), Kn2 = this._renderer.getActiveCubeFace(), qn2 = this._renderer.getActiveMipmapLevel(), Zn2 = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
          const n2 = t2 || this._allocateTargets();
          return this._textureToCubeUV(e2, n2), this._applyPMREM(n2), this._cleanup(n2), n2;
        }
        _allocateTargets() {
          const e2 = 3 * Math.max(this._cubeSize, 112), t2 = 4 * this._cubeSize, n2 = { magFilter: wt, minFilter: wt, generateMipmaps: false, type: Et, format: Wt, colorSpace: $e, depthBuffer: false }, i2 = ti(e2, t2, n2);
          if (null === this._pingPongRenderTarget || this._pingPongRenderTarget.width !== e2 || this._pingPongRenderTarget.height !== t2) {
            null !== this._pingPongRenderTarget && this._dispose(), this._pingPongRenderTarget = ti(e2, t2, n2);
            const { _lodMax: i3 } = this;
            ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = (function(e3) {
              const t3 = [], n3 = [], i4 = [];
              let r2 = e3;
              const a2 = e3 - 4 + 1 + kn2.length;
              for (let o2 = 0; o2 < a2; o2++) {
                const a3 = Math.pow(2, r2);
                n3.push(a3);
                let s2 = 1 / a3;
                o2 > e3 - 4 ? s2 = kn2[o2 - e3 + 4 - 1] : 0 === o2 && (s2 = 0), i4.push(s2);
                const l2 = 1 / (a3 - 2), c2 = -l2, d2 = 1 + l2, u2 = [c2, c2, d2, c2, d2, d2, c2, c2, d2, d2, c2, d2], f2 = 6, p2 = 6, m2 = 3, h2 = 2, _2 = 1, g2 = new Float32Array(m2 * p2 * f2), v2 = new Float32Array(h2 * p2 * f2), E2 = new Float32Array(_2 * p2 * f2);
                for (let e4 = 0; e4 < f2; e4++) {
                  const t4 = e4 % 3 * 2 / 3 - 1, n4 = e4 > 2 ? 0 : -1, i5 = [t4, n4, 0, t4 + 2 / 3, n4, 0, t4 + 2 / 3, n4 + 1, 0, t4, n4, 0, t4 + 2 / 3, n4 + 1, 0, t4, n4 + 1, 0];
                  g2.set(i5, m2 * p2 * e4), v2.set(u2, h2 * p2 * e4);
                  const r3 = [e4, e4, e4, e4, e4, e4];
                  E2.set(r3, _2 * p2 * e4);
                }
                const S2 = new zn();
                S2.setAttribute("position", new cn(g2, m2)), S2.setAttribute("uv", new cn(v2, h2)), S2.setAttribute("faceIndex", new cn(E2, _2)), t3.push(S2), r2 > 4 && r2--;
              }
              return { lodPlanes: t3, sizeLods: n3, sigmas: i4 };
            })(i3)), this._blurMaterial = (function(e3, t3, n3) {
              const i4 = new Float32Array(Wn2), a2 = new Ii(0, 1, 0), o2 = new Jn({ name: "SphericalGaussianBlur", defines: { n: Wn2, CUBEUV_TEXEL_WIDTH: 1 / t3, CUBEUV_TEXEL_HEIGHT: 1 / n3, CUBEUV_MAX_MIP: `${e3}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: i4 }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: a2 } }, vertexShader: ai2(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n			uniform int samples;\n			uniform float weights[ n ];\n			uniform bool latitudinal;\n			uniform float dTheta;\n			uniform float mipInt;\n			uniform vec3 poleAxis;\n\n			#define ENVMAP_TYPE_CUBE_UV\n			#include <cube_uv_reflection_fragment>\n\n			vec3 getSample( float theta, vec3 axis ) {\n\n				float cosTheta = cos( theta );\n				// Rodrigues' axis-angle rotation\n				vec3 sampleDirection = vOutputDirection * cosTheta\n					+ cross( axis, vOutputDirection ) * sin( theta )\n					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n				return bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n			}\n\n			void main() {\n\n				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n				}\n\n				axis = normalize( axis );\n\n				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n				for ( int i = 1; i < n; i++ ) {\n\n					if ( i >= samples ) {\n\n						break;\n\n					}\n\n					float theta = dTheta * float( i );\n					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n				}\n\n			}\n		", blending: m, depthTest: false, depthWrite: false });
              return o2;
            })(i3, e2, t2);
          }
          return i2;
        }
        _compileMaterial(e2) {
          const t2 = new Vn(this._lodPlanes[0], e2);
          this._renderer.compile(t2, Xn2);
        }
        _sceneToCubeUV(e2, t2, n2, i2) {
          const r2 = new $n(90, 1, t2, n2), a2 = [1, -1, 1, 1, 1, 1], l2 = [1, 1, 1, -1, -1, -1], c2 = this._renderer, u2 = c2.autoClear, f2 = c2.toneMapping;
          c2.getClearColor(Yn2), c2.toneMapping = $, c2.autoClear = false;
          const p2 = new en({ name: "PMREM.Background", side: d, depthWrite: false, depthTest: false }), m2 = new Vn(new jn(), p2);
          let h2 = false;
          const _2 = e2.background;
          _2 ? _2.isColor && (p2.color.copy(_2), e2.background = null, h2 = true) : (p2.color.copy(Yn2), h2 = true);
          for (let t3 = 0; t3 < 6; t3++) {
            const n3 = t3 % 3;
            0 === n3 ? (r2.up.set(0, a2[t3], 0), r2.lookAt(l2[t3], 0, 0)) : 1 === n3 ? (r2.up.set(0, 0, a2[t3]), r2.lookAt(0, l2[t3], 0)) : (r2.up.set(0, a2[t3], 0), r2.lookAt(0, 0, l2[t3]));
            const o2 = this._cubeSize;
            ni2(i2, n3 * o2, t3 > 2 ? o2 : 0, o2, o2), c2.setRenderTarget(i2), h2 && c2.render(m2, r2), c2.render(e2, r2);
          }
          m2.geometry.dispose(), m2.material.dispose(), c2.toneMapping = f2, c2.autoClear = u2, e2.background = _2;
        }
        _textureToCubeUV(e2, t2) {
          const n2 = this._renderer, i2 = e2.mapping === ht || e2.mapping === lt;
          i2 ? (null === this._cubemapMaterial && (this._cubemapMaterial = ri2()), this._cubemapMaterial.uniforms.flipEnvMap.value = false === e2.isRenderTargetTexture ? -1 : 1) : null === this._equirectMaterial && (this._equirectMaterial = ii2());
          const r2 = i2 ? this._cubemapMaterial : this._equirectMaterial, a2 = new Vn(this._lodPlanes[0], r2);
          r2.uniforms.envMap.value = e2;
          const s2 = this._cubeSize;
          ni2(t2, 0, 0, 3 * s2, 2 * s2), n2.setRenderTarget(t2), n2.render(a2, Xn2);
        }
        _applyPMREM(e2) {
          const t2 = this._renderer, n2 = t2.autoClear;
          t2.autoClear = false;
          const i2 = this._lodPlanes.length;
          for (let t3 = 1; t3 < i2; t3++) {
            const n3 = Math.sqrt(this._sigmas[t3] * this._sigmas[t3] - this._sigmas[t3 - 1] * this._sigmas[t3 - 1]), r2 = Jn2[(i2 - t3 - 1) % Jn2.length];
            this._blur(e2, t3 - 1, t3, n3, r2);
          }
          t2.autoClear = n2;
        }
        _blur(e2, t2, n2, i2, r2) {
          const a2 = this._pingPongRenderTarget;
          this._halfBlur(e2, a2, t2, n2, i2, "latitudinal", r2), this._halfBlur(a2, e2, n2, n2, i2, "longitudinal", r2);
        }
        _halfBlur(e2, t2, n2, i2, r2, a2, s2) {
          const l2 = this._renderer, c2 = this._blurMaterial;
          "latitudinal" !== a2 && "longitudinal" !== a2 && console.error("blur direction must be either latitudinal or longitudinal!");
          const d2 = new Vn(this._lodPlanes[i2], c2), u2 = c2.uniforms, f2 = this._sizeLods[n2] - 1, p2 = isFinite(r2) ? Math.PI / (2 * f2) : 2 * Math.PI / 39, m2 = r2 / p2, h2 = isFinite(r2) ? 1 + Math.floor(3 * m2) : Wn2;
          h2 > Wn2 && console.warn(`sigmaRadians, ${r2}, is too large and will clip, as it requested ${h2} samples when the maximum is set to 20`);
          const _2 = [];
          let g2 = 0;
          for (let e3 = 0; e3 < Wn2; ++e3) {
            const t3 = e3 / m2, n3 = Math.exp(-t3 * t3 / 2);
            _2.push(n3), 0 === e3 ? g2 += n3 : e3 < h2 && (g2 += 2 * n3);
          }
          for (let e3 = 0; e3 < _2.length; e3++) _2[e3] = _2[e3] / g2;
          u2.envMap.value = e2.texture, u2.samples.value = h2, u2.weights.value = _2, u2.latitudinal.value = "latitudinal" === a2, s2 && (u2.poleAxis.value = s2);
          const { _lodMax: v2 } = this;
          u2.dTheta.value = p2, u2.mipInt.value = v2 - n2;
          const E2 = this._sizeLods[i2];
          ni2(t2, 3 * E2 * (i2 > v2 - 4 ? i2 - v2 + 4 : 0), 4 * (this._cubeSize - E2), 3 * E2, 2 * E2), l2.setRenderTarget(t2), l2.render(d2, Xn2);
        }
      };
      pi2 = new vi();
      mi2 = new $a(1, 1);
      hi2 = new _i();
      _i2 = new Ti();
      gi2 = new to();
      vi2 = [];
      Ei2 = [];
      Si2 = new Float32Array(16);
      Ti2 = new Float32Array(9);
      Mi2 = new Float32Array(4);
      ur2 = class {
        constructor(e2, t2, n2) {
          this.id = e2, this.addr = n2, this.cache = [], this.type = t2.type, this.setValue = (function(e3) {
            switch (e3) {
              case 5126:
                return Ci2;
              case 35664:
                return Li2;
              case 35665:
                return Pi2;
              case 35666:
                return Ui2;
              case 35674:
                return wi2;
              case 35675:
                return Di2;
              case 35676:
                return yi2;
              case 5124:
              case 35670:
                return Ii2;
              case 35667:
              case 35671:
                return Ni2;
              case 35668:
              case 35672:
                return Oi2;
              case 35669:
              case 35673:
                return Fi2;
              case 5125:
                return Bi2;
              case 36294:
                return Hi2;
              case 36295:
                return Gi2;
              case 36296:
                return Vi2;
              case 35678:
              case 36198:
              case 36298:
              case 36306:
              case 35682:
                return zi2;
              case 35679:
              case 36299:
              case 36307:
                return ki2;
              case 35680:
              case 36300:
              case 36308:
              case 36293:
                return Wi2;
              case 36289:
              case 36303:
              case 36311:
              case 36292:
                return Xi2;
            }
          })(t2.type);
        }
      };
      fr2 = class {
        constructor(e2, t2, n2) {
          this.id = e2, this.addr = n2, this.cache = [], this.type = t2.type, this.size = t2.size, this.setValue = (function(e3) {
            switch (e3) {
              case 5126:
                return Yi2;
              case 35664:
                return ji2;
              case 35665:
                return Ki2;
              case 35666:
                return qi2;
              case 35674:
                return Zi2;
              case 35675:
                return $i2;
              case 35676:
                return Qi2;
              case 5124:
              case 35670:
                return Ji2;
              case 35667:
              case 35671:
                return er2;
              case 35668:
              case 35672:
                return tr2;
              case 35669:
              case 35673:
                return nr2;
              case 5125:
                return ir2;
              case 36294:
                return rr2;
              case 36295:
                return ar2;
              case 36296:
                return or2;
              case 35678:
              case 36198:
              case 36298:
              case 36306:
              case 35682:
                return sr2;
              case 35679:
              case 36299:
              case 36307:
                return lr2;
              case 35680:
              case 36300:
              case 36308:
              case 36293:
                return cr2;
              case 36289:
              case 36303:
              case 36311:
              case 36292:
                return dr2;
            }
          })(t2.type);
        }
      };
      pr2 = class {
        constructor(e2) {
          this.id = e2, this.seq = [], this.map = {};
        }
        setValue(e2, t2, n2) {
          const i2 = this.seq;
          for (let r2 = 0, a2 = i2.length; r2 !== a2; ++r2) {
            const a3 = i2[r2];
            a3.setValue(e2, t2[a3.id], n2);
          }
        }
      };
      mr2 = /(\w+)(\])?(\[|\.)?/g;
      gr2 = class {
        constructor(e2, t2) {
          this.seq = [], this.map = {};
          const n2 = e2.getProgramParameter(t2, e2.ACTIVE_UNIFORMS);
          for (let i2 = 0; i2 < n2; ++i2) {
            const n3 = e2.getActiveUniform(t2, i2);
            _r2(n3, e2.getUniformLocation(t2, n3.name), this);
          }
        }
        setValue(e2, t2, n2, i2) {
          const r2 = this.map[t2];
          void 0 !== r2 && r2.setValue(e2, n2, i2);
        }
        setOptional(e2, t2, n2) {
          const i2 = t2[n2];
          void 0 !== i2 && this.setValue(e2, n2, i2);
        }
        static upload(e2, t2, n2, i2) {
          for (let r2 = 0, a2 = t2.length; r2 !== a2; ++r2) {
            const a3 = t2[r2], o2 = n2[a3.id];
            false !== o2.needsUpdate && a3.setValue(e2, o2.value, i2);
          }
        }
        static seqWithValue(e2, t2) {
          const n2 = [];
          for (let i2 = 0, r2 = e2.length; i2 !== r2; ++i2) {
            const r3 = e2[i2];
            r3.id in t2 && n2.push(r3);
          }
          return n2;
        }
      };
      Er2 = 0;
      Sr2 = new Gs();
      Rr2 = new Ii();
      Pr2 = /^[ \t]*#include +<([\w\d./]+)>/gm;
      wr2 = /* @__PURE__ */ new Map();
      yr2 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
      Br2 = 0;
      Hr2 = class {
        constructor() {
          this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
        }
        update(e2) {
          const t2 = e2.vertexShader, n2 = e2.fragmentShader, i2 = this._getShaderStage(t2), r2 = this._getShaderStage(n2), a2 = this._getShaderCacheForMaterial(e2);
          return false === a2.has(i2) && (a2.add(i2), i2.usedTimes++), false === a2.has(r2) && (a2.add(r2), r2.usedTimes++), this;
        }
        remove(e2) {
          const t2 = this.materialCache.get(e2);
          for (const e3 of t2) e3.usedTimes--, 0 === e3.usedTimes && this.shaderCache.delete(e3.code);
          return this.materialCache.delete(e2), this;
        }
        getVertexShaderID(e2) {
          return this._getShaderStage(e2.vertexShader).id;
        }
        getFragmentShaderID(e2) {
          return this._getShaderStage(e2.fragmentShader).id;
        }
        dispose() {
          this.shaderCache.clear(), this.materialCache.clear();
        }
        _getShaderCacheForMaterial(e2) {
          const t2 = this.materialCache;
          let n2 = t2.get(e2);
          return void 0 === n2 && (n2 = /* @__PURE__ */ new Set(), t2.set(e2, n2)), n2;
        }
        _getShaderStage(e2) {
          const t2 = this.shaderCache;
          let n2 = t2.get(e2);
          return void 0 === n2 && (n2 = new Gr2(e2), t2.set(e2, n2)), n2;
        }
      };
      Gr2 = class {
        constructor(e2) {
          this.id = Br2++, this.code = e2, this.usedTimes = 0;
        }
      };
      Kr2 = 0;
      ea2 = { [W]: j, [U]: J, [H]: X, [D]: q, [j]: W, [J]: U, [X]: H, [q]: D };
      ra2 = { type: "move" };
      aa = class {
        constructor() {
          this._targetRay = null, this._grip = null, this._hand = null;
        }
        getHandSpace() {
          return null === this._hand && (this._hand = new Ha(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
        }
        getTargetRaySpace() {
          return null === this._targetRay && (this._targetRay = new Ha(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new Ii(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new Ii()), this._targetRay;
        }
        getGripSpace() {
          return null === this._grip && (this._grip = new Ha(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new Ii(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new Ii()), this._grip;
        }
        dispatchEvent(e2) {
          return null !== this._targetRay && this._targetRay.dispatchEvent(e2), null !== this._grip && this._grip.dispatchEvent(e2), null !== this._hand && this._hand.dispatchEvent(e2), this;
        }
        connect(e2) {
          if (e2 && e2.hand) {
            const t2 = this._hand;
            if (t2) for (const n2 of e2.hand.values()) this._getHandJoint(t2, n2);
          }
          return this.dispatchEvent({ type: "connected", data: e2 }), this;
        }
        disconnect(e2) {
          return this.dispatchEvent({ type: "disconnected", data: e2 }), null !== this._targetRay && (this._targetRay.visible = false), null !== this._grip && (this._grip.visible = false), null !== this._hand && (this._hand.visible = false), this;
        }
        update(e2, t2, n2) {
          let i2 = null, r2 = null, a2 = null;
          const o2 = this._targetRay, s2 = this._grip, l2 = this._hand;
          if (e2 && "visible-blurred" !== t2.session.visibilityState) {
            if (l2 && e2.hand) {
              a2 = true;
              for (const i4 of e2.hand.values()) {
                const e3 = t2.getJointPose(i4, n2), r4 = this._getHandJoint(l2, i4);
                null !== e3 && (r4.matrix.fromArray(e3.transform.matrix), r4.matrix.decompose(r4.position, r4.rotation, r4.scale), r4.matrixWorldNeedsUpdate = true, r4.jointRadius = e3.radius), r4.visible = null !== e3;
              }
              const i3 = l2.joints["index-finger-tip"], r3 = l2.joints["thumb-tip"], o3 = i3.position.distanceTo(r3.position), s3 = 0.02, c2 = 5e-3;
              l2.inputState.pinching && o3 > s3 + c2 ? (l2.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e2.handedness, target: this })) : !l2.inputState.pinching && o3 <= s3 - c2 && (l2.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e2.handedness, target: this }));
            } else null !== s2 && e2.gripSpace && (r2 = t2.getPose(e2.gripSpace, n2), null !== r2 && (s2.matrix.fromArray(r2.transform.matrix), s2.matrix.decompose(s2.position, s2.rotation, s2.scale), s2.matrixWorldNeedsUpdate = true, r2.linearVelocity ? (s2.hasLinearVelocity = true, s2.linearVelocity.copy(r2.linearVelocity)) : s2.hasLinearVelocity = false, r2.angularVelocity ? (s2.hasAngularVelocity = true, s2.angularVelocity.copy(r2.angularVelocity)) : s2.hasAngularVelocity = false));
            null !== o2 && (i2 = t2.getPose(e2.targetRaySpace, n2), null === i2 && null !== r2 && (i2 = r2), null !== i2 && (o2.matrix.fromArray(i2.transform.matrix), o2.matrix.decompose(o2.position, o2.rotation, o2.scale), o2.matrixWorldNeedsUpdate = true, i2.linearVelocity ? (o2.hasLinearVelocity = true, o2.linearVelocity.copy(i2.linearVelocity)) : o2.hasLinearVelocity = false, i2.angularVelocity ? (o2.hasAngularVelocity = true, o2.angularVelocity.copy(i2.angularVelocity)) : o2.hasAngularVelocity = false, this.dispatchEvent(ra2)));
          }
          return null !== o2 && (o2.visible = null !== i2), null !== s2 && (s2.visible = null !== r2), null !== l2 && (l2.visible = null !== a2), this;
        }
        _getHandJoint(e2, t2) {
          if (void 0 === e2.joints[t2.jointName]) {
            const n2 = new Ha();
            n2.matrixAutoUpdate = false, n2.visible = false, e2.joints[t2.jointName] = n2, e2.add(n2);
          }
          return e2.joints[t2.jointName];
        }
      };
      oa = class {
        constructor() {
          this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
        }
        init(e2, t2, n2) {
          if (null === this.texture) {
            const i2 = new vi();
            e2.properties.get(i2).__webglTexture = t2.texture, t2.depthNear === n2.depthNear && t2.depthFar === n2.depthFar || (this.depthNear = t2.depthNear, this.depthFar = t2.depthFar), this.texture = i2;
          }
        }
        getMesh(e2) {
          if (null !== this.texture && null === this.mesh) {
            const t2 = e2.cameras[0].viewport, n2 = new Jn({ vertexShader: "\nvoid main() {\n\n	gl_Position = vec4( position, 1.0 );\n\n}", fragmentShader: "\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n	if ( coord.x >= 1.0 ) {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n	} else {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n	}\n\n}", uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t2.z }, depthHeight: { value: t2.w } } });
            this.mesh = new Vn(new ul(20, 20), n2);
          }
          return this.mesh;
        }
        reset() {
          this.texture = null, this.mesh = null;
        }
        getDepthTexture() {
          return this.texture;
        }
      };
      sa2 = class extends Ns {
        constructor(e2, t2) {
          super();
          const i2 = this;
          let a2 = null, o2 = 1, s2 = null, l2 = "local-floor", c2 = 1, d2 = null, u2 = null, f2 = null, p2 = null, m2 = null, h2 = null;
          const _2 = new oa(), g2 = t2.getContextAttributes();
          let v2 = null, S2 = null;
          const M2 = [], x2 = [], R2 = new Zs();
          let A2 = null;
          const b2 = new $n();
          b2.viewport = new wi();
          const C2 = new $n();
          C2.viewport = new wi();
          const L2 = [b2, C2], U2 = new Zc();
          let w2 = null, D2 = null;
          function y2(e3) {
            const t3 = x2.indexOf(e3.inputSource);
            if (-1 === t3) return;
            const n2 = M2[t3];
            void 0 !== n2 && (n2.update(e3.inputSource, e3.frame, d2 || s2), n2.dispatchEvent({ type: e3.type, data: e3.inputSource }));
          }
          function N2() {
            a2.removeEventListener("select", y2), a2.removeEventListener("selectstart", y2), a2.removeEventListener("selectend", y2), a2.removeEventListener("squeeze", y2), a2.removeEventListener("squeezestart", y2), a2.removeEventListener("squeezeend", y2), a2.removeEventListener("end", N2), a2.removeEventListener("inputsourceschange", O2);
            for (let e3 = 0; e3 < M2.length; e3++) {
              const t3 = x2[e3];
              null !== t3 && (x2[e3] = null, M2[e3].disconnect(t3));
            }
            w2 = null, D2 = null, _2.reset(), e2.setRenderTarget(v2), m2 = null, p2 = null, f2 = null, a2 = null, S2 = null, V2.stop(), i2.isPresenting = false, e2.setPixelRatio(A2), e2.setSize(R2.width, R2.height, false), i2.dispatchEvent({ type: "sessionend" });
          }
          function O2(e3) {
            for (let t3 = 0; t3 < e3.removed.length; t3++) {
              const n2 = e3.removed[t3], i3 = x2.indexOf(n2);
              i3 >= 0 && (x2[i3] = null, M2[i3].disconnect(n2));
            }
            for (let t3 = 0; t3 < e3.added.length; t3++) {
              const n2 = e3.added[t3];
              let i3 = x2.indexOf(n2);
              if (-1 === i3) {
                for (let e4 = 0; e4 < M2.length; e4++) {
                  if (e4 >= x2.length) {
                    x2.push(n2), i3 = e4;
                    break;
                  }
                  if (null === x2[e4]) {
                    x2[e4] = n2, i3 = e4;
                    break;
                  }
                }
                if (-1 === i3) break;
              }
              const r2 = M2[i3];
              r2 && r2.connect(n2);
            }
          }
          this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(e3) {
            let t3 = M2[e3];
            return void 0 === t3 && (t3 = new aa(), M2[e3] = t3), t3.getTargetRaySpace();
          }, this.getControllerGrip = function(e3) {
            let t3 = M2[e3];
            return void 0 === t3 && (t3 = new aa(), M2[e3] = t3), t3.getGripSpace();
          }, this.getHand = function(e3) {
            let t3 = M2[e3];
            return void 0 === t3 && (t3 = new aa(), M2[e3] = t3), t3.getHandSpace();
          }, this.setFramebufferScaleFactor = function(e3) {
            o2 = e3, true === i2.isPresenting && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
          }, this.setReferenceSpaceType = function(e3) {
            l2 = e3, true === i2.isPresenting && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
          }, this.getReferenceSpace = function() {
            return d2 || s2;
          }, this.setReferenceSpace = function(e3) {
            d2 = e3;
          }, this.getBaseLayer = function() {
            return null !== p2 ? p2 : m2;
          }, this.getBinding = function() {
            return f2;
          }, this.getFrame = function() {
            return h2;
          }, this.getSession = function() {
            return a2;
          }, this.setSession = async function(n2) {
            if (a2 = n2, null !== a2) {
              v2 = e2.getRenderTarget(), a2.addEventListener("select", y2), a2.addEventListener("selectstart", y2), a2.addEventListener("selectend", y2), a2.addEventListener("squeeze", y2), a2.addEventListener("squeezestart", y2), a2.addEventListener("squeezeend", y2), a2.addEventListener("end", N2), a2.addEventListener("inputsourceschange", O2), true !== g2.xrCompatible && await t2.makeXRCompatible(), A2 = e2.getPixelRatio(), e2.getSize(R2);
              if (void 0 !== a2.enabledFeatures && a2.enabledFeatures.includes("layers")) {
                let n3 = null, i3 = null, r2 = null;
                g2.depth && (r2 = g2.stencil ? t2.DEPTH24_STENCIL8 : t2.DEPTH_COMPONENT24, n3 = g2.stencil ? Ht : Dt, i3 = g2.stencil ? Ft : kt);
                const s3 = { colorFormat: t2.RGBA8, depthFormat: r2, scaleFactor: o2 };
                f2 = new XRWebGLBinding(a2, t2), p2 = f2.createProjectionLayer(s3), a2.updateRenderState({ layers: [p2] }), e2.setPixelRatio(1), e2.setSize(p2.textureWidth, p2.textureHeight, false), S2 = new Si(p2.textureWidth, p2.textureHeight, { format: Wt, type: Tt, depthTexture: new $a(p2.textureWidth, p2.textureHeight, i3, void 0, void 0, void 0, void 0, void 0, void 0, n3), stencilBuffer: g2.stencil, colorSpace: e2.outputColorSpace, samples: g2.antialias ? 4 : 0, resolveDepthBuffer: false === p2.ignoreDepthValues });
              } else {
                const n3 = { antialias: g2.antialias, alpha: true, depth: g2.depth, stencil: g2.stencil, framebufferScaleFactor: o2 };
                m2 = new XRWebGLLayer(a2, t2, n3), a2.updateRenderState({ baseLayer: m2 }), e2.setPixelRatio(1), e2.setSize(m2.framebufferWidth, m2.framebufferHeight, false), S2 = new Si(m2.framebufferWidth, m2.framebufferHeight, { format: Wt, type: Tt, colorSpace: e2.outputColorSpace, stencilBuffer: g2.stencil });
              }
              S2.isXRRenderTarget = true, this.setFoveation(c2), d2 = null, s2 = await a2.requestReferenceSpace(l2), V2.setContext(a2), V2.start(), i2.isPresenting = true, i2.dispatchEvent({ type: "sessionstart" });
            }
          }, this.getEnvironmentBlendMode = function() {
            if (null !== a2) return a2.environmentBlendMode;
          }, this.getDepthTexture = function() {
            return _2.getDepthTexture();
          };
          const F2 = new Ii(), B2 = new Ii();
          function H2(e3, t3) {
            null === t3 ? e3.matrixWorld.copy(e3.matrix) : e3.matrixWorld.multiplyMatrices(t3.matrixWorld, e3.matrix), e3.matrixWorldInverse.copy(e3.matrixWorld).invert();
          }
          this.updateCamera = function(e3) {
            if (null === a2) return;
            let t3 = e3.near, n2 = e3.far;
            null !== _2.texture && (_2.depthNear > 0 && (t3 = _2.depthNear), _2.depthFar > 0 && (n2 = _2.depthFar)), U2.near = C2.near = b2.near = t3, U2.far = C2.far = b2.far = n2, w2 === U2.near && D2 === U2.far || (a2.updateRenderState({ depthNear: U2.near, depthFar: U2.far }), w2 = U2.near, D2 = U2.far), b2.layers.mask = 2 | e3.layers.mask, C2.layers.mask = 4 | e3.layers.mask, U2.layers.mask = b2.layers.mask | C2.layers.mask;
            const i3 = e3.parent, r2 = U2.cameras;
            H2(U2, i3);
            for (let e4 = 0; e4 < r2.length; e4++) H2(r2[e4], i3);
            2 === r2.length ? (function(e4, t4, n3) {
              F2.setFromMatrixPosition(t4.matrixWorld), B2.setFromMatrixPosition(n3.matrixWorld);
              const i4 = F2.distanceTo(B2), r3 = t4.projectionMatrix.elements, a3 = n3.projectionMatrix.elements, o3 = r3[14] / (r3[10] - 1), s3 = r3[14] / (r3[10] + 1), l3 = (r3[9] + 1) / r3[5], c3 = (r3[9] - 1) / r3[5], d3 = (r3[8] - 1) / r3[0], u3 = (a3[8] + 1) / a3[0], f3 = o3 * d3, p3 = o3 * u3, m3 = i4 / (-d3 + u3), h3 = m3 * -d3;
              if (t4.matrixWorld.decompose(e4.position, e4.quaternion, e4.scale), e4.translateX(h3), e4.translateZ(m3), e4.matrixWorld.compose(e4.position, e4.quaternion, e4.scale), e4.matrixWorldInverse.copy(e4.matrixWorld).invert(), -1 === r3[10]) e4.projectionMatrix.copy(t4.projectionMatrix), e4.projectionMatrixInverse.copy(t4.projectionMatrixInverse);
              else {
                const t5 = o3 + m3, n4 = s3 + m3, r4 = f3 - h3, a4 = p3 + (i4 - h3), d4 = l3 * s3 / n4 * t5, u4 = c3 * s3 / n4 * t5;
                e4.projectionMatrix.makePerspective(r4, a4, d4, u4, t5, n4), e4.projectionMatrixInverse.copy(e4.projectionMatrix).invert();
              }
            })(U2, b2, C2) : U2.projectionMatrix.copy(b2.projectionMatrix), (function(e4, t4, n3) {
              null === n3 ? e4.matrix.copy(t4.matrixWorld) : (e4.matrix.copy(n3.matrixWorld), e4.matrix.invert(), e4.matrix.multiply(t4.matrixWorld));
              e4.matrix.decompose(e4.position, e4.quaternion, e4.scale), e4.updateMatrixWorld(true), e4.projectionMatrix.copy(t4.projectionMatrix), e4.projectionMatrixInverse.copy(t4.projectionMatrixInverse), e4.isPerspectiveCamera && (e4.fov = 2 * js * Math.atan(1 / e4.projectionMatrix.elements[5]), e4.zoom = 1);
            })(e3, U2, i3);
          }, this.getCamera = function() {
            return U2;
          }, this.getFoveation = function() {
            if (null !== p2 || null !== m2) return c2;
          }, this.setFoveation = function(e3) {
            c2 = e3, null !== p2 && (p2.fixedFoveation = e3), null !== m2 && void 0 !== m2.fixedFoveation && (m2.fixedFoveation = e3);
          }, this.hasDepthSensing = function() {
            return null !== _2.texture;
          }, this.getDepthSensingMesh = function() {
            return _2.getMesh(U2);
          };
          let G2 = null;
          const V2 = new Pn2();
          V2.setAnimationLoop((function(t3, n2) {
            if (u2 = n2.getViewerPose(d2 || s2), h2 = n2, null !== u2) {
              const t4 = u2.views;
              null !== m2 && (e2.setRenderTargetFramebuffer(S2, m2.framebuffer), e2.setRenderTarget(S2));
              let n3 = false;
              t4.length !== U2.cameras.length && (U2.cameras.length = 0, n3 = true);
              for (let i4 = 0; i4 < t4.length; i4++) {
                const r2 = t4[i4];
                let a3 = null;
                if (null !== m2) a3 = m2.getViewport(r2);
                else {
                  const t5 = f2.getViewSubImage(p2, r2);
                  a3 = t5.viewport, 0 === i4 && (e2.setRenderTargetTextures(S2, t5.colorTexture, p2.ignoreDepthValues ? void 0 : t5.depthStencilTexture), e2.setRenderTarget(S2));
                }
                let o3 = L2[i4];
                void 0 === o3 && (o3 = new $n(), o3.layers.enable(i4), o3.viewport = new wi(), L2[i4] = o3), o3.matrix.fromArray(r2.transform.matrix), o3.matrix.decompose(o3.position, o3.quaternion, o3.scale), o3.projectionMatrix.fromArray(r2.projectionMatrix), o3.projectionMatrixInverse.copy(o3.projectionMatrix).invert(), o3.viewport.set(a3.x, a3.y, a3.width, a3.height), 0 === i4 && (U2.matrix.copy(o3.matrix), U2.matrix.decompose(U2.position, U2.quaternion, U2.scale)), true === n3 && U2.cameras.push(o3);
              }
              const i3 = a2.enabledFeatures;
              if (i3 && i3.includes("depth-sensing")) {
                const n4 = f2.getDepthInformation(t4[0]);
                n4 && n4.isValid && n4.texture && _2.init(e2, n4, a2.renderState);
              }
            }
            for (let e3 = 0; e3 < M2.length; e3++) {
              const t4 = x2[e3], i3 = M2[e3];
              null !== t4 && void 0 !== i3 && i3.update(t4, n2, d2 || s2);
            }
            G2 && G2(t3, n2), n2.detectedPlanes && i2.dispatchEvent({ type: "planesdetected", data: n2 }), h2 = null;
          })), this.setAnimationLoop = function(e3) {
            G2 = e3;
          }, this.dispose = function() {
          };
        }
      };
      la2 = new yr();
      ca2 = new nr();
      fa2 = class {
        constructor(t2 = {}) {
          const { canvas: n2 = si(), context: i2 = null, depth: a2 = true, stencil: o2 = false, alpha: s2 = false, antialias: l2 = false, premultipliedAlpha: c2 = true, preserveDrawingBuffer: f2 = false, powerPreference: p2 = "default", failIfMajorPerformanceCaveat: h2 = false, reverseDepthBuffer: _2 = false } = t2;
          let v2;
          if (this.isWebGLRenderer = true, null !== i2) {
            if ("undefined" != typeof WebGLRenderingContext && i2 instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
            v2 = i2.getContextAttributes().alpha;
          } else v2 = s2;
          const E2 = new Uint32Array(4), M2 = new Int32Array(4);
          let x2 = null, R2 = null;
          const A2 = [], b2 = [];
          this.domElement = n2, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this._outputColorSpace = Ge, this.toneMapping = $, this.toneMappingExposure = 1;
          const C2 = this;
          let L2 = false, P2 = 0, w2 = 0, D2 = null, y2 = -1, N2 = null;
          const O2 = new wi(), F2 = new wi();
          let G2 = null;
          const V2 = new $r(0);
          let z2 = 0, W2 = n2.width, X2 = n2.height, Y2 = 1, j2 = null, K2 = null;
          const q2 = new wi(0, 0, W2, X2), Z2 = new wi(0, 0, W2, X2);
          let $2 = false;
          const Q2 = new ra();
          let J2 = false, ee2 = false;
          this.transmissionResolutionScale = 1;
          const te2 = new nr(), ne2 = new nr(), ie2 = new Ii(), re2 = new wi(), ae2 = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
          let oe2 = false;
          function se2() {
            return null === D2 ? Y2 : 1;
          }
          let le2, ce2, de2, ue2, fe2, pe2, he2, _e2, ve2, Ee2, Se2, Te2, Me2, xe2, Re2, Ae2, be2, Ce2, Le2, Pe2, Ue2, we2, De2, ye2, Ie2 = i2;
          function Ne2(e2, t3) {
            return n2.getContext(e2, t3);
          }
          try {
            const e2 = { alpha: true, depth: a2, stencil: o2, antialias: l2, premultipliedAlpha: c2, preserveDrawingBuffer: f2, powerPreference: p2, failIfMajorPerformanceCaveat: h2 };
            if ("setAttribute" in n2 && n2.setAttribute("data-engine", `three.js r${t}`), n2.addEventListener("webglcontextlost", Be2, false), n2.addEventListener("webglcontextrestored", He2, false), n2.addEventListener("webglcontextcreationerror", Ge2, false), null === Ie2) {
              const t3 = "webgl2";
              if (Ie2 = Ne2(t3, e2), null === Ie2) throw Ne2(t3) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
            }
          } catch (e2) {
            throw console.error("THREE.WebGLRenderer: " + e2.message), e2;
          }
          function Oe2() {
            le2 = new si2(Ie2), le2.init(), we2 = new ia2(Ie2, le2), ce2 = new Gn2(Ie2, le2, t2, we2), de2 = new ta2(Ie2, le2), ce2.reverseDepthBuffer && _2 && de2.buffers.depth.setReversed(true), ue2 = new di2(Ie2), fe2 = new zr2(), pe2 = new na(Ie2, le2, de2, fe2, ce2, we2, ue2), he2 = new zn2(C2), _e2 = new oi2(C2), ve2 = new Un2(Ie2), De2 = new Bn2(Ie2, ve2), Ee2 = new li2(Ie2, ve2, ue2, De2), Se2 = new fi2(Ie2, Ee2, ve2, ue2), Le2 = new ui2(Ie2, ce2, pe2), Ae2 = new Vn2(fe2), Te2 = new Vr2(C2, he2, _e2, le2, ce2, De2, Ae2), Me2 = new da2(C2, fe2), xe2 = new Yr2(), Re2 = new Qr2(le2), Ce2 = new Fn2(C2, he2, _e2, de2, Se2, v2, c2), be2 = new Jr2(C2, Se2, ce2), ye2 = new ua2(Ie2, ue2, ce2, de2), Pe2 = new Hn2(Ie2, le2, ue2), Ue2 = new ci2(Ie2, le2, ue2), ue2.programs = Te2.programs, C2.capabilities = ce2, C2.extensions = le2, C2.properties = fe2, C2.renderLists = xe2, C2.shadowMap = be2, C2.state = de2, C2.info = ue2;
          }
          Oe2();
          const Fe2 = new sa2(C2, Ie2);
          function Be2(e2) {
            e2.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), L2 = true;
          }
          function He2() {
            console.log("THREE.WebGLRenderer: Context Restored."), L2 = false;
            const e2 = ue2.autoReset, t3 = be2.enabled, n3 = be2.autoUpdate, i3 = be2.needsUpdate, r2 = be2.type;
            Oe2(), ue2.autoReset = e2, be2.enabled = t3, be2.autoUpdate = n3, be2.needsUpdate = i3, be2.type = r2;
          }
          function Ge2(e2) {
            console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", e2.statusMessage);
          }
          function Ve2(e2) {
            const t3 = e2.target;
            t3.removeEventListener("dispose", Ve2), (function(e3) {
              (function(e4) {
                const t4 = fe2.get(e4).programs;
                void 0 !== t4 && (t4.forEach((function(e5) {
                  Te2.releaseProgram(e5);
                })), e4.isShaderMaterial && Te2.releaseShaderCache(e4));
              })(e3), fe2.remove(e3);
            })(t3);
          }
          function ze2(e2, t3, n3) {
            true === e2.transparent && e2.side === p && false === e2.forceSinglePass ? (e2.side = d, e2.needsUpdate = true, Qe2(e2, t3, n3), e2.side = u, e2.needsUpdate = true, Qe2(e2, t3, n3), e2.side = p) : Qe2(e2, t3, n3);
          }
          this.xr = Fe2, this.getContext = function() {
            return Ie2;
          }, this.getContextAttributes = function() {
            return Ie2.getContextAttributes();
          }, this.forceContextLoss = function() {
            const e2 = le2.get("WEBGL_lose_context");
            e2 && e2.loseContext();
          }, this.forceContextRestore = function() {
            const e2 = le2.get("WEBGL_lose_context");
            e2 && e2.restoreContext();
          }, this.getPixelRatio = function() {
            return Y2;
          }, this.setPixelRatio = function(e2) {
            void 0 !== e2 && (Y2 = e2, this.setSize(W2, X2, false));
          }, this.getSize = function(e2) {
            return e2.set(W2, X2);
          }, this.setSize = function(e2, t3, i3 = true) {
            Fe2.isPresenting ? console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.") : (W2 = e2, X2 = t3, n2.width = Math.floor(e2 * Y2), n2.height = Math.floor(t3 * Y2), true === i3 && (n2.style.width = e2 + "px", n2.style.height = t3 + "px"), this.setViewport(0, 0, e2, t3));
          }, this.getDrawingBufferSize = function(e2) {
            return e2.set(W2 * Y2, X2 * Y2).floor();
          }, this.setDrawingBufferSize = function(e2, t3, i3) {
            W2 = e2, X2 = t3, Y2 = i3, n2.width = Math.floor(e2 * i3), n2.height = Math.floor(t3 * i3), this.setViewport(0, 0, e2, t3);
          }, this.getCurrentViewport = function(e2) {
            return e2.copy(O2);
          }, this.getViewport = function(e2) {
            return e2.copy(q2);
          }, this.setViewport = function(e2, t3, n3, i3) {
            e2.isVector4 ? q2.set(e2.x, e2.y, e2.z, e2.w) : q2.set(e2, t3, n3, i3), de2.viewport(O2.copy(q2).multiplyScalar(Y2).round());
          }, this.getScissor = function(e2) {
            return e2.copy(Z2);
          }, this.setScissor = function(e2, t3, n3, i3) {
            e2.isVector4 ? Z2.set(e2.x, e2.y, e2.z, e2.w) : Z2.set(e2, t3, n3, i3), de2.scissor(F2.copy(Z2).multiplyScalar(Y2).round());
          }, this.getScissorTest = function() {
            return $2;
          }, this.setScissorTest = function(e2) {
            de2.setScissorTest($2 = e2);
          }, this.setOpaqueSort = function(e2) {
            j2 = e2;
          }, this.setTransparentSort = function(e2) {
            K2 = e2;
          }, this.getClearColor = function(e2) {
            return e2.copy(Ce2.getClearColor());
          }, this.setClearColor = function() {
            Ce2.setClearColor.apply(Ce2, arguments);
          }, this.getClearAlpha = function() {
            return Ce2.getClearAlpha();
          }, this.setClearAlpha = function() {
            Ce2.setClearAlpha.apply(Ce2, arguments);
          }, this.clear = function(e2 = true, t3 = true, n3 = true) {
            let i3 = 0;
            if (e2) {
              let e3 = false;
              if (null !== D2) {
                const t4 = D2.texture.format;
                e3 = t4 === Gt || t4 === Yt || t4 === Jt;
              }
              if (e3) {
                const e4 = D2.texture.type, t4 = e4 === Tt || e4 === kt || e4 === It || e4 === Ft || e4 === Pt || e4 === Ot, n4 = Ce2.getClearColor(), i4 = Ce2.getClearAlpha(), r2 = n4.r, a3 = n4.g, o3 = n4.b;
                t4 ? (E2[0] = r2, E2[1] = a3, E2[2] = o3, E2[3] = i4, Ie2.clearBufferuiv(Ie2.COLOR, 0, E2)) : (M2[0] = r2, M2[1] = a3, M2[2] = o3, M2[3] = i4, Ie2.clearBufferiv(Ie2.COLOR, 0, M2));
              } else i3 |= Ie2.COLOR_BUFFER_BIT;
            }
            t3 && (i3 |= Ie2.DEPTH_BUFFER_BIT), n3 && (i3 |= Ie2.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), Ie2.clear(i3);
          }, this.clearColor = function() {
            this.clear(true, false, false);
          }, this.clearDepth = function() {
            this.clear(false, true, false);
          }, this.clearStencil = function() {
            this.clear(false, false, true);
          }, this.dispose = function() {
            n2.removeEventListener("webglcontextlost", Be2, false), n2.removeEventListener("webglcontextrestored", He2, false), n2.removeEventListener("webglcontextcreationerror", Ge2, false), Ce2.dispose(), xe2.dispose(), Re2.dispose(), fe2.dispose(), he2.dispose(), _e2.dispose(), Se2.dispose(), De2.dispose(), ye2.dispose(), Te2.dispose(), Fe2.dispose(), Fe2.removeEventListener("sessionstart", We2), Fe2.removeEventListener("sessionend", Xe2), Ye2.stop();
          }, this.renderBufferDirect = function(e2, t3, n3, i3, r2, a3) {
            null === t3 && (t3 = ae2);
            const o3 = r2.isMesh && r2.matrixWorld.determinant() < 0, s3 = (function(e3, t4, n4, i4, r3) {
              true !== t4.isScene && (t4 = ae2);
              pe2.resetTextureUnits();
              const a4 = t4.fog, o4 = i4.isMeshStandardMaterial ? t4.environment : null, s4 = null === D2 ? C2.outputColorSpace : true === D2.isXRRenderTarget ? D2.texture.colorSpace : $e, l4 = (i4.isMeshStandardMaterial ? _e2 : he2).get(i4.envMap || o4), c4 = true === i4.vertexColors && !!n4.attributes.color && 4 === n4.attributes.color.itemSize, d3 = !!n4.attributes.tangent && (!!i4.normalMap || i4.anisotropy > 0), u3 = !!n4.morphAttributes.position, f4 = !!n4.morphAttributes.normal, p4 = !!n4.morphAttributes.color;
              let m3 = $;
              i4.toneMapped && (null !== D2 && true !== D2.isXRRenderTarget || (m3 = C2.toneMapping));
              const h4 = n4.morphAttributes.position || n4.morphAttributes.normal || n4.morphAttributes.color, _4 = void 0 !== h4 ? h4.length : 0, g2 = fe2.get(i4), v3 = R2.state.lights;
              if (true === J2 && (true === ee2 || e3 !== N2)) {
                const t5 = e3 === N2 && i4.id === y2;
                Ae2.setState(i4, e3, t5);
              }
              let E3 = false;
              i4.version === g2.__version ? g2.needsLights && g2.lightsStateVersion !== v3.state.version || g2.outputColorSpace !== s4 || r3.isBatchedMesh && false === g2.batching ? E3 = true : r3.isBatchedMesh || true !== g2.batching ? r3.isBatchedMesh && true === g2.batchingColor && null === r3.colorTexture || r3.isBatchedMesh && false === g2.batchingColor && null !== r3.colorTexture || r3.isInstancedMesh && false === g2.instancing ? E3 = true : r3.isInstancedMesh || true !== g2.instancing ? r3.isSkinnedMesh && false === g2.skinning ? E3 = true : r3.isSkinnedMesh || true !== g2.skinning ? r3.isInstancedMesh && true === g2.instancingColor && null === r3.instanceColor || r3.isInstancedMesh && false === g2.instancingColor && null !== r3.instanceColor || r3.isInstancedMesh && true === g2.instancingMorph && null === r3.morphTexture || r3.isInstancedMesh && false === g2.instancingMorph && null !== r3.morphTexture || g2.envMap !== l4 || true === i4.fog && g2.fog !== a4 ? E3 = true : void 0 === g2.numClippingPlanes || g2.numClippingPlanes === Ae2.numPlanes && g2.numIntersection === Ae2.numIntersection ? (g2.vertexAlphas !== c4 || g2.vertexTangents !== d3 || g2.morphTargets !== u3 || g2.morphNormals !== f4 || g2.morphColors !== p4 || g2.toneMapping !== m3 || g2.morphTargetsCount !== _4) && (E3 = true) : E3 = true : E3 = true : E3 = true : E3 = true : (E3 = true, g2.__version = i4.version);
              let S2 = g2.currentProgram;
              true === E3 && (S2 = Qe2(i4, t4, r3));
              let T2 = false, M3 = false, x3 = false;
              const A3 = S2.getUniforms(), b3 = g2.uniforms;
              de2.useProgram(S2.program) && (T2 = true, M3 = true, x3 = true);
              i4.id !== y2 && (y2 = i4.id, M3 = true);
              if (T2 || N2 !== e3) {
                de2.buffers.depth.getReversed() ? (te2.copy(e3.projectionMatrix), oi(te2), ai(te2), A3.setValue(Ie2, "projectionMatrix", te2)) : A3.setValue(Ie2, "projectionMatrix", e3.projectionMatrix), A3.setValue(Ie2, "viewMatrix", e3.matrixWorldInverse);
                const t5 = A3.map.cameraPosition;
                void 0 !== t5 && t5.setValue(Ie2, ie2.setFromMatrixPosition(e3.matrixWorld)), ce2.logarithmicDepthBuffer && A3.setValue(Ie2, "logDepthBufFC", 2 / (Math.log(e3.far + 1) / Math.LN2)), (i4.isMeshPhongMaterial || i4.isMeshToonMaterial || i4.isMeshLambertMaterial || i4.isMeshBasicMaterial || i4.isMeshStandardMaterial || i4.isShaderMaterial) && A3.setValue(Ie2, "isOrthographic", true === e3.isOrthographicCamera), N2 !== e3 && (N2 = e3, M3 = true, x3 = true);
              }
              if (r3.isSkinnedMesh) {
                A3.setOptional(Ie2, r3, "bindMatrix"), A3.setOptional(Ie2, r3, "bindMatrixInverse");
                const e4 = r3.skeleton;
                e4 && (null === e4.boneTexture && e4.computeBoneTexture(), A3.setValue(Ie2, "boneTexture", e4.boneTexture, pe2));
              }
              r3.isBatchedMesh && (A3.setOptional(Ie2, r3, "batchingTexture"), A3.setValue(Ie2, "batchingTexture", r3._matricesTexture, pe2), A3.setOptional(Ie2, r3, "batchingIdTexture"), A3.setValue(Ie2, "batchingIdTexture", r3._indirectTexture, pe2), A3.setOptional(Ie2, r3, "batchingColorTexture"), null !== r3._colorsTexture && A3.setValue(Ie2, "batchingColorTexture", r3._colorsTexture, pe2));
              const L3 = n4.morphAttributes;
              void 0 === L3.position && void 0 === L3.normal && void 0 === L3.color || Le2.update(r3, n4, S2);
              (M3 || g2.receiveShadow !== r3.receiveShadow) && (g2.receiveShadow = r3.receiveShadow, A3.setValue(Ie2, "receiveShadow", r3.receiveShadow));
              i4.isMeshGouraudMaterial && null !== i4.envMap && (b3.envMap.value = l4, b3.flipEnvMap.value = l4.isCubeTexture && false === l4.isRenderTargetTexture ? -1 : 1);
              i4.isMeshStandardMaterial && null === i4.envMap && null !== t4.environment && (b3.envMapIntensity.value = t4.environmentIntensity);
              M3 && (A3.setValue(Ie2, "toneMappingExposure", C2.toneMappingExposure), g2.needsLights && (w3 = x3, (P3 = b3).ambientLightColor.needsUpdate = w3, P3.lightProbe.needsUpdate = w3, P3.directionalLights.needsUpdate = w3, P3.directionalLightShadows.needsUpdate = w3, P3.pointLights.needsUpdate = w3, P3.pointLightShadows.needsUpdate = w3, P3.spotLights.needsUpdate = w3, P3.spotLightShadows.needsUpdate = w3, P3.rectAreaLights.needsUpdate = w3, P3.hemisphereLights.needsUpdate = w3), a4 && true === i4.fog && Me2.refreshFogUniforms(b3, a4), Me2.refreshMaterialUniforms(b3, i4, Y2, X2, R2.state.transmissionRenderTarget[e3.id]), gr2.upload(Ie2, Je2(g2), b3, pe2));
              var P3, w3;
              i4.isShaderMaterial && true === i4.uniformsNeedUpdate && (gr2.upload(Ie2, Je2(g2), b3, pe2), i4.uniformsNeedUpdate = false);
              i4.isSpriteMaterial && A3.setValue(Ie2, "center", r3.center);
              if (A3.setValue(Ie2, "modelViewMatrix", r3.modelViewMatrix), A3.setValue(Ie2, "normalMatrix", r3.normalMatrix), A3.setValue(Ie2, "modelMatrix", r3.matrixWorld), i4.isShaderMaterial || i4.isRawShaderMaterial) {
                const e4 = i4.uniformsGroups;
                for (let t5 = 0, n5 = e4.length; t5 < n5; t5++) {
                  const n6 = e4[t5];
                  ye2.update(n6, S2), ye2.bind(n6, S2);
                }
              }
              return S2;
            })(e2, t3, n3, i3, r2);
            de2.setMaterial(i3, o3);
            let l3 = n3.index, c3 = 1;
            if (true === i3.wireframe) {
              if (l3 = Ee2.getWireframeAttribute(n3), void 0 === l3) return;
              c3 = 2;
            }
            const d2 = n3.drawRange, u2 = n3.attributes.position;
            let f3 = d2.start * c3, p3 = (d2.start + d2.count) * c3;
            null !== a3 && (f3 = Math.max(f3, a3.start * c3), p3 = Math.min(p3, (a3.start + a3.count) * c3)), null !== l3 ? (f3 = Math.max(f3, 0), p3 = Math.min(p3, l3.count)) : null != u2 && (f3 = Math.max(f3, 0), p3 = Math.min(p3, u2.count));
            const m2 = p3 - f3;
            if (m2 < 0 || m2 === 1 / 0) return;
            let h3;
            De2.setup(r2, i3, s3, n3, l3);
            let _3 = Pe2;
            if (null !== l3 && (h3 = ve2.get(l3), _3 = Ue2, _3.setIndex(h3)), r2.isMesh) true === i3.wireframe ? (de2.setLineWidth(i3.wireframeLinewidth * se2()), _3.setMode(Ie2.LINES)) : _3.setMode(Ie2.TRIANGLES);
            else if (r2.isLine) {
              let e3 = i3.linewidth;
              void 0 === e3 && (e3 = 1), de2.setLineWidth(e3 * se2()), r2.isLineSegments ? _3.setMode(Ie2.LINES) : r2.isLineLoop ? _3.setMode(Ie2.LINE_LOOP) : _3.setMode(Ie2.LINE_STRIP);
            } else r2.isPoints ? _3.setMode(Ie2.POINTS) : r2.isSprite && _3.setMode(Ie2.TRIANGLES);
            if (r2.isBatchedMesh) if (null !== r2._multiDrawInstances) _3.renderMultiDrawInstances(r2._multiDrawStarts, r2._multiDrawCounts, r2._multiDrawCount, r2._multiDrawInstances);
            else if (le2.get("WEBGL_multi_draw")) _3.renderMultiDraw(r2._multiDrawStarts, r2._multiDrawCounts, r2._multiDrawCount);
            else {
              const e3 = r2._multiDrawStarts, t4 = r2._multiDrawCounts, n4 = r2._multiDrawCount, a4 = l3 ? ve2.get(l3).bytesPerElement : 1, o4 = fe2.get(i3).currentProgram.getUniforms();
              for (let i4 = 0; i4 < n4; i4++) o4.setValue(Ie2, "_gl_DrawID", i4), _3.render(e3[i4] / a4, t4[i4]);
            }
            else if (r2.isInstancedMesh) _3.renderInstances(f3, m2, r2.count);
            else if (n3.isInstancedBufferGeometry) {
              const e3 = void 0 !== n3._maxInstanceCount ? n3._maxInstanceCount : 1 / 0, t4 = Math.min(n3.instanceCount, e3);
              _3.renderInstances(f3, m2, t4);
            } else _3.render(f3, m2);
          }, this.compile = function(e2, t3, n3 = null) {
            null === n3 && (n3 = e2), R2 = Re2.get(n3), R2.init(t3), b2.push(R2), n3.traverseVisible((function(e3) {
              e3.isLight && e3.layers.test(t3.layers) && (R2.pushLight(e3), e3.castShadow && R2.pushShadow(e3));
            })), e2 !== n3 && e2.traverseVisible((function(e3) {
              e3.isLight && e3.layers.test(t3.layers) && (R2.pushLight(e3), e3.castShadow && R2.pushShadow(e3));
            })), R2.setupLights();
            const i3 = /* @__PURE__ */ new Set();
            return e2.traverse((function(e3) {
              if (!(e3.isMesh || e3.isPoints || e3.isLine || e3.isSprite)) return;
              const t4 = e3.material;
              if (t4) if (Array.isArray(t4)) for (let r2 = 0; r2 < t4.length; r2++) {
                const a3 = t4[r2];
                ze2(a3, n3, e3), i3.add(a3);
              }
              else ze2(t4, n3, e3), i3.add(t4);
            })), b2.pop(), R2 = null, i3;
          }, this.compileAsync = function(e2, t3, n3 = null) {
            const i3 = this.compile(e2, t3, n3);
            return new Promise(((t4) => {
              function n4() {
                i3.forEach((function(e3) {
                  fe2.get(e3).currentProgram.isReady() && i3.delete(e3);
                })), 0 !== i3.size ? setTimeout(n4, 10) : t4(e2);
              }
              null !== le2.get("KHR_parallel_shader_compile") ? n4() : setTimeout(n4, 10);
            }));
          };
          let ke2 = null;
          function We2() {
            Ye2.stop();
          }
          function Xe2() {
            Ye2.start();
          }
          const Ye2 = new Pn2();
          function je2(e2, t3, n3, i3) {
            if (false === e2.visible) return;
            if (e2.layers.test(t3.layers)) {
              if (e2.isGroup) n3 = e2.renderOrder;
              else if (e2.isLOD) true === e2.autoUpdate && e2.update(t3);
              else if (e2.isLight) R2.pushLight(e2), e2.castShadow && R2.pushShadow(e2);
              else if (e2.isSprite) {
                if (!e2.frustumCulled || Q2.intersectsSprite(e2)) {
                  i3 && re2.setFromMatrixPosition(e2.matrixWorld).applyMatrix4(ne2);
                  const t4 = Se2.update(e2), r3 = e2.material;
                  r3.visible && x2.push(e2, t4, r3, n3, re2.z, null);
                }
              } else if ((e2.isMesh || e2.isLine || e2.isPoints) && (!e2.frustumCulled || Q2.intersectsObject(e2))) {
                const t4 = Se2.update(e2), r3 = e2.material;
                if (i3 && (void 0 !== e2.boundingSphere ? (null === e2.boundingSphere && e2.computeBoundingSphere(), re2.copy(e2.boundingSphere.center)) : (null === t4.boundingSphere && t4.computeBoundingSphere(), re2.copy(t4.boundingSphere.center)), re2.applyMatrix4(e2.matrixWorld).applyMatrix4(ne2)), Array.isArray(r3)) {
                  const i4 = t4.groups;
                  for (let a3 = 0, o3 = i4.length; a3 < o3; a3++) {
                    const o4 = i4[a3], s3 = r3[o4.materialIndex];
                    s3 && s3.visible && x2.push(e2, t4, s3, n3, re2.z, o4);
                  }
                } else r3.visible && x2.push(e2, t4, r3, n3, re2.z, null);
              }
            }
            const r2 = e2.children;
            for (let e3 = 0, a3 = r2.length; e3 < a3; e3++) je2(r2[e3], t3, n3, i3);
          }
          function Ke2(e2, t3, n3, i3) {
            const r2 = e2.opaque, a3 = e2.transmissive, o3 = e2.transparent;
            R2.setupLightsView(n3), true === J2 && Ae2.setGlobalState(C2.clippingPlanes, n3), i3 && de2.viewport(O2.copy(i3)), r2.length > 0 && Ze2(r2, t3, n3), a3.length > 0 && Ze2(a3, t3, n3), o3.length > 0 && Ze2(o3, t3, n3), de2.buffers.depth.setTest(true), de2.buffers.depth.setMask(true), de2.buffers.color.setMask(true), de2.setPolygonOffset(false);
          }
          function qe2(e2, t3, n3, i3) {
            if (null !== (true === n3.isScene ? n3.overrideMaterial : null)) return;
            void 0 === R2.state.transmissionRenderTarget[i3.id] && (R2.state.transmissionRenderTarget[i3.id] = new Si(1, 1, { generateMipmaps: true, type: le2.has("EXT_color_buffer_half_float") || le2.has("EXT_color_buffer_float") ? Et : Tt, minFilter: _t, samples: 4, stencilBuffer: o2, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: ui.workingColorSpace }));
            const r2 = R2.state.transmissionRenderTarget[i3.id], a3 = i3.viewport || O2;
            r2.setSize(a3.z * C2.transmissionResolutionScale, a3.w * C2.transmissionResolutionScale);
            const s3 = C2.getRenderTarget();
            C2.setRenderTarget(r2), C2.getClearColor(V2), z2 = C2.getClearAlpha(), z2 < 1 && C2.setClearColor(16777215, 0.5), C2.clear(), oe2 && Ce2.render(n3);
            const l3 = C2.toneMapping;
            C2.toneMapping = $;
            const c3 = i3.viewport;
            if (void 0 !== i3.viewport && (i3.viewport = void 0), R2.setupLightsView(i3), true === J2 && Ae2.setGlobalState(C2.clippingPlanes, i3), Ze2(e2, n3, i3), pe2.updateMultisampleRenderTarget(r2), pe2.updateRenderTargetMipmap(r2), false === le2.has("WEBGL_multisampled_render_to_texture")) {
              let e3 = false;
              for (let r3 = 0, a4 = t3.length; r3 < a4; r3++) {
                const a5 = t3[r3], o3 = a5.object, s4 = a5.geometry, l4 = a5.material, c4 = a5.group;
                if (l4.side === p && o3.layers.test(i3.layers)) {
                  const t4 = l4.side;
                  l4.side = d, l4.needsUpdate = true, $e2(o3, n3, i3, s4, l4, c4), l4.side = t4, l4.needsUpdate = true, e3 = true;
                }
              }
              true === e3 && (pe2.updateMultisampleRenderTarget(r2), pe2.updateRenderTargetMipmap(r2));
            }
            C2.setRenderTarget(s3), C2.setClearColor(V2, z2), void 0 !== c3 && (i3.viewport = c3), C2.toneMapping = l3;
          }
          function Ze2(e2, t3, n3) {
            const i3 = true === t3.isScene ? t3.overrideMaterial : null;
            for (let r2 = 0, a3 = e2.length; r2 < a3; r2++) {
              const a4 = e2[r2], o3 = a4.object, s3 = a4.geometry, l3 = null === i3 ? a4.material : i3, c3 = a4.group;
              o3.layers.test(n3.layers) && $e2(o3, t3, n3, s3, l3, c3);
            }
          }
          function $e2(e2, t3, n3, i3, r2, a3) {
            e2.onBeforeRender(C2, t3, n3, i3, r2, a3), e2.modelViewMatrix.multiplyMatrices(n3.matrixWorldInverse, e2.matrixWorld), e2.normalMatrix.getNormalMatrix(e2.modelViewMatrix), r2.onBeforeRender(C2, t3, n3, i3, e2, a3), true === r2.transparent && r2.side === p && false === r2.forceSinglePass ? (r2.side = d, r2.needsUpdate = true, C2.renderBufferDirect(n3, t3, i3, r2, e2, a3), r2.side = u, r2.needsUpdate = true, C2.renderBufferDirect(n3, t3, i3, r2, e2, a3), r2.side = p) : C2.renderBufferDirect(n3, t3, i3, r2, e2, a3), e2.onAfterRender(C2, t3, n3, i3, r2, a3);
          }
          function Qe2(e2, t3, n3) {
            true !== t3.isScene && (t3 = ae2);
            const i3 = fe2.get(e2), r2 = R2.state.lights, a3 = R2.state.shadowsArray, o3 = r2.state.version, s3 = Te2.getParameters(e2, r2.state, a3, t3, n3), l3 = Te2.getProgramCacheKey(s3);
            let c3 = i3.programs;
            i3.environment = e2.isMeshStandardMaterial ? t3.environment : null, i3.fog = t3.fog, i3.envMap = (e2.isMeshStandardMaterial ? _e2 : he2).get(e2.envMap || i3.environment), i3.envMapRotation = null !== i3.environment && null === e2.envMap ? t3.environmentRotation : e2.envMapRotation, void 0 === c3 && (e2.addEventListener("dispose", Ve2), c3 = /* @__PURE__ */ new Map(), i3.programs = c3);
            let d2 = c3.get(l3);
            if (void 0 !== d2) {
              if (i3.currentProgram === d2 && i3.lightsStateVersion === o3) return et2(e2, s3), d2;
            } else s3.uniforms = Te2.getUniforms(e2), e2.onBeforeCompile(s3, C2), d2 = Te2.acquireProgram(s3, l3), c3.set(l3, d2), i3.uniforms = s3.uniforms;
            const u2 = i3.uniforms;
            return (e2.isShaderMaterial || e2.isRawShaderMaterial) && true !== e2.clipping || (u2.clippingPlanes = Ae2.uniform), et2(e2, s3), i3.needsLights = (function(e3) {
              return e3.isMeshLambertMaterial || e3.isMeshToonMaterial || e3.isMeshPhongMaterial || e3.isMeshStandardMaterial || e3.isShadowMaterial || e3.isShaderMaterial && true === e3.lights;
            })(e2), i3.lightsStateVersion = o3, i3.needsLights && (u2.ambientLightColor.value = r2.state.ambient, u2.lightProbe.value = r2.state.probe, u2.directionalLights.value = r2.state.directional, u2.directionalLightShadows.value = r2.state.directionalShadow, u2.spotLights.value = r2.state.spot, u2.spotLightShadows.value = r2.state.spotShadow, u2.rectAreaLights.value = r2.state.rectArea, u2.ltc_1.value = r2.state.rectAreaLTC1, u2.ltc_2.value = r2.state.rectAreaLTC2, u2.pointLights.value = r2.state.point, u2.pointLightShadows.value = r2.state.pointShadow, u2.hemisphereLights.value = r2.state.hemi, u2.directionalShadowMap.value = r2.state.directionalShadowMap, u2.directionalShadowMatrix.value = r2.state.directionalShadowMatrix, u2.spotShadowMap.value = r2.state.spotShadowMap, u2.spotLightMatrix.value = r2.state.spotLightMatrix, u2.spotLightMap.value = r2.state.spotLightMap, u2.pointShadowMap.value = r2.state.pointShadowMap, u2.pointShadowMatrix.value = r2.state.pointShadowMatrix), i3.currentProgram = d2, i3.uniformsList = null, d2;
          }
          function Je2(e2) {
            if (null === e2.uniformsList) {
              const t3 = e2.currentProgram.getUniforms();
              e2.uniformsList = gr2.seqWithValue(t3.seq, e2.uniforms);
            }
            return e2.uniformsList;
          }
          function et2(e2, t3) {
            const n3 = fe2.get(e2);
            n3.outputColorSpace = t3.outputColorSpace, n3.batching = t3.batching, n3.batchingColor = t3.batchingColor, n3.instancing = t3.instancing, n3.instancingColor = t3.instancingColor, n3.instancingMorph = t3.instancingMorph, n3.skinning = t3.skinning, n3.morphTargets = t3.morphTargets, n3.morphNormals = t3.morphNormals, n3.morphColors = t3.morphColors, n3.morphTargetsCount = t3.morphTargetsCount, n3.numClippingPlanes = t3.numClippingPlanes, n3.numIntersection = t3.numClipIntersection, n3.vertexAlphas = t3.vertexAlphas, n3.vertexTangents = t3.vertexTangents, n3.toneMapping = t3.toneMapping;
          }
          Ye2.setAnimationLoop((function(e2) {
            ke2 && ke2(e2);
          })), "undefined" != typeof self && Ye2.setContext(self), this.setAnimationLoop = function(e2) {
            ke2 = e2, Fe2.setAnimationLoop(e2), null === e2 ? Ye2.stop() : Ye2.start();
          }, Fe2.addEventListener("sessionstart", We2), Fe2.addEventListener("sessionend", Xe2), this.render = function(e2, t3) {
            if (void 0 !== t3 && true !== t3.isCamera) return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
            if (true === L2) return;
            if (true === e2.matrixWorldAutoUpdate && e2.updateMatrixWorld(), null === t3.parent && true === t3.matrixWorldAutoUpdate && t3.updateMatrixWorld(), true === Fe2.enabled && true === Fe2.isPresenting && (true === Fe2.cameraAutoUpdate && Fe2.updateCamera(t3), t3 = Fe2.getCamera()), true === e2.isScene && e2.onBeforeRender(C2, e2, t3, D2), R2 = Re2.get(e2, b2.length), R2.init(t3), b2.push(R2), ne2.multiplyMatrices(t3.projectionMatrix, t3.matrixWorldInverse), Q2.setFromProjectionMatrix(ne2), ee2 = this.localClippingEnabled, J2 = Ae2.init(this.clippingPlanes, ee2), x2 = xe2.get(e2, A2.length), x2.init(), A2.push(x2), true === Fe2.enabled && true === Fe2.isPresenting) {
              const e3 = C2.xr.getDepthSensingMesh();
              null !== e3 && je2(e3, t3, -1 / 0, C2.sortObjects);
            }
            je2(e2, t3, 0, C2.sortObjects), x2.finish(), true === C2.sortObjects && x2.sort(j2, K2), oe2 = false === Fe2.enabled || false === Fe2.isPresenting || false === Fe2.hasDepthSensing(), oe2 && Ce2.addToRenderList(x2, e2), this.info.render.frame++, true === J2 && Ae2.beginShadows();
            const n3 = R2.state.shadowsArray;
            be2.render(n3, e2, t3), true === J2 && Ae2.endShadows(), true === this.info.autoReset && this.info.reset();
            const i3 = x2.opaque, r2 = x2.transmissive;
            if (R2.setupLights(), t3.isArrayCamera) {
              const n4 = t3.cameras;
              if (r2.length > 0) for (let t4 = 0, a3 = n4.length; t4 < a3; t4++) {
                qe2(i3, r2, e2, n4[t4]);
              }
              oe2 && Ce2.render(e2);
              for (let t4 = 0, i4 = n4.length; t4 < i4; t4++) {
                const i5 = n4[t4];
                Ke2(x2, e2, i5, i5.viewport);
              }
            } else r2.length > 0 && qe2(i3, r2, e2, t3), oe2 && Ce2.render(e2), Ke2(x2, e2, t3);
            null !== D2 && 0 === w2 && (pe2.updateMultisampleRenderTarget(D2), pe2.updateRenderTargetMipmap(D2)), true === e2.isScene && e2.onAfterRender(C2, e2, t3), De2.resetDefaultState(), y2 = -1, N2 = null, b2.pop(), b2.length > 0 ? (R2 = b2[b2.length - 1], true === J2 && Ae2.setGlobalState(C2.clippingPlanes, R2.state.camera)) : R2 = null, A2.pop(), x2 = A2.length > 0 ? A2[A2.length - 1] : null;
          }, this.getActiveCubeFace = function() {
            return P2;
          }, this.getActiveMipmapLevel = function() {
            return w2;
          }, this.getRenderTarget = function() {
            return D2;
          }, this.setRenderTargetTextures = function(e2, t3, n3) {
            fe2.get(e2.texture).__webglTexture = t3, fe2.get(e2.depthTexture).__webglTexture = n3;
            const i3 = fe2.get(e2);
            i3.__hasExternalTextures = true, i3.__autoAllocateDepthBuffer = void 0 === n3, i3.__autoAllocateDepthBuffer || true === le2.has("WEBGL_multisampled_render_to_texture") && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), i3.__useRenderToTexture = false);
          }, this.setRenderTargetFramebuffer = function(e2, t3) {
            const n3 = fe2.get(e2);
            n3.__webglFramebuffer = t3, n3.__useDefaultFramebuffer = void 0 === t3;
          };
          const tt2 = Ie2.createFramebuffer();
          this.setRenderTarget = function(e2, t3 = 0, n3 = 0) {
            D2 = e2, P2 = t3, w2 = n3;
            let i3 = true, r2 = null, a3 = false, o3 = false;
            if (e2) {
              const s3 = fe2.get(e2);
              if (void 0 !== s3.__useDefaultFramebuffer) de2.bindFramebuffer(Ie2.FRAMEBUFFER, null), i3 = false;
              else if (void 0 === s3.__webglFramebuffer) pe2.setupRenderTarget(e2);
              else if (s3.__hasExternalTextures) pe2.rebindTextures(e2, fe2.get(e2.texture).__webglTexture, fe2.get(e2.depthTexture).__webglTexture);
              else if (e2.depthBuffer) {
                const t4 = e2.depthTexture;
                if (s3.__boundDepthTexture !== t4) {
                  if (null !== t4 && fe2.has(t4) && (e2.width !== t4.image.width || e2.height !== t4.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
                  pe2.setupDepthRenderbuffer(e2);
                }
              }
              const l3 = e2.texture;
              (l3.isData3DTexture || l3.isDataArrayTexture || l3.isCompressedArrayTexture) && (o3 = true);
              const c3 = fe2.get(e2).__webglFramebuffer;
              e2.isWebGLCubeRenderTarget ? (r2 = Array.isArray(c3[t3]) ? c3[t3][n3] : c3[t3], a3 = true) : r2 = e2.samples > 0 && false === pe2.useMultisampledRTT(e2) ? fe2.get(e2).__webglMultisampledFramebuffer : Array.isArray(c3) ? c3[n3] : c3, O2.copy(e2.viewport), F2.copy(e2.scissor), G2 = e2.scissorTest;
            } else O2.copy(q2).multiplyScalar(Y2).floor(), F2.copy(Z2).multiplyScalar(Y2).floor(), G2 = $2;
            0 !== n3 && (r2 = tt2);
            if (de2.bindFramebuffer(Ie2.FRAMEBUFFER, r2) && i3 && de2.drawBuffers(e2, r2), de2.viewport(O2), de2.scissor(F2), de2.setScissorTest(G2), a3) {
              const i4 = fe2.get(e2.texture);
              Ie2.framebufferTexture2D(Ie2.FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, Ie2.TEXTURE_CUBE_MAP_POSITIVE_X + t3, i4.__webglTexture, n3);
            } else if (o3) {
              const i4 = fe2.get(e2.texture), r3 = t3;
              Ie2.framebufferTextureLayer(Ie2.FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, i4.__webglTexture, n3, r3);
            } else if (null !== e2 && 0 !== n3) {
              const t4 = fe2.get(e2.texture);
              Ie2.framebufferTexture2D(Ie2.FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, Ie2.TEXTURE_2D, t4.__webglTexture, n3);
            }
            y2 = -1;
          }, this.readRenderTargetPixels = function(e2, t3, n3, i3, r2, a3, o3) {
            if (!e2 || !e2.isWebGLRenderTarget) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
            let s3 = fe2.get(e2).__webglFramebuffer;
            if (e2.isWebGLCubeRenderTarget && void 0 !== o3 && (s3 = s3[o3]), s3) {
              de2.bindFramebuffer(Ie2.FRAMEBUFFER, s3);
              try {
                const o4 = e2.texture, s4 = o4.format, l3 = o4.type;
                if (!ce2.textureFormatReadable(s4)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
                if (!ce2.textureTypeReadable(l3)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
                t3 >= 0 && t3 <= e2.width - i3 && n3 >= 0 && n3 <= e2.height - r2 && Ie2.readPixels(t3, n3, i3, r2, we2.convert(s4), we2.convert(l3), a3);
              } finally {
                const e3 = null !== D2 ? fe2.get(D2).__webglFramebuffer : null;
                de2.bindFramebuffer(Ie2.FRAMEBUFFER, e3);
              }
            }
          }, this.readRenderTargetPixelsAsync = async function(e2, t3, n3, i3, r2, a3, o3) {
            if (!e2 || !e2.isWebGLRenderTarget) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
            let s3 = fe2.get(e2).__webglFramebuffer;
            if (e2.isWebGLCubeRenderTarget && void 0 !== o3 && (s3 = s3[o3]), s3) {
              const o4 = e2.texture, l3 = o4.format, c3 = o4.type;
              if (!ce2.textureFormatReadable(l3)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
              if (!ce2.textureTypeReadable(c3)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
              if (t3 >= 0 && t3 <= e2.width - i3 && n3 >= 0 && n3 <= e2.height - r2) {
                de2.bindFramebuffer(Ie2.FRAMEBUFFER, s3);
                const e3 = Ie2.createBuffer();
                Ie2.bindBuffer(Ie2.PIXEL_PACK_BUFFER, e3), Ie2.bufferData(Ie2.PIXEL_PACK_BUFFER, a3.byteLength, Ie2.STREAM_READ), Ie2.readPixels(t3, n3, i3, r2, we2.convert(l3), we2.convert(c3), 0);
                const o5 = null !== D2 ? fe2.get(D2).__webglFramebuffer : null;
                de2.bindFramebuffer(Ie2.FRAMEBUFFER, o5);
                const d2 = Ie2.fenceSync(Ie2.SYNC_GPU_COMMANDS_COMPLETE, 0);
                return Ie2.flush(), await ni(Ie2, d2, 4), Ie2.bindBuffer(Ie2.PIXEL_PACK_BUFFER, e3), Ie2.getBufferSubData(Ie2.PIXEL_PACK_BUFFER, 0, a3), Ie2.deleteBuffer(e3), Ie2.deleteSync(d2), a3;
              }
              throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
            }
          }, this.copyFramebufferToTexture = function(e2, t3 = null, n3 = 0) {
            true !== e2.isTexture && (ri("WebGLRenderer: copyFramebufferToTexture function signature has changed."), t3 = arguments[0] || null, e2 = arguments[1]);
            const i3 = Math.pow(2, -n3), r2 = Math.floor(e2.image.width * i3), a3 = Math.floor(e2.image.height * i3), o3 = null !== t3 ? t3.x : 0, s3 = null !== t3 ? t3.y : 0;
            pe2.setTexture2D(e2, 0), Ie2.copyTexSubImage2D(Ie2.TEXTURE_2D, n3, 0, 0, o3, s3, r2, a3), de2.unbindTexture();
          };
          const nt2 = Ie2.createFramebuffer(), it2 = Ie2.createFramebuffer();
          this.copyTextureToTexture = function(e2, t3, n3 = null, i3 = null, r2 = 0, a3 = null) {
            let o3, s3, l3, c3, d2, u2, f3, p3, m2;
            true !== e2.isTexture && (ri("WebGLRenderer: copyTextureToTexture function signature has changed."), i3 = arguments[0] || null, e2 = arguments[1], t3 = arguments[2], a3 = arguments[3] || 0, n3 = null), null === a3 && (0 !== r2 ? (ri("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), a3 = r2, r2 = 0) : a3 = 0);
            const h3 = e2.isCompressedTexture ? e2.mipmaps[a3] : e2.image;
            if (null !== n3) o3 = n3.max.x - n3.min.x, s3 = n3.max.y - n3.min.y, l3 = n3.isBox3 ? n3.max.z - n3.min.z : 1, c3 = n3.min.x, d2 = n3.min.y, u2 = n3.isBox3 ? n3.min.z : 0;
            else {
              const t4 = Math.pow(2, -r2);
              o3 = Math.floor(h3.width * t4), s3 = Math.floor(h3.height * t4), l3 = e2.isDataArrayTexture ? h3.depth : e2.isData3DTexture ? Math.floor(h3.depth * t4) : 1, c3 = 0, d2 = 0, u2 = 0;
            }
            null !== i3 ? (f3 = i3.x, p3 = i3.y, m2 = i3.z) : (f3 = 0, p3 = 0, m2 = 0);
            const _3 = we2.convert(t3.format), g2 = we2.convert(t3.type);
            let v3;
            t3.isData3DTexture ? (pe2.setTexture3D(t3, 0), v3 = Ie2.TEXTURE_3D) : t3.isDataArrayTexture || t3.isCompressedArrayTexture ? (pe2.setTexture2DArray(t3, 0), v3 = Ie2.TEXTURE_2D_ARRAY) : (pe2.setTexture2D(t3, 0), v3 = Ie2.TEXTURE_2D), Ie2.pixelStorei(Ie2.UNPACK_FLIP_Y_WEBGL, t3.flipY), Ie2.pixelStorei(Ie2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t3.premultiplyAlpha), Ie2.pixelStorei(Ie2.UNPACK_ALIGNMENT, t3.unpackAlignment);
            const E3 = Ie2.getParameter(Ie2.UNPACK_ROW_LENGTH), S2 = Ie2.getParameter(Ie2.UNPACK_IMAGE_HEIGHT), T2 = Ie2.getParameter(Ie2.UNPACK_SKIP_PIXELS), M3 = Ie2.getParameter(Ie2.UNPACK_SKIP_ROWS), x3 = Ie2.getParameter(Ie2.UNPACK_SKIP_IMAGES);
            Ie2.pixelStorei(Ie2.UNPACK_ROW_LENGTH, h3.width), Ie2.pixelStorei(Ie2.UNPACK_IMAGE_HEIGHT, h3.height), Ie2.pixelStorei(Ie2.UNPACK_SKIP_PIXELS, c3), Ie2.pixelStorei(Ie2.UNPACK_SKIP_ROWS, d2), Ie2.pixelStorei(Ie2.UNPACK_SKIP_IMAGES, u2);
            const R3 = e2.isDataArrayTexture || e2.isData3DTexture, A3 = t3.isDataArrayTexture || t3.isData3DTexture;
            if (e2.isDepthTexture) {
              const n4 = fe2.get(e2), i4 = fe2.get(t3), h4 = fe2.get(n4.__renderTarget), _4 = fe2.get(i4.__renderTarget);
              de2.bindFramebuffer(Ie2.READ_FRAMEBUFFER, h4.__webglFramebuffer), de2.bindFramebuffer(Ie2.DRAW_FRAMEBUFFER, _4.__webglFramebuffer);
              for (let n5 = 0; n5 < l3; n5++) R3 && (Ie2.framebufferTextureLayer(Ie2.READ_FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, fe2.get(e2).__webglTexture, r2, u2 + n5), Ie2.framebufferTextureLayer(Ie2.DRAW_FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, fe2.get(t3).__webglTexture, a3, m2 + n5)), Ie2.blitFramebuffer(c3, d2, o3, s3, f3, p3, o3, s3, Ie2.DEPTH_BUFFER_BIT, Ie2.NEAREST);
              de2.bindFramebuffer(Ie2.READ_FRAMEBUFFER, null), de2.bindFramebuffer(Ie2.DRAW_FRAMEBUFFER, null);
            } else if (0 !== r2 || e2.isRenderTargetTexture || fe2.has(e2)) {
              const n4 = fe2.get(e2), i4 = fe2.get(t3);
              de2.bindFramebuffer(Ie2.READ_FRAMEBUFFER, nt2), de2.bindFramebuffer(Ie2.DRAW_FRAMEBUFFER, it2);
              for (let e3 = 0; e3 < l3; e3++) R3 ? Ie2.framebufferTextureLayer(Ie2.READ_FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, n4.__webglTexture, r2, u2 + e3) : Ie2.framebufferTexture2D(Ie2.READ_FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, Ie2.TEXTURE_2D, n4.__webglTexture, r2), A3 ? Ie2.framebufferTextureLayer(Ie2.DRAW_FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, i4.__webglTexture, a3, m2 + e3) : Ie2.framebufferTexture2D(Ie2.DRAW_FRAMEBUFFER, Ie2.COLOR_ATTACHMENT0, Ie2.TEXTURE_2D, i4.__webglTexture, a3), 0 !== r2 ? Ie2.blitFramebuffer(c3, d2, o3, s3, f3, p3, o3, s3, Ie2.COLOR_BUFFER_BIT, Ie2.NEAREST) : A3 ? Ie2.copyTexSubImage3D(v3, a3, f3, p3, m2 + e3, c3, d2, o3, s3) : Ie2.copyTexSubImage2D(v3, a3, f3, p3, c3, d2, o3, s3);
              de2.bindFramebuffer(Ie2.READ_FRAMEBUFFER, null), de2.bindFramebuffer(Ie2.DRAW_FRAMEBUFFER, null);
            } else A3 ? e2.isDataTexture || e2.isData3DTexture ? Ie2.texSubImage3D(v3, a3, f3, p3, m2, o3, s3, l3, _3, g2, h3.data) : t3.isCompressedArrayTexture ? Ie2.compressedTexSubImage3D(v3, a3, f3, p3, m2, o3, s3, l3, _3, h3.data) : Ie2.texSubImage3D(v3, a3, f3, p3, m2, o3, s3, l3, _3, g2, h3) : e2.isDataTexture ? Ie2.texSubImage2D(Ie2.TEXTURE_2D, a3, f3, p3, o3, s3, _3, g2, h3.data) : e2.isCompressedTexture ? Ie2.compressedTexSubImage2D(Ie2.TEXTURE_2D, a3, f3, p3, h3.width, h3.height, _3, h3.data) : Ie2.texSubImage2D(Ie2.TEXTURE_2D, a3, f3, p3, o3, s3, _3, g2, h3);
            Ie2.pixelStorei(Ie2.UNPACK_ROW_LENGTH, E3), Ie2.pixelStorei(Ie2.UNPACK_IMAGE_HEIGHT, S2), Ie2.pixelStorei(Ie2.UNPACK_SKIP_PIXELS, T2), Ie2.pixelStorei(Ie2.UNPACK_SKIP_ROWS, M3), Ie2.pixelStorei(Ie2.UNPACK_SKIP_IMAGES, x3), 0 === a3 && t3.generateMipmaps && Ie2.generateMipmap(v3), de2.unbindTexture();
          }, this.copyTextureToTexture3D = function(e2, t3, n3 = null, i3 = null, r2 = 0) {
            return true !== e2.isTexture && (ri("WebGLRenderer: copyTextureToTexture3D function signature has changed."), n3 = arguments[0] || null, i3 = arguments[1] || null, e2 = arguments[2], t3 = arguments[3], r2 = arguments[4] || 0), ri('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(e2, t3, n3, i3, r2);
          }, this.initRenderTarget = function(e2) {
            void 0 === fe2.get(e2).__webglFramebuffer && pe2.setupRenderTarget(e2);
          }, this.initTexture = function(e2) {
            e2.isCubeTexture ? pe2.setTextureCube(e2, 0) : e2.isData3DTexture ? pe2.setTexture3D(e2, 0) : e2.isDataArrayTexture || e2.isCompressedArrayTexture ? pe2.setTexture2DArray(e2, 0) : pe2.setTexture2D(e2, 0), de2.unbindTexture();
          }, this.resetState = function() {
            P2 = 0, w2 = 0, D2 = null, de2.reset(), De2.reset();
          }, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
        }
        get coordinateSystem() {
          return Os;
        }
        get outputColorSpace() {
          return this._outputColorSpace;
        }
        set outputColorSpace(e2) {
          this._outputColorSpace = e2;
          const t2 = this.getContext();
          t2.drawingBufferColorspace = ui._getDrawingBufferColorSpace(e2), t2.unpackColorSpace = ui._getUnpackColorSpace();
        }
      };
    }
  });

  // src/layout.js
  function layerZ(lift) {
    return CARD_THICKNESS / 2 + lift;
  }
  function layerFrame(box, imgW, imgH, pxW, pxH) {
    const w2 = pxW === void 0 ? COVER_PX_W : pxW;
    const h2 = pxH === void 0 ? COVER_PX_H : pxH;
    const bx = box[0];
    const by = box[1];
    const bw = box[2];
    const bh2 = bw * imgH / imgW;
    return {
      w: bw / w2 * CARD_W,
      h: bh2 / h2 * CARD_H,
      cx: (bx + bw / 2) / w2 * CARD_W - CARD_W / 2,
      cy: (0.5 - (by + bh2 / 2) / h2) * CARD_H
    };
  }
  var CARD_W, CARD_H, CARD_THICKNESS, SHEET_W, SHEET_H, SHEET_THICKNESS, COVER_PX_W, COVER_PX_H, BEND_SEGMENTS, OPEN_MAX, LAYER_BACKING_DEPTH;
  var init_layout = __esm({
    "src/layout.js"() {
      CARD_W = 2.6;
      CARD_H = 3.64;
      CARD_THICKNESS = 0.022;
      SHEET_W = CARD_W * 0.84;
      SHEET_H = CARD_H * 0.87;
      SHEET_THICKNESS = 8e-3;
      COVER_PX_W = 940;
      COVER_PX_H = 1316;
      BEND_SEGMENTS = 24;
      OPEN_MAX = Math.PI * 0.94;
      LAYER_BACKING_DEPTH = 28e-4;
    }
  });

  // src/bend.js
  function captureBendBuffers(geo) {
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    pos.setUsage && pos.setUsage(THREE_DYNAMIC);
    nor.setUsage && nor.setUsage(THREE_DYNAMIC);
    return {
      basePositions: new Float32Array(pos.array),
      baseNormals: new Float32Array(nor.array)
    };
  }
  function applyBow(geo, width, bend, buffers) {
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    const pa2 = pos.array;
    const na2 = nor.array;
    const { basePositions, baseNormals } = buffers;
    if (Math.abs(bend) < 5e-4) {
      let dirty = false;
      for (let i2 = 0; i2 < pa2.length; i2 += 1) {
        if (pa2[i2] !== basePositions[i2]) {
          pa2[i2] = basePositions[i2];
          dirty = true;
        }
        na2[i2] = baseNormals[i2];
      }
      if (dirty) {
        pos.needsUpdate = true;
        nor.needsUpdate = true;
        geo.computeBoundingSphere();
      }
      return;
    }
    const k2 = bend / width;
    const half = width / 2;
    const count = pa2.length / 3;
    for (let i2 = 0; i2 < count; i2 += 1) {
      const i3 = i2 * 3;
      const x0 = basePositions[i3];
      const y0 = basePositions[i3 + 1];
      const z0 = basePositions[i3 + 2];
      const th2 = k2 * (x0 + half);
      const s2 = Math.sin(th2);
      const c2 = Math.cos(th2);
      pa2[i3] = s2 / k2 - s2 * z0 - half;
      pa2[i3 + 1] = y0;
      pa2[i3 + 2] = (1 - c2) / k2 + c2 * z0;
      const nx = baseNormals[i3];
      const ny = baseNormals[i3 + 1];
      const nz = baseNormals[i3 + 2];
      na2[i3] = nx * c2 - nz * s2;
      na2[i3 + 1] = ny;
      na2[i3 + 2] = nx * s2 + nz * c2;
    }
    pos.needsUpdate = true;
    nor.needsUpdate = true;
    geo.computeBoundingSphere();
  }
  var THREE_DYNAMIC;
  var init_bend = __esm({
    "src/bend.js"() {
      THREE_DYNAMIC = 35048;
    }
  });

  // src/motion.js
  function stepSpring(s2, target, p2, dt2) {
    const v2 = s2.v + (p2.stiffness * (target - s2.x) - p2.damping * s2.v) * dt2;
    return { x: s2.x + v2 * dt2, v: v2 };
  }
  function stepHinge(s2, target, dt2, params) {
    const p2 = params || HINGE_SPRING;
    const n2 = stepSpring(s2, target, p2, dt2);
    if (n2.x < 0) return { x: 0, v: HINGE_RESTITUTION * Math.abs(n2.v) };
    if (n2.x > Math.PI) return { x: Math.PI, v: -HINGE_RESTITUTION * Math.abs(n2.v) };
    return n2;
  }
  var HINGE_SPRING, HINGE_SPRING_REDUCED, LAYOUT_SPRING, HINGE_RESTITUTION, LAYOUT_BEND_AMP;
  var init_motion = __esm({
    "src/motion.js"() {
      HINGE_SPRING = { stiffness: 55, damping: 10 };
      HINGE_SPRING_REDUCED = { stiffness: 55, damping: 26 };
      LAYOUT_SPRING = { stiffness: 70, damping: 15 };
      HINGE_RESTITUTION = 0.2;
      LAYOUT_BEND_AMP = 0.52;
    }
  });

  // src/surfaces.js
  function addPaperGrain(ctx, width, height, baseColor, dark = false) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, width, height);
    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      width * 0.12,
      width * 0.5,
      height * 0.5,
      width * 0.85
    );
    grad.addColorStop(0, dark ? "rgba(255,255,255,0.055)" : "rgba(255,255,255,0.24)");
    grad.addColorStop(1, dark ? "rgba(90,96,112,0.10)" : "rgba(175,158,142,0.14)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    let seed = 4219;
    const rand = () => {
      seed = seed * 16807 % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const dots = Math.round(12e3 * width * height / (TEX_W * TEX_H));
    for (let i2 = 0; i2 < dots; i2 += 1) {
      const x2 = rand() * width;
      const y2 = rand() * height;
      const r2 = 0.7 + rand() * 1.6;
      ctx.fillStyle = dark ? rand() > 0.48 ? "rgba(255,255,255,0.085)" : "rgba(150,160,180,0.045)" : rand() > 0.48 ? "rgba(255,255,255,0.3)" : "rgba(130,112,94,0.075)";
      ctx.beginPath();
      ctx.arc(x2, y2, r2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function addDarkDepth(ctx, width, height, opts = {}) {
    const { spine = null, sheet = false } = opts;
    // Layered apricot paper finish: warm highlights, soft toasted edges, fine pressed-paper lines.
    const sheen = ctx.createLinearGradient(0, 0, width * 0.86, height);
    sheen.addColorStop(0, sheet ? "rgba(255,248,229,0.45)" : "rgba(255,247,226,0.38)");
    sheen.addColorStop(0.42, "rgba(255,255,255,0.10)");
    sheen.addColorStop(1, "rgba(121,76,42,0.16)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);
    const vig = ctx.createRadialGradient(width * 0.5, height * 0.42, width * 0.08, width * 0.5, height * 0.5, height * 0.78);
    vig.addColorStop(0, "rgba(255,248,225,0.14)");
    vig.addColorStop(0.66, "rgba(177,124,75,0.015)");
    vig.addColorStop(1, "rgba(112,70,42,0.19)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);
    for (let y2 = 0; y2 < height; y2 += 7) {
      ctx.fillStyle = y2 % 14 === 0 ? "rgba(255,252,237,0.09)" : "rgba(128,87,53,0.025)";
      ctx.fillRect(0, y2, width, 1);
    }
    const m2 = sheet ? 30 : 34;
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(164,119,71,0.28)";
    ctx.strokeRect(m2, m2, width - 2 * m2, height - 2 * m2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(255,249,229,0.55)";
    ctx.strokeRect(m2 + 13, m2 + 13, width - 2 * m2 - 26, height - 2 * m2 - 26);
    ctx.strokeStyle = "rgba(119,77,46,0.13)";
    ctx.strokeRect(m2 - 5, m2 - 5, width - 2 * m2 + 10, height - 2 * m2 + 10);
    ctx.fillStyle = "rgba(255,249,231,0.45)";
    ctx.fillRect(0, 0, width, 2);
    ctx.fillRect(0, 0, 2, height);
    ctx.fillStyle = "rgba(121,76,42,0.16)";
    ctx.fillRect(0, height - 3, width, 3);
    ctx.fillRect(width - 3, 0, 3, height);
    if (spine === "right" || spine === "left") {
      const x0 = spine === "right" ? width - 58 : 0;
      const g2 = ctx.createLinearGradient(x0, 0, x0 + 58, 0);
      if (spine === "right") {
        g2.addColorStop(0, "rgba(112,70,42,0)");
        g2.addColorStop(0.72, "rgba(112,70,42,0.22)");
        g2.addColorStop(0.88, "rgba(255,240,205,0.24)");
        g2.addColorStop(1, "rgba(112,70,42,0.28)");
      } else {
        g2.addColorStop(0, "rgba(112,70,42,0.28)");
        g2.addColorStop(0.12, "rgba(255,240,205,0.24)");
        g2.addColorStop(0.28, "rgba(112,70,42,0.20)");
        g2.addColorStop(1, "rgba(112,70,42,0)");
      }
      ctx.fillStyle = g2;
      ctx.fillRect(x0, 0, 58, height);
    }
  }
  function withContactShadow(ctx, on, draw) {
    if (!on) {
      draw();
      return;
    }
    ctx.save();
    ctx.shadowColor = "rgba(84, 66, 48, 0.32)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetX = 1.5;
    ctx.shadowOffsetY = 3;
    draw();
    ctx.restore();
  }
  const MANYUN_LEFT_TEXT = `王曼筠，我们相识、相知到互相喜欢已经有75天啦୭⪩..⪨！

今天要度过一个顺遂的平安夜！做一个有胡博淏陪伴的梦！

对高冷的王曼筠说，刚开始认识你时你真的好高冷呀，一整天里总是隔好一会儿才回复，在此，你要原谅我说你高冷（因为是假高冷！）。于是，有些时候我也会和你对着干，故意延迟回复。我当时真的特别不开心，我想着你一定有着自己的事要忙。但尽管是这样，我们的话语也是充满了暧昧，我觉得这才是暧昧！因为充满着试探、期待，这算是一个好的开头，因为有的聊天从一开始就知道不会有这样的感受。

对慢热的王曼筠说，慢慢熟悉后，发现我的曼筠是对我有各种情绪的，如同我一样。但只是比较慢热。现在的快节奏恋爱是正常的，和这个时代的情绪相符合。但我也相信喜欢、爱是需要并且值得等待、培育的，我也羡慕、想和你有长久的恋爱——上次和你提及过我小学同学那样。我觉得，感觉决定爱情的下限，时间堆叠起上限。

对敏感的王曼筠说，这个时候的我呀，总是说着一些自私的、让你难过的话，有些时候，我是察觉不到的，只有当我后悔着换位思考后我才知道，如果你说着同样的话、做着同样的事，我的占有欲将有多不满足。总是事后察觉的我，在这里有些笨拙，因为我一直是这样的，但我有在慢慢`;
  function wrapChineseLine(text, maxChars = 18) {
    const chars = Array.from(text.trimStart());
    const rows = [];
    const opening = /[（「《〈【『“‘]/;
    const closing = /[，。！？；：、）》〉】』”’]/;
    let start = 0;
    while (start < chars.length) {
      let end = Math.min(chars.length, start + maxChars);
      if (end < chars.length && opening.test(chars[end - 1]) && end > start + 1) end--;
      while (end < chars.length && closing.test(chars[end])) end++;
      rows.push(chars.slice(start, end).join(""));
      start = end;
    }
    return rows;
  }
  function createInsideLeftCanvas(coverImg, motif, sticker, leftText, laceDetail) {
    const canvas = document.createElement("canvas");
    canvas.width = TEX_W;
    canvas.height = TEX_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    addPaperGrain(ctx, TEX_W, TEX_H, INSIDE_PAGE_TINT, true);
    addDarkDepth(ctx, TEX_W, TEX_H, { spine: "right" });
    if (coverImg && motif) {
      const dw = TEX_W * motif.width;
      const dh2 = motif.crop.height / motif.crop.width * dw;
      ctx.save();
      ctx.translate(TEX_W * motif.at[0], TEX_H * motif.at[1]);
      if (motif.turn) ctx.rotate(motif.turn * Math.PI / 180);
      withContactShadow(
        ctx,
        true,
        () => ctx.drawImage(motif.crop, -dw / 2, -dh2 / 2, dw, dh2)
      );
      ctx.restore();
    }
    {
      ctx.save(); ctx.fillStyle = "#76513b"; ctx.textBaseline = "top";
      const hand = "'HandZH', serif";
      ctx.font = `40px ${hand}`; ctx.fillText("王曼筠：", 280, 100);
      if (leftText) {
        ctx.font = `23px ${hand}`;
        const lineH = 29; let rows = [];
        for (const para of leftText.split("\n\n")) {
          const chars = Array.from(para);
          rows.push(...wrapChineseLine(para, 18));
          rows.push("");
        }
        let y = 200; for (const row of rows) { if (row) ctx.fillText(row, 280, y); y += row ? lineH : 16; }
      }
      ctx.restore();
    }
    if (sticker) { ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.shadowColor = "rgba(238, 204, 118, 0.95)"; ctx.shadowBlur = 7; ctx.drawImage(sticker, 68, 125, 200, 1026); ctx.shadowColor = "rgba(111, 75, 42, 0.22)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3; ctx.drawImage(sticker, 68, 125, 200, 1026); ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.drawImage(sticker, 68, 125, 200, 1026); ctx.restore(); }
    return canvas;
  }
  function createInsideRightBaseCanvas() {
    const canvas = document.createElement("canvas");
    canvas.width = TEX_W;
    canvas.height = TEX_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    addPaperGrain(ctx, TEX_W, TEX_H, INSIDE_PAGE_TINT, true);
    addDarkDepth(ctx, TEX_W, TEX_H, { spine: "left" });
    return canvas;
  }
  function createBlankSheetCanvas() {
    const w2 = 1170;
    const h2 = 1695;
    const canvas = document.createElement("canvas");
    canvas.width = w2;
    canvas.height = h2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    addPaperGrain(ctx, w2, h2, "#f3e2c9", true);
    addDarkDepth(ctx, w2, h2, { sheet: true });
    return canvas;
  }
  function createBackCanvas(coverImg, motif, backLine = "Warm Wishes") {
    const canvas = document.createElement("canvas");
    canvas.width = TEX_W;
    canvas.height = TEX_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    addPaperGrain(ctx, TEX_W, TEX_H, PAPER_TINT);
    if (coverImg && motif) {
      const dw = TEX_W * motif.width;
      const dh2 = motif.crop.height / motif.crop.width * dw;
      const cx = TEX_W * motif.at[0];
      const cy = TEX_H * motif.at[1];
      ctx.drawImage(motif.crop, cx - dw / 2, cy - dh2 / 2, dw, dh2);
    }
    if (backLine) {
      ctx.fillStyle = "rgba(110, 96, 84, 0.55)";
      ctx.font = "italic 24px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(backLine, TEX_W / 2, TEX_H - 120);
    }
    return canvas;
  }
  function createSnowfallCanvas(w2 = 470, h2 = 658, time = 0) {
    const canvas = document.createElement("canvas");
    canvas.width = w2;
    canvas.height = h2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    const img = ctx.createImageData(w2, h2);
    const dst = img.data;
    const hash12 = (x2, y2) => {
      const px = Math.sin(x2 * 127.1 + y2 * 311.7) * 43758.5453;
      return px - Math.floor(px);
    };
    const cellsBase = 70;
    for (let k2 = 0; k2 < 3; k2 += 1) {
      const cells = cellsBase - k2 * 18;
      const cellW = w2 / cells;
      const cellH = h2 / (cells * 0.72);
      for (let cy = 0; cy < Math.ceil(cells * 0.72) + 1; cy += 1) {
        for (let cx = 0; cx < cells + 1; cx += 1) {
          const rx = hash12(cx + 5.3 + k2 * 31.7, cy + 9.1 - k2);
          const ry = hash12(cx + 9.1 - k2, cy + 5.3 + k2 * 17.3);
          const r2 = (0.07 + 0.07 * hash12(cx + 2.9, cy + k2)) * (1 + k2 * 0.25) * cellW;
          const drift = Math.sin(cy * 0.21 + k2 * 2 + time * 0.6) * 0.45 * cellW;
          const ox = (rx - 0.5) * 0.55 * cellW + drift;
          const oy = (ry - 0.5) * 0.55 * cellH - time * (0.02 + k2 * 8e-3) * cellH;
          const px = cx * cellW + ox;
          const py = (cy * cellH + oy) % (h2 + cellH) - cellH * 0.5;
          for (let y2 = Math.max(0, Math.floor(py - r2)); y2 < Math.min(h2, Math.ceil(py + r2)); y2 += 1) {
            for (let x2 = Math.max(0, Math.floor(px - r2)); x2 < Math.min(w2, Math.ceil(px + r2)); x2 += 1) {
              const d2 = Math.hypot(x2 - px, y2 - py);
              if (d2 > r2) continue;
              const soft = Math.min(1, (r2 - d2) / (r2 * 0.65));
              const idx = (y2 * w2 + x2) * 4;
              const add = soft * (0.5 - k2 * 0.12);
              dst[idx] = Math.min(255, dst[idx] + add * 255);
              dst[idx + 1] = Math.min(255, dst[idx + 1] + add * 255);
              dst[idx + 2] = Math.min(255, dst[idx + 2] + add * 255);
              dst[idx + 3] = Math.max(dst[idx + 3], Math.round(Math.min(1, add * 1.4) * 255));
            }
          }
        }
      }
    }
    for (let i2 = 0; i2 < dst.length; i2 += 4) {
      dst[i2] = 255;
      dst[i2 + 1] = 255;
      dst[i2 + 2] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }
  function createSnowMaskCanvas(coverImg, snowArea) {
    const w2 = 470;
    const h2 = 658;
    const canvas = document.createElement("canvas");
    canvas.width = w2;
    canvas.height = h2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    ctx.drawImage(coverImg, 0, 0, w2, h2);
    const img = ctx.getImageData(0, 0, w2, h2);
    const d2 = img.data;
    const [ax, ay, aw, ah2] = snowArea;
    const x0 = ax / TEX_W * w2;
    const x1 = (ax + aw) / TEX_W * w2;
    const y0 = ay / TEX_H * h2;
    const y1 = (ay + ah2) / TEX_H * h2;
    for (let y2 = 0; y2 < h2; y2 += 1) {
      for (let x2 = 0; x2 < w2; x2 += 1) {
        const i2 = (y2 * w2 + x2) * 4;
        const r2 = d2[i2] / 255;
        const g2 = d2[i2 + 1] / 255;
        const b2 = d2[i2 + 2] / 255;
        const lum = r2 * 0.299 + g2 * 0.587 + b2 * 0.114;
        const inside = x2 >= x0 && x2 <= x1 && y2 >= y0 && y2 <= y1;
        const night = b2 - r2 > 0.08 && lum < 0.55;
        const v2 = inside && night ? 255 : 0;
        d2[i2] = v2;
        d2[i2 + 1] = v2;
        d2[i2 + 2] = v2;
        d2[i2 + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const soft = document.createElement("canvas");
    soft.width = w2;
    soft.height = h2;
    const sCtx = soft.getContext("2d");
    if (!sCtx) return canvas;
    sCtx.filter = "blur(1.5px)";
    sCtx.drawImage(canvas, 0, 0);
    return soft;
  }
  function createCardShadowTexture() {
    const size = 512;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const rw = size / CARD_SHADOW_PAD_X;
      const rh2 = size / CARD_SHADOW_PAD_Y;
      const rx = (size - rw) / 2;
      const ry = (size - rh2) / 2;
      ctx.fillStyle = "rgba(48, 36, 28, 1)";
      ctx.filter = "blur(34px)";
      ctx.globalAlpha = 0.3;
      ctx.fillRect(rx + 6, ry + 14, rw, rh2);
      ctx.filter = "blur(9px)";
      ctx.globalAlpha = 0.6;
      ctx.fillRect(rx + 3, ry + 5, rw - 2, rh2 - 2);
    }
    return canvas;
  }
  function buildPaperNormalTile(size = 512, bumps = 24) {
    const cell = size / bumps;
    const height = new Float32Array(size * size);
    for (let y2 = 0; y2 < size; y2 += 1) {
      for (let x2 = 0; x2 < size; x2 += 1) {
        height[y2 * size + x2] = coldPress(x2, y2, cell, bumps);
      }
    }
    return heightToNormal(height, size, size, 1.6, true);
  }
  function hash2(ix, iy) {
    const s2 = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
    return s2 - Math.floor(s2);
  }
  function valueNoise(x2, y2, period = 0) {
    const ix = Math.floor(x2);
    const iy = Math.floor(y2);
    const fx = x2 - ix;
    const fy = y2 - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const wrap = (v2) => period > 0 ? (v2 % period + period) % period : v2;
    const x0 = wrap(ix);
    const x1 = wrap(ix + 1);
    const y0 = wrap(iy);
    const y1 = wrap(iy + 1);
    const a2 = hash2(x0, y0);
    const b2 = hash2(x1, y0);
    const c2 = hash2(x0, y1);
    const d2 = hash2(x1, y1);
    return a2 + (b2 - a2) * ux + (c2 - a2) * uy + (a2 - b2 - c2 + d2) * ux * uy;
  }
  function smoothstep(e0, e1, x2) {
    const t2 = Math.min(1, Math.max(0, (x2 - e0) / (e1 - e0)));
    return t2 * t2 * (3 - 2 * t2);
  }
  function coldPress(x2, y2, cell, period = 0) {
    const big = valueNoise(x2 / cell, y2 / cell, period);
    const small = valueNoise(x2 / (cell * 0.5) + 19.7, y2 / (cell * 0.5) + 7.3, period * 2);
    return smoothstep(0.18, 0.88, big * 0.68 + small * 0.32);
  }
  function heightToNormal(height, w2, h2, strength, tile) {
    const out = new Uint8ClampedArray(w2 * h2 * 4);
    const at2 = (x2, y2) => {
      const cx = tile ? (x2 + w2) % w2 : Math.min(w2 - 1, Math.max(0, x2));
      const cy = tile ? (y2 + h2) % h2 : Math.min(h2 - 1, Math.max(0, y2));
      return height[cy * w2 + cx];
    };
    for (let y2 = 0; y2 < h2; y2 += 1) {
      for (let x2 = 0; x2 < w2; x2 += 1) {
        const nx = -(at2(x2 + 1, y2) - at2(x2 - 1, y2)) * strength;
        const ny = (at2(x2, y2 + 1) - at2(x2, y2 - 1)) * strength;
        const inv = 1 / Math.sqrt(nx * nx + ny * ny + 1);
        const o2 = (y2 * w2 + x2) * 4;
        out[o2] = (nx * inv * 0.5 + 0.5) * 255;
        out[o2 + 1] = (ny * inv * 0.5 + 0.5) * 255;
        out[o2 + 2] = (inv * 0.5 + 0.5) * 255;
        out[o2 + 3] = 255;
      }
    }
    return out;
  }
  var TEX_W, TEX_H, PAPER_TINT, INSIDE_PAGE_TINT, CARD_SHADOW_PAD_X, CARD_SHADOW_PAD_Y, CARD_SHADOW_OFFSET;
  var init_surfaces = __esm({
    "src/surfaces.js"() {
      TEX_W = 940;
      TEX_H = 1316;
      PAPER_TINT = "#f3ede3";
      INSIDE_PAGE_TINT = "#f3e2c9";
      CARD_SHADOW_PAD_X = 1.5;
      CARD_SHADOW_PAD_Y = 1.35;
      CARD_SHADOW_OFFSET = { x: 0.06, y: -0.1, z: -0.12 };
    }
  });

  // src/lampGate.js
  function gatedLights() {
    const chunk = wn2.lights_fragment_begin;
    const loop = chunk.indexOf("NUM_POINT_LIGHTS > 0");
    const unroll = chunk.indexOf(UNROLL, loop);
    const info = chunk.indexOf(POINT_INFO, unroll);
    const direct = chunk.indexOf(RE_DIRECT, info);
    if (loop < 0 || unroll < 0 || info < 0 || direct < 0) return chunk;
    const decl = `float lampDiffuseKeep;
	vec3 lampDiffuseBefore;
	vec3 lampSpecularBefore;
	${UNROLL}`;
    const gate = `${POINT_INFO}
		lampDiffuseKeep = 1.0;
		if ( distance( pointLight.position, uLampView ) < 0.01 ) {
			directLight.color *= lampMask;
			lampDiffuseKeep = ${LAMP_DIFFUSE.toFixed(2)};
		}
		lampDiffuseBefore = reflectedLight.directDiffuse;
		lampSpecularBefore = reflectedLight.directSpecular;`;
    const roll = `${RE_DIRECT}
		if ( lampDiffuseKeep < 1.0 ) {
			reflectedLight.directDiffuse = mix( lampDiffuseBefore, reflectedLight.directDiffuse, lampDiffuseKeep );
			reflectedLight.directSpecular = lampSpecularBefore + min( reflectedLight.directSpecular - lampSpecularBefore, vec3( ${LAMP_SPECULAR_MAX.toFixed(2)} ) );
		}`;
    return chunk.slice(0, unroll) + decl + chunk.slice(unroll + UNROLL.length, info) + gate + chunk.slice(info + POINT_INFO.length, direct) + roll + chunk.slice(direct + RE_DIRECT.length);
  }
  function createLampGate() {
    const lampView = { value: new Ii(1e6, 1e6, 1e6) };
    const lights = gatedLights();
    return {
      install(material, floor = 0) {
        const prev = material.onBeforeCompile;
        const prevKey = material.customProgramCacheKey.bind(material);
        const lampFloor = { value: floor };
        material.onBeforeCompile = (shader, renderer) => {
          prev.call(material, shader, renderer);
          shader.uniforms.uLampView = lampView;
          shader.uniforms.uLampFloor = lampFloor;
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <common>",
            "#include <common>\nuniform vec3 uLampView;\nuniform float uLampFloor;"
          ).replace(
            "#include <metalnessmap_fragment>",
            `#include <metalnessmap_fragment>
float lampMask = max( uLampFloor, clamp( max( metalnessFactor * 1.6, smoothstep( ${PAPER_ROUGH.toFixed(2)}, ${PAINT_ROUGH.toFixed(2)}, roughnessFactor ) ), 0.0, 1.0 ) );
roughnessFactor = mix( roughnessFactor * ${INK_GLOSS.toFixed(2)}, roughnessFactor, smoothstep( ${PAINT_ROUGH.toFixed(2)}, ${PAPER_ROUGH.toFixed(2)}, roughnessFactor ) );`
          ).replace("#include <lights_fragment_begin>", lights);
        };
        material.customProgramCacheKey = () => `${prevKey()}|lamp-gate-spec-gloss`;
        material.needsUpdate = true;
      },
      update(lamp, camera) {
        lamp.updateWorldMatrix(true, false);
        camera.updateMatrixWorld();
        lampView.value.setFromMatrixPosition(lamp.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      }
    };
  }
  var PAPER_ROUGH, PAINT_ROUGH, LAMP_DIFFUSE, INK_GLOSS, LAMP_SPECULAR_MAX, POINT_INFO, RE_DIRECT, UNROLL;
  var init_lampGate = __esm({
    "src/lampGate.js"() {
      init_three_module_min();
      PAPER_ROUGH = 0.86;
      PAINT_ROUGH = 0.5;
      LAMP_DIFFUSE = 0.15;
      INK_GLOSS = 0.45;
      LAMP_SPECULAR_MAX = 0.6;
      POINT_INFO = "getPointLightInfo( pointLight, geometryPosition, directLight );";
      RE_DIRECT = "RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";
      UNROLL = "#pragma unroll_loop_start";
    }
  });

  // src/live.js
  function nextTwitchIn(m2, rng) {
    if (!m2.twitch) return Infinity;
    const [, min, max] = m2.twitch;
    return min + rng() * (max - min);
  }
  function createLiveRuntime(spec, rng = Math.random) {
    const movers = {};
    const specs = spec && spec.movers || {};
    for (const [name, m2] of Object.entries(specs)) {
      movers[name] = {
        angle: 0,
        idle: 0,
        scaleY: 1,
        swing: 0,
        swingV: 0,
        squash: 0,
        squashV: 0,
        twitchAt: -1,
        nextTwitch: nextTwitchIn(m2, rng),
        phase: rng() * Math.PI * 2
      };
    }
    return { time: 0, movers, specs, rng };
  }
  function kickMovers(rt2, names, strength = 1) {
    if (!rt2 || !names) return;
    for (const name of names) {
      const m2 = rt2.specs[name];
      const s2 = rt2.movers[name];
      if (!m2 || !s2) continue;
      const react = m2.react || "spring";
      if (react === "twitch") {
        s2.twitchAt = 0;
      } else if (react === "jiggle") {
        s2.squashV += (m2.kick ?? 10) * 0.01 * JIGGLE_W * PEAK_GAIN * strength;
      } else {
        const dir = s2.swingV < 0 ? -1 : 1;
        s2.swingV += dir * (m2.kick ?? 10) * SWING_W * PEAK_GAIN * strength;
      }
    }
  }
  function idleOf(m2, s2, t2) {
    let angle = 0;
    let scale = 1;
    if (m2.sway) angle += m2.sway[0] * Math.sin(Math.PI * 2 * m2.sway[1] * t2 + s2.phase);
    if (m2.flicker) {
      angle += m2.flicker * 20 * (0.6 * Math.sin(11 * t2 + s2.phase) + 0.4 * Math.sin(23.7 * t2));
      scale *= 1 + m2.flicker * 0.5 * (0.5 + 0.5 * Math.sin(15.3 * t2 + s2.phase));
    }
    if (m2.breathe) {
      scale *= 1 + m2.breathe[0] * Math.sin(Math.PI * 2 * m2.breathe[1] * t2 + s2.phase);
    }
    return { angle, scale };
  }
  function twitchEnvelope(tau) {
    if (tau < 0.16) return Math.sin(Math.PI * tau / 0.16);
    if (tau < TWITCH_LEN) return 0.7 * Math.sin(Math.PI * (tau - 0.16) / 0.16);
    return 0;
  }
  function stepLive(rt2, dt2, wind) {
    rt2.time += dt2;
    const t2 = rt2.time;
    for (const [name, s2] of Object.entries(rt2.movers)) {
      const m2 = rt2.specs[name];
      const lean = (m2.wind ?? 0) * wind * (m2.kick ?? 10) * WIND_LEAN;
      const acc = SWING_W * SWING_W * (lean - s2.swing) - 2 * SWING_ZETA * SWING_W * s2.swingV;
      s2.swingV += acc * dt2;
      s2.swing += s2.swingV * dt2;
      const jAcc = -JIGGLE_W * JIGGLE_W * s2.squash - 2 * JIGGLE_ZETA * JIGGLE_W * s2.squashV;
      s2.squashV += jAcc * dt2;
      s2.squash += s2.squashV * dt2;
      let twitch = 0;
      if (m2.twitch) {
        s2.nextTwitch -= dt2;
        if (s2.nextTwitch <= 0 && s2.twitchAt < 0) s2.twitchAt = 0;
        if (s2.twitchAt >= 0) {
          s2.twitchAt += dt2;
          twitch = m2.twitch[0] * twitchEnvelope(s2.twitchAt);
          if (s2.twitchAt > TWITCH_LEN) {
            s2.twitchAt = -1;
            s2.nextTwitch = nextTwitchIn(m2, rt2.rng);
          }
        }
      }
      const idle = idleOf(m2, s2, t2);
      s2.idle = idle.angle;
      s2.angle = idle.angle + s2.swing + twitch;
      s2.scaleY = idle.scale * (1 - s2.squash);
    }
  }
  function packMoverUniforms(spec, rt2) {
    const specs = spec && spec.movers || {};
    const names = Object.keys(specs).slice(0, MAX_MOVERS);
    const pivot = new Array(MAX_MOVERS * 4).fill(0);
    const geo = new Array(MAX_MOVERS * 4).fill(0);
    const pose = new Array(MAX_MOVERS * 4).fill(0);
    names.forEach((name, i2) => {
      const m2 = specs[name];
      const capsule = Boolean(m2.tip);
      pivot.splice(i2 * 4, 4, m2.pivot[0], m2.pivot[1], m2.soft ?? DEFAULT_SOFT, capsule ? 1 : 0);
      const g2 = capsule && m2.tip ? [m2.tip[0], m2.tip[1], m2.width ?? 20, 0] : [...m2.area || [m2.pivot[0], m2.pivot[1], 20, 20]];
      geo.splice(i2 * 4, 4, ...g2);
      const s2 = rt2 && rt2.movers[name];
      pose.splice(i2 * 4, 4, (s2 ? s2.angle : 0) * Math.PI / 180, s2 ? s2.scaleY : 1, 0, 0);
    });
    return { count: names.length, pivot, geo, pose };
  }
  function inOval(x2, y2, area) {
    const [cx, cy, rx, ry] = area;
    const dx = (x2 - cx) / rx;
    const dy = (y2 - cy) / ry;
    return dx * dx + dy * dy <= 1;
  }
  function resolveLiveTap(spec, x2, y2) {
    if (!spec) return { kind: "open" };
    if (spec.glowTap) {
      const [gx, gy, r2] = spec.glowTap;
      if (Math.hypot(x2 - gx, y2 - gy) <= r2) return { kind: "glow" };
    }
    const tap = (spec.taps || []).find((t2) => inOval(x2, y2, t2.area));
    return tap ? { kind: "tap", tap } : { kind: "open" };
  }
  function coverLocalToPx(local, w2, h2) {
    return {
      x: (local.x + CARD_W / 2) / CARD_W * w2,
      y: (0.5 - local.y / CARD_H) * h2
    };
  }
  function installMoverShader(material, coverW, coverH) {
    const uniforms = {
      uMvCount: { value: 0 },
      uCoverPx: { value: new Zs(coverW, coverH) },
      uMvPivot: { value: vec4s() },
      uMvGeo: { value: vec4s() },
      uMvPose: { value: vec4s() }
    };
    let names = [];
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
${GLSL}`).replace("void main() {", MAIN_PATCH);
    };
    material.customProgramCacheKey = () => "card-cover-movers";
    material.needsUpdate = true;
    const fill = (target, flat) => target.forEach((v2, i2) => v2.fromArray(flat, i2 * 4));
    return {
      setSize(w2, h2) {
        uniforms.uCoverPx.value.set(w2, h2);
      },
      setMovers(u2) {
        uniforms.uMvCount.value = u2.count;
        fill(uniforms.uMvPivot.value, u2.pivot);
        fill(uniforms.uMvGeo.value, u2.geo);
        fill(uniforms.uMvPose.value, u2.pose);
        names = [];
      },
      writePose(rt2) {
        if (names.length === 0) names = Object.keys(rt2.movers).slice(0, MAX_MOVERS);
        names.forEach((name, i2) => {
          const s2 = rt2.movers[name];
          uniforms.uMvPose.value[i2].set(s2.angle * Math.PI / 180, s2.scaleY, 0, 0);
        });
      }
    };
  }
  var MAX_MOVERS, DEFAULT_SOFT, SWING_W, SWING_ZETA, JIGGLE_W, JIGGLE_ZETA, PEAK_GAIN, WIND_LEAN, TWITCH_LEN, DEFAULT_WINTER_LIVE, GLSL, MAIN_PATCH, vec4s;
  var init_live = __esm({
    "src/live.js"() {
      init_three_module_min();
      init_layout();
      MAX_MOVERS = 8;
      DEFAULT_SOFT = 0.45;
      SWING_W = 9;
      SWING_ZETA = 0.22;
      JIGGLE_W = 14;
      JIGGLE_ZETA = 0.2;
      PEAK_GAIN = 1 / 0.75;
      WIND_LEAN = 0.8;
      TWITCH_LEN = 0.32;
      DEFAULT_WINTER_LIVE = {
        movers: {
          smoke: {
            pivot: [362, 548],
            tip: [374, 462],
            width: 26,
            soft: 0.5,
            sway: [2.2, 0.28],
            kick: 10,
            wind: 0.8
          },
          treeL: {
            pivot: [272, 690],
            tip: [272, 455],
            width: 72,
            soft: 0.4,
            sway: [0.6, 0.16],
            kick: 4,
            wind: 0.5
          },
          treeR: {
            pivot: [690, 750],
            tip: [690, 555],
            width: 68,
            soft: 0.4,
            sway: [0.6, 0.16],
            kick: 4,
            wind: 0.5
          }
        },
        taps: [],
        glowTap: [418, 640, 60],
        greet: ["treeL", "treeR"]
      };
      GLSL = `
#define GC_MAX ${MAX_MOVERS}
uniform int uMvCount;
uniform vec2 uCoverPx;
uniform vec4 uMvPivot[GC_MAX];
uniform vec4 uMvGeo[GC_MAX];
uniform vec4 uMvPose[GC_MAX];

vec2 gcWarp(vec2 uv) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uCoverPx;
  for (int i = 0; i < GC_MAX; i++) {
    if (i >= uMvCount) break;
    vec4 pv = uMvPivot[i];
    vec4 g = uMvGeo[i];
    vec4 pose = uMvPose[i];
    float d;
    if (pv.w < 0.5) {
      d = length((p - g.xy) / g.zw);
    } else {
      vec2 ab = g.xy - pv.xy;
      float h = clamp(dot(p - pv.xy, ab) / dot(ab, ab), 0.0, 1.0);
      d = length(p - pv.xy - ab * h) / g.z;
    }
    float w = 1.0 - smoothstep(1.0 - pv.z, 1.0, d);
    if (w <= 0.0) continue;
    float s = mix(1.0, pose.y, w);
    vec2 q = p - pv.xy;
    q = vec2(q.x * sqrt(s), q.y / s);
    float a = -pose.x * w;
    float c = cos(a);
    float sn = sin(a);
    p = pv.xy + vec2(c * q.x - sn * q.y, sn * q.x + c * q.y);
  }
  return vec2(p.x / uCoverPx.x, 1.0 - p.y / uCoverPx.y);
}
`;
      MAIN_PATCH = `void main() {
#ifdef USE_MAP
  vec2 gcUv = gcWarp(vMapUv);
  #define vMapUv gcUv
  #define vNormalMapUv gcUv
  #define vMetalnessMapUv gcUv
  #define vRoughnessMapUv gcUv
#endif
`;
      vec4s = () => Array.from({ length: MAX_MOVERS }, () => new wi());
    }
  });

  // src/particles.js
  function createFlakeAtlas() {
    const canvas = document.createElement("canvas");
    canvas.width = CELL_PX * ATLAS_CELLS;
    canvas.height = CELL_PX;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.strokeStyle = "#ffffff";
      ctx.fillStyle = "#ffffff";
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(255,255,255,0.9)";
      ctx.shadowBlur = 3;
      const variants = [
        [0.4, [0.55, 0.78], 0.16, 0.9, 0.055],
        [0.38, [0.45], 0.2, 0.75, 0.065],
        [0.42, [0.35, 0.6, 0.82], 0.11, 1, 0.045],
        [0.34, [], 0, 0, 0.09]
      ];
      variants.forEach(([arm, at2, branch, angle, width], c2) => {
        const r2 = CELL_PX * arm;
        ctx.save();
        ctx.translate(CELL_PX * (c2 + 0.5), CELL_PX / 2);
        ctx.lineWidth = CELL_PX * width;
        for (let k2 = 0; k2 < 6; k2 += 1) {
          ctx.save();
          ctx.rotate(k2 * Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r2);
          for (const t2 of at2) {
            const b2 = CELL_PX * branch * (1 - t2 * 0.4);
            ctx.moveTo(0, -r2 * t2);
            ctx.lineTo(Math.sin(angle) * b2, -r2 * t2 - Math.cos(angle) * b2);
            ctx.moveTo(0, -r2 * t2);
            ctx.lineTo(-Math.sin(angle) * b2, -r2 * t2 - Math.cos(angle) * b2);
          }
          ctx.stroke();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, CELL_PX * width * 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }
    const tex = new Ga(canvas);
    tex.colorSpace = Ge;
    return tex;
  }
  function createGoldAtlas() {
    const canvas = document.createElement("canvas");
    canvas.width = CELL_PX * ATLAS_CELLS;
    canvas.height = CELL_PX;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      for (let c2 = 0; c2 < ATLAS_CELLS; c2 += 1) {
        const cx = CELL_PX * (c2 + 0.5);
        const cy = CELL_PX / 2;
        ctx.save();
        ctx.translate(cx, cy);
        if (c2 === 0 || c2 === 2) {
          const r2 = CELL_PX * (c2 === 0 ? 0.42 : 0.34);
          const inner = r2 * 0.22;
          const g2 = ctx.createRadialGradient(0, 0, 1, 0, 0, r2);
          g2.addColorStop(0, "rgba(255, 250, 224, 1)");
          g2.addColorStop(0.55, "rgba(245, 212, 132, 0.85)");
          g2.addColorStop(1, "rgba(235, 190, 96, 0)");
          ctx.fillStyle = g2;
          ctx.beginPath();
          for (let i2 = 0; i2 < 8; i2 += 1) {
            const rad = i2 % 2 === 0 ? r2 : inner;
            const a2 = i2 * Math.PI / 4;
            if (i2 === 0) ctx.moveTo(Math.cos(a2) * rad, Math.sin(a2) * rad);
            else ctx.lineTo(Math.cos(a2) * rad, Math.sin(a2) * rad);
          }
          ctx.closePath();
          ctx.fill();
        } else if (c2 === 1) {
          const r2 = CELL_PX * 0.34;
          const g2 = ctx.createRadialGradient(0, 0, 1, 0, 0, r2);
          g2.addColorStop(0, "rgba(255, 248, 220, 0.95)");
          g2.addColorStop(0.45, "rgba(246, 212, 136, 0.55)");
          g2.addColorStop(1, "rgba(246, 212, 136, 0)");
          ctx.fillStyle = g2;
          ctx.beginPath();
          ctx.arc(0, 0, r2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const r2 = CELL_PX * 0.32;
          ctx.fillStyle = "rgba(255, 236, 224, 0.88)";
          ctx.beginPath();
          ctx.ellipse(0, 0, r2 * 0.58, r2 * 0.92, 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
    const tex = new Ga(canvas);
    tex.colorSpace = Ge;
    return tex;
  }
  function createPetalAtlas() {
    const canvas = document.createElement("canvas");
    canvas.width = CELL_PX * ATLAS_CELLS;
    canvas.height = CELL_PX;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const tints = [
        ["rgba(255, 238, 232, 0.95)", "rgba(244, 198, 190, 0.72)"],
        ["rgba(255, 248, 226, 0.95)", "rgba(242, 208, 136, 0.72)"],
        ["rgba(255, 228, 222, 0.92)", "rgba(232, 174, 168, 0.65)"],
        ["rgba(255, 250, 238, 0.95)", "rgba(236, 212, 162, 0.68)"]
      ];
      tints.forEach(([c0, c1], c2) => {
        const cx = CELL_PX * (c2 + 0.5);
        const cy = CELL_PX / 2;
        const r2 = CELL_PX * 0.34;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(c2 * 0.4 - 0.5);
        const g2 = ctx.createRadialGradient(-r2 * 0.15, -r2 * 0.15, 2, 0, 0, r2);
        g2.addColorStop(0, c0);
        g2.addColorStop(1, c1);
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.moveTo(0, -r2 * 0.9);
        ctx.bezierCurveTo(r2 * 0.75, -r2 * 0.45, r2 * 0.68, r2 * 0.55, 0, r2 * 0.88);
        ctx.bezierCurveTo(-r2 * 0.68, r2 * 0.55, -r2 * 0.75, -r2 * 0.45, 0, -r2 * 0.9);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    }
    const tex = new Ga(canvas);
    tex.colorSpace = Ge;
    return tex;
  }
  function particleMaterial(atlas, size, color, opacity, additive) {
    const mat = new Na({
      size,
      color: color ?? 16777215,
      map: atlas,
      transparent: true,
      depthWrite: false,
      opacity: opacity ?? 0.92,
      blending: additive ? f : y
    });
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        "#include <common>\nattribute float aSize;\nattribute float aRot;\nattribute float aCell;\nvarying float vRot;\nvarying float vCell;"
      ).replace(
        "gl_PointSize = size;",
        "gl_PointSize = size * aSize;\n	vRot = aRot;\n	vCell = aCell;"
      );
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vRot;\nvarying float vCell;").replace(
        "#include <map_particle_fragment>",
        `vec2 pc = gl_PointCoord - 0.5;
float cr = cos( vRot ), sr = sin( vRot );
pc = mat2( cr, -sr, sr, cr ) * pc + 0.5;
if ( pc.x < 0.0 || pc.x > 1.0 || pc.y < 0.0 || pc.y > 1.0 ) discard;
diffuseColor *= texture2D( map, vec2( ( pc.x + vCell ) / ${ATLAS_CELLS.toFixed(1)}, 1.0 - pc.y ) );`
      );
    };
    mat.customProgramCacheKey = () => `card-particles-${additive ? "add" : "norm"}`;
    return mat;
  }
  function createCardParticles(opts) {
    const kind = opts.kind || "snow";
    const count = opts.count ?? (kind === "gold" ? 36 : 40);
    const size = opts.size ?? (kind === "gold" ? 0.14 : 0.15);
    const z2 = opts.z;
    const rise = kind === "gold";
    const pos = new Float32Array(count * 3);
    const aSize = new Float32Array(count);
    const aRot = new Float32Array(count);
    const aCell = new Float32Array(count);
    const speed = new Float32Array(count);
    const phase = new Float32Array(count);
    const spin = new Float32Array(count);
    const b2 = opts.bounds || { xMin: 0.45, xMax: 2.15, yMin: -0.9, yMax: 1.2 };
    const spanX = Math.max(0.05, b2.xMax - b2.xMin);
    const spanY = Math.max(0.05, b2.yMax - b2.yMin);
    for (let i2 = 0; i2 < count; i2 += 1) {
      pos[i2 * 3] = b2.xMin + Math.random() * spanX;
      pos[i2 * 3 + 1] = b2.yMin + Math.random() * spanY;
      pos[i2 * 3 + 2] = z2 + Math.random() * 0.08;
      const s2 = Math.random();
      aSize[i2] = 0.55 + s2 * 0.9;
      speed[i2] = (rise ? 0.05 + s2 * 0.11 : 0.13 + s2 * 0.19) * (0.85 + Math.random() * 0.3);
      aCell[i2] = Math.floor(Math.random() * ATLAS_CELLS);
      aRot[i2] = Math.random() * Math.PI * 2;
      spin[i2] = (Math.random() - 0.5) * (kind === "petals" ? 1.1 : 0.75);
      phase[i2] = Math.random() * Math.PI * 2;
    }
    const geo = new zn();
    geo.setAttribute("position", new cn(pos, 3));
    geo.setAttribute("aSize", new cn(aSize, 1));
    const rotAttr = new cn(aRot, 1);
    geo.setAttribute("aRot", rotAttr);
    geo.setAttribute("aCell", new cn(aCell, 1));
    const atlas = kind === "gold" ? createGoldAtlas() : kind === "petals" ? createPetalAtlas() : createFlakeAtlas();
    const mat = particleMaterial(
      atlas,
      size,
      opts.color,
      opts.opacity ?? (kind === "gold" ? 0.85 : 0.92),
      kind === "gold"
    );
    const points = new Ua(geo, mat);
    const posAttr = geo.getAttribute("position");
    return {
      points,
      update(dt2, elapsed, bounds, wind, motion) {
        if (motion <= 0) return;
        const w2 = bounds.xMax - bounds.xMin;
        const h2 = bounds.yMax - bounds.yMin;
        if (w2 <= 0 || h2 <= 0) return;
        for (let i2 = 0; i2 < count; i2 += 1) {
          let x2 = posAttr.getX(i2);
          let y2 = posAttr.getY(i2);
          const drift = Math.sin(elapsed * 0.8 + phase[i2]) * (kind === "petals" ? 0.12 : 0.06);
          x2 += (drift + wind.x * WIND_CARRY_X) * dt2 * motion;
          y2 += ((rise ? speed[i2] : -speed[i2]) + wind.y * WIND_CARRY_Y) * dt2 * motion;
          if (x2 < bounds.xMin) x2 += w2;
          else if (x2 > bounds.xMax) x2 -= w2;
          if (y2 < bounds.yMin) {
            y2 = bounds.yMax;
            x2 = bounds.xMin + Math.random() * w2;
          } else if (y2 > bounds.yMax) {
            y2 = bounds.yMin;
            x2 = bounds.xMin + Math.random() * w2;
          }
          posAttr.setXY(i2, x2, y2);
          aRot[i2] += spin[i2] * dt2 * motion;
        }
        posAttr.needsUpdate = true;
        rotAttr.needsUpdate = true;
      },
      dispose() {
        geo.dispose();
        mat.dispose();
        atlas.dispose();
      }
    };
  }
  var ATLAS_CELLS, CELL_PX, WIND_CARRY_X, WIND_CARRY_Y;
  var init_particles = __esm({
    "src/particles.js"() {
      init_three_module_min();
      ATLAS_CELLS = 4;
      CELL_PX = 96;
      WIND_CARRY_X = 0.2;
      WIND_CARRY_Y = 0.08;
    }
  });

  // src/slotText.js
  function slotFontFamily(font) {
    const mode = font || "hand-en";
    if (mode === "serif") return SLOT_SERIF;
    if (mode === "hand-zh") return `"HandZH", serif`;
    return SLOT_HAND;
  }
  function formatSlotParts(slot, raw) {
    const spec = SLOTS[slot];
    const text = (raw || "").trim();
    if (!text) return null;
    if (slot === "greeting") {
      if (/^(亲爱的|致|给|敬爱的)/.test(text)) {
        return { prefix: "", core: text, suffix: "" };
      }
      const core = text.replace(/^\s*dear\b\s*/i, "").replace(/[\s,，]+$/, "");
      return { prefix: spec.prefix, core, suffix: spec.suffix };
    }
    if (slot === "signature") {
      const core = text.replace(/^\s*[—–-]+\s*/, "").trimEnd();
      return { prefix: spec.prefix, core, suffix: spec.suffix };
    }
    return { prefix: "", core: text, suffix: "" };
  }
  function tokens(paragraph) {
    return paragraph.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+|\s+/g) || [];
  }
  function splitLong(word, maxEm, measure) {
    const parts = [];
    let cur = "";
    for (const ch2 of word) {
      if (cur && measure(cur + ch2) > maxEm) {
        parts.push(cur);
        cur = ch2;
      } else {
        cur += ch2;
      }
    }
    if (cur) parts.push(cur);
    return parts;
  }
  function wrapParagraph(paragraph, maxEm, measure) {
    const lines = [];
    let cur = "";
    for (const tok of tokens(paragraph)) {
      if (/^\s+$/.test(tok)) {
        if (cur) cur += tok;
        continue;
      }
      const pieces = measure(tok) > maxEm ? splitLong(tok, maxEm, measure) : [tok];
      for (const piece of pieces) {
        if (cur && measure((cur + piece).trimEnd()) > maxEm) {
          lines.push(cur.trimEnd());
          cur = piece;
        } else {
          cur += piece;
        }
      }
    }
    lines.push(cur.trimEnd());
    return lines;
  }
  function wrapText(text, maxEm, measure) {
    const lines = text.split(/\r?\n/).flatMap((p2) => wrapParagraph(p2, maxEm, measure));
    while (lines.length > 1 && lines[lines.length - 1] === "") lines.pop();
    return lines;
  }
  function linesHeight(lines, lineH) {
    let total = 0;
    for (const line of lines) {
      total += line === "" ? lineH * BLANK_LINE_RATIO : lineH;
    }
    return total;
  }
  function layoutSlotText(text, slot, { measure, faceAspect }) {
    const { box, multiline } = SLOTS[slot];
    const boxW = (box.x1 - box.x0) * faceAspect;
    const boxH = box.y1 - box.y0;
    let last = null;
    for (let scale = 1; scale >= SLOT_MIN_SCALE - 1e-9; scale -= SCALE_STEP) {
      const fontScale = Math.round(scale * 100) / 100;
      const fontH = SLOT_FONT_FRACTION[slot] * fontScale;
      const maxEm = boxW / fontH;
      const lines = multiline ? wrapText(text, maxEm, measure) : [text.replace(/\r?\n/g, " ")];
      const widest = Math.max(0, ...lines.map(measure));
      const totalH = linesHeight(lines, fontH * SLOT_LINE_HEIGHT);
      const fits = widest <= maxEm + 1e-9 && totalH <= boxH + 1e-9;
      last = { lines, fontScale, overflow: !fits };
      if (fits) return last;
    }
    return { ...last, fontScale: SLOT_MIN_SCALE };
  }
  async function loadCardFonts(card) {
    if (typeof document === "undefined" || !document.fonts) return;
    const mode = card?.font || "hand-en";
    const sample = `${card?.greeting || ""}${card?.message || ""}${card?.signature || ""}Dear ,\u2014`;
    // 先确认本页内嵌字体就绪，再绘制到 WebGL 纹理，避免系统字体回退造成字形混杂。
    const loads = [
      document.fonts.load('500 64px "CaveatHand"', sample),
      document.fonts.load('400 64px "HandZH"', sample)
    ];
    try {
      await Promise.all(loads);
    } catch {
    }
  }
  function drawManyunRightPage(canvas, card) {
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const hand = "'HandZH', serif";
    ctx.fillStyle = "#76513b"; ctx.textBaseline = "top"; ctx.font = `34px ${hand}`;
    let y = 170;
    const paragraphs = (card.message || "").split("\n\n");
    for (let p = 0; p < paragraphs.length; p++) {
      const lines = paragraphs[p].split("\n");
      for (const line of lines) {
        for (const row of wrapChineseLine(line, 18)) { ctx.fillText(row, 351, y); y += 43; }
      }
      if (p < paragraphs.length - 1) y += 24;
    }
    const finalBodyRow = wrapChineseLine(paragraphs[paragraphs.length - 1] || "", 18).at(-1) || "";
    const finalBodyWord = finalBodyRow.replace(/[，。！？；：、）》〉】』”’]+$/, "");
    const closingX = 351 + ctx.measureText(finalBodyWord).width;
    ctx.textAlign = "right"; ctx.font = `50px ${hand}`;
    const closingY = Math.min(y + 91, canvas.height * 0.84);
    ctx.fillText("想陪你", closingX, closingY);
    ctx.fillText("每一年十二个月的", closingX, closingY + 84);
    ctx.fillText("胡博淏", closingX, closingY + 168); ctx.textAlign = "left";
  }
  async function drawCardSlotsOnSheet(canvas, card) {
    if (!card) return;
    await loadCardFonts(card);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w2 = canvas.width;
    const h2 = canvas.height;
    const faceAspect = w2 / h2;
    const inkKey = card.ink && INK_COLORS[card.ink] ? card.ink : "black";
    const color = INK_COLORS[inkKey];
    const mode = card.font || "hand-en";
    const family = slotFontFamily(mode);
    const entries = [
      ["greeting", card.greeting],
      ["body", card.message],
      ["signature", card.signature]
    ];
    const REF_PX = 96;
    ctx.save();
    for (const [slot, raw] of entries) {
      const parts = formatSlotParts(slot, raw);
      if (!parts) continue;
      const fullText = parts.prefix + parts.core + parts.suffix;
      const spec = SLOTS[slot];
      const { box, align, multiline } = spec;
      ctx.font = `500 ${REF_PX}px ${family}`;
      const layout = layoutSlotText(fullText, slot, {
        measure: (line) => ctx.measureText(line).width / REF_PX,
        faceAspect
      });
      const bx = box.x0 * w2;
      const by = box.y0 * h2;
      const bw = (box.x1 - box.x0) * w2;
      const bh2 = (box.y1 - box.y0) * h2;
      const px = SLOT_FONT_FRACTION[slot] * h2 * layout.fontScale;
      const lineH = px * SLOT_LINE_HEIGHT;
      ctx.font = `500 ${px}px ${family}`;
      ctx.fillStyle = color;
      ctx.textBaseline = "middle";
      const drawInk = (str, x2, y2) => {
        if (!str) return;
        if (mode === "hand-zh") {
          ctx.strokeStyle = color;
          ctx.lineWidth = Math.max(0.6, px * 0.014);
          ctx.lineJoin = "round";
          ctx.strokeText(str, x2, y2);
        }
        ctx.fillText(str, x2, y2);
      };
      if (multiline) {
        ctx.textAlign = align;
        const x2 = align === "left" ? bx : bx + bw;
        let y2 = by;
        for (const line of layout.lines) {
          if (line === "") {
            y2 += lineH * BLANK_LINE_RATIO;
          } else {
            drawInk(line, x2, y2 + lineH * 0.5);
            y2 += lineH;
          }
        }
      } else {
        const top = by + (bh2 - lineH) / 2;
        ctx.textAlign = align;
        const x2 = align === "left" ? bx : bx + bw;
        drawInk(layout.lines[0], x2, top + lineH / 2);
      }
    }
    ctx.restore();
  }
  var SLOTS, SLOT_MIN_SCALE, SCALE_STEP, SLOT_LINE_HEIGHT, SLOT_FONT_FRACTION, INK_COLORS, SLOT_HAND, SLOT_SERIF, BLANK_LINE_RATIO;
  var init_slotText = __esm({
    "src/slotText.js"() {
      SLOTS = {
        greeting: {
          box: { x0: 0.1, y0: 0.07, x1: 0.9, y1: 0.17 },
          align: "left",
          multiline: false,
          prefix: "Dear ",
          suffix: ",",
          placeholder: "name"
        },
        body: {
          box: { x0: 0.30, y0: 0.15, x1: 0.75, y1: 0.82 },
          align: "left",
          multiline: true,
          prefix: "",
          suffix: "",
          placeholder: "Your letter"
        },
        signature: {
          box: { x0: 0.3, y0: 0.83, x1: 0.9, y1: 0.93 },
          align: "right",
          multiline: false,
          prefix: "\u2014 ",
          suffix: "",
          placeholder: "your name"
        }
      };
      SLOT_MIN_SCALE = 0.6;
      SCALE_STEP = 0.05;
      SLOT_LINE_HEIGHT = 1.27;
      SLOT_FONT_FRACTION = {
        greeting: 0.058,
        body: 0.018,
        signature: 0.03
      };
      INK_COLORS = {
        black: "#2b2623",
        brown: "#76513b",
        red: "#a8322c",
        gold: "#c9a24a"
      };
      SLOT_HAND = '"CaveatHand", "HandZH", sans-serif';
      SLOT_SERIF = 'Georgia, "Songti SC", "STSong", serif';
      BLANK_LINE_RATIO = 0.55;
    }
  });

  // src/scene.js
  var scene_exports = {};
  __export(scene_exports, {
    createScene: () => createScene
  });
  function distanceFor(size, fraction, halfFovTan) {
    return size / (fraction * 2 * halfFovTan);
  }
  function fitStage(cardW, cardH, fovDeg, aspect) {
    const tanV = Math.tan(Ys.degToRad(fovDeg / 2));
    const aspectClosed = aspect < 1 ? Math.max(aspect, MOBILE_ASPECT_FLOOR) : aspect;
    const aspectOpen = Math.max(aspect, MOBILE_ASPECT_FLOOR);
    return {
      closedZ: Math.max(
        distanceFor(cardH, FIT_HEIGHT, tanV),
        distanceFor(cardW, FIT_WIDTH_CLOSED, tanV * aspectClosed)
      ),
      openZ: Math.max(
        distanceFor(cardH, FIT_HEIGHT, tanV),
        distanceFor(cardW * 2, FIT_WIDTH_OPEN, tanV * aspectOpen)
      ),
      camYPerZ: -(DOCK_RESERVE / 2) * 2 * tanV
    };
  }
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      img.src = window.__CARD_EMBEDDED__.assets[src] || src;
    });
  }
  async function loadJSON(src) {
    const embedded = window.__CARD_EMBEDDED__.json[src];
    if (embedded) return embedded;
    const res = await fetch(src);
    if (!res.ok) throw new Error(`Failed to load ${src}: ${res.status}`);
    return res.json();
  }
  function makeTexture(source, anisotropy, isColor = true) {
    const tex = new vi(source);
    tex.colorSpace = isColor ? Ge : Ze;
    tex.anisotropy = anisotropy;
    tex.needsUpdate = true;
    return tex;
  }
  function surfaceTextures(normalImg, surfaceImg, anisotropy) {
    return {
      normal: makeTexture(normalImg, anisotropy, false),
      surface: makeTexture(surfaceImg, anisotropy, false)
    };
  }
  function putSurface(mat, s2) {
    mat.normalMap = s2.normal;
    mat.normalScale.set(1, 1);
    mat.roughnessMap = s2.surface;
    mat.metalnessMap = s2.surface;
    mat.roughness = 1;
    mat.metalness = 1;
  }
  function parseColor(value, fallback) {
    if (typeof value === "number") return value;
    if (typeof value === "string") return new $r(value).getHex();
    return fallback;
  }
  async function createScene(canvas, card) {
    if (!canvas || typeof canvas.getContext !== "function") {
      throw new Error("createScene: a canvas element is required");
    }
    const renderer = new fa2({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = l;
    renderer.toneMapping = rt;
    renderer.toneMappingExposure = 1;
    renderer.outputColorSpace = Ge;
    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const scene = new ro();
    scene.background = null;
    renderer.setClearAlpha(0);
    const pmrem = new ei2(renderer);
    const envRT = pmrem.fromScene(createRoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.25;
    scene.add(new Ic(16775672, 1.3));
    scene.add(new mc(16775926, 14734028, 0.45));
    const key = new Cc(16775408, 1.45);
    key.position.set(6.8, 4.8, 3.2);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 4;
    key.shadow.camera.bottom = -4;
    key.shadow.bias = -6e-4;
    scene.add(key);
    const keyTarget = new Rr();
    scene.add(keyTarget);
    key.target = keyTarget;
    const rim = new Cc(14477567, 0.65);
    rim.position.set(-5.5, -2, 2.8);
    scene.add(rim);
    const introRoot = new Ha();
    const outer = new Ha();
    const center = new Ha();
    center.position.x = -CARD_W / 2;
    outer.add(center);
    introRoot.add(outer);
    scene.add(introRoot);
    const lampGate = createLampGate();
    const hoverLamp = new Ac(16774885, 0, 1.9, 1.4);
    hoverLamp.position.set(CARD_W / 2, 0, 0.55);
    center.add(hoverLamp);
    const paperNormalTex = makeTexture(
      pixelsToCanvas(buildPaperNormalTile(512, 24)),
      maxAnisotropy,
      false
    );
    paperNormalTex.wrapS = pt;
    paperNormalTex.wrapT = pt;
    paperNormalTex.repeat.set(3.5, 3.5 * (CARD_H / CARD_W));
    const edge = new Al({
      color: 15130065,
      roughness: 0.9,
      metalness: 0,
      normalMap: paperNormalTex,
      normalScale: new Zs(0.8, 0.8)
    });
    const cover = new _l({
      roughness: 0.6,
      metalness: 0.55,
      normalMap: paperNormalTex,
      normalScale: new Zs(1, 1)
    });
    const insideLeft = new Al({
      roughness: 0.86,
      metalness: 0.01,
      clearcoat: 0.12,
      clearcoatRoughness: 0.88,
      normalMap: paperNormalTex,
      normalScale: new Zs(0.9, 0.9)
    });
    insideLeft.color = new $r(16777215);
    const insideRightBase = new Al({
      roughness: 0.86,
      metalness: 0.01,
      clearcoat: 0.12,
      clearcoatRoughness: 0.88,
      normalMap: paperNormalTex,
      normalScale: new Zs(0.9, 0.9)
    });
    const insideRightSheet = new Al({
      roughness: 0.82,
      metalness: 0.01,
      clearcoat: 0.16,
      clearcoatRoughness: 0.84,
      normalMap: paperNormalTex,
      normalScale: new Zs(0.7, 0.7)
    });
    const back = new _l({
      roughness: 0.88,
      metalness: 0.01,
      normalMap: paperNormalTex,
      normalScale: new Zs(0.9, 0.9)
    });
    const moverShader = installMoverShader(cover, 940, 1316);
    for (const m2 of [edge, cover, insideLeft, insideRightBase, insideRightSheet, back]) {
      lampGate.install(m2);
    }
    const rightGeo = new jn(CARD_W, CARD_H, CARD_THICKNESS, BEND_SEGMENTS, 1, 1);
    const rightMesh = new Vn(rightGeo, [edge, edge, edge, edge, insideRightBase, back]);
    rightMesh.position.set(CARD_W / 2, 0, 0);
    rightMesh.castShadow = true;
    rightMesh.receiveShadow = true;
    center.add(rightMesh);
    const sheetGeo = new jn(SHEET_W, SHEET_H, SHEET_THICKNESS, BEND_SEGMENTS, 1, 1);
    const sheetMesh = new Vn(sheetGeo, [edge, edge, edge, edge, insideRightSheet, edge]);
    sheetMesh.position.set(CARD_W / 2, 0, CARD_THICKNESS * 0.5 + 5e-3);
    sheetMesh.castShadow = true;
    sheetMesh.receiveShadow = true;
    center.add(sheetMesh);
    const frontPivot = new Ha();
    frontPivot.position.set(0, 0, CARD_THICKNESS * 0.5 + 0.026);
    center.add(frontPivot);
    const frontGeo = new jn(CARD_W, CARD_H, CARD_THICKNESS, BEND_SEGMENTS, 1, 1);
    const coverMesh = new Vn(frontGeo, [edge, edge, edge, edge, cover, insideLeft]);
    coverMesh.position.set(CARD_W / 2, 0, CARD_THICKNESS * 0.5);
    coverMesh.castShadow = true;
    coverMesh.receiveShadow = true;
    frontPivot.add(coverMesh);
    const shadowTex = makeTexture(createCardShadowTexture(), maxAnisotropy);
    const shadowMat = new en({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85
    });
    const shadowPlane = new Vn(
      new ul(CARD_W * CARD_SHADOW_PAD_X, CARD_H * CARD_SHADOW_PAD_Y),
      shadowMat
    );
    shadowPlane.position.set(CARD_SHADOW_OFFSET.x, CARD_SHADOW_OFFSET.y, CARD_SHADOW_OFFSET.z);
    outer.add(shadowPlane);
    const layout = await loadJSON("./art/layout.json");
    const coverW = layout.size && layout.size[0] || 940;
    const coverH = layout.size && layout.size[1] || 1316;
    moverShader.setSize(coverW, coverH);
    const winterEffects = layout.winterEffects !== false;
    let bakedByName = null;
    if (layout.baked !== false) {
      try {
        const manifest = await loadJSON("./art/baked/manifest.json");
        bakedByName = new Map(manifest.entries.map((e2) => [e2.name, e2]));
      } catch {
        bakedByName = null;
      }
    }
    const baked = (name) => {
      const entry = bakedByName && bakedByName.get(name);
      if (!entry) return Promise.resolve(null);
      return loadImage(`./art/baked/${entry.normal}`).then(
        (normal) => loadImage(`./art/baked/${entry.surface}`).then((surface) => ({ normal, surface }))
      );
    };
    const baseImg = await loadImage(layout.base);
    const coverReliefImgs = await baked("base");
    const itemImages = await Promise.all(
      (layout.items || []).map(async (it2) => {
        const img = await loadImage(it2.src);
        const reliefImgs = await baked(`layer-${it2.id}`);
        return { spec: it2, img, reliefImgs };
      })
    );
    let coverReliefOwned = [];
    cover.map = makeTexture(baseImg, maxAnisotropy);
    if (coverReliefImgs) {
      const s2 = surfaceTextures(coverReliefImgs.normal, coverReliefImgs.surface, maxAnisotropy);
      putSurface(cover, s2);
      cover.envMap = envRT.texture;
      cover.envMapIntensity = 0.65;
      coverReliefOwned = [s2.normal, s2.surface];
    } else {
      cover.metalness = 0.02;
      cover.roughness = 0.84;
    }
    cover.needsUpdate = true;
    const motifImg = layout.motifs && layout.motifs[0] ? await loadImage(layout.motifs[0].src) : null;
    const stickerImg = await loadImage("./art/manyun-sticker.png");
    // 内页文字（左页 MANYUN_LEFT_TEXT / 右页 drawManyunRightPage）都用内嵌的 HandZH 中文手写字体，
    // 必须先等字体解码完成再绘制到 canvas，否则浏览器会用系统设备字体回退，导致同一段话字形混杂。
    await loadCardFonts(card);
    const backLine = layout.backLine !== void 0 ? layout.backLine : winterEffects ? "Warm Wishes \xB7 Christmas Card" : card && card.title || "Warm Wishes";
    if (motifImg) {
      const first = layout.motifs[0];
      insideLeft.map = makeTexture(
        createInsideLeftCanvas(baseImg, {
          at: first.at || [0.5, 0.44],
          width: first.width ?? 0.52,
          turn: first.turn,
          crop: motifImg
        }, stickerImg, MANYUN_LEFT_TEXT, null),
        maxAnisotropy
      );
      const backMotif = layout.motifs[1] || first;
      const backMotifImg = layout.motifs[1] && layout.motifs[1].src !== first.src ? await loadImage(layout.motifs[1].src) : motifImg;
      back.map = makeTexture(
        createBackCanvas(
          baseImg,
          {
            at: backMotif.at || [0.5, 0.72],
            width: backMotif.width ?? 0.14,
            turn: backMotif.turn,
            crop: backMotifImg
          },
          backLine
        ),
        maxAnisotropy
      );
    } else {
      insideLeft.map = makeTexture(createInsideLeftCanvas(null, null, stickerImg, MANYUN_LEFT_TEXT, null), maxAnisotropy);
      back.map = makeTexture(createBackCanvas(null, null, backLine), maxAnisotropy);
    }
    insideLeft.needsUpdate = true;
    insideRightBase.map = makeTexture(createInsideRightBaseCanvas(), maxAnisotropy);
    insideRightBase.needsUpdate = true;
    back.needsUpdate = true;
    const sheetCanvas = createBlankSheetCanvas();
    drawManyunRightPage(sheetCanvas, card);
    insideRightSheet.map = makeTexture(sheetCanvas, maxAnisotropy);
    insideRightSheet.needsUpdate = true;
    const lifted = itemImages.map((item, idx) => {
      const f2 = layerFrame(item.spec.box, item.img.width, item.img.height);
      const geo = new ul(f2.w, f2.h, LIFT_SEGMENTS, 1);
      geo.translate(f2.cx, f2.cy, layerZ(item.spec.lift));
      const map = makeTexture(item.img, maxAnisotropy);
      let mat;
      const owned = [];
      if (item.reliefImgs) {
        const relief = surfaceTextures(item.reliefImgs.normal, item.reliefImgs.surface, maxAnisotropy);
        mat = new _l({
          map,
          normalMap: relief.normal,
          metalnessMap: relief.surface,
          roughnessMap: relief.surface,
          metalness: 1,
          roughness: 1,
          envMap: envRT.texture,
          envMapIntensity: 0.92,
          alphaTest: 0.5
        });
        owned.push(relief.normal, relief.surface);
      } else {
        mat = new _l({
          map,
          roughness: 0.8,
          metalness: 0,
          alphaTest: 0.5
        });
      }
      lampGate.install(mat, 1);
      const backingMat = new _l({
        map,
        color: LAYER_BACKING_TONE,
        roughness: 0.9,
        alphaTest: 0.5
      });
      owned.push(backingMat);
      const mesh = new Vn(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const backing = new Vn(geo, backingMat);
      backing.position.z = -LAYER_BACKING_DEPTH;
      backing.castShadow = true;
      mesh.add(backing);
      coverMesh.add(mesh);
      return {
        mesh,
        baseZ: item.spec.lift,
        bob: item.spec.bob || 0,
        phase: idx * 1.3,
        impulse: 0,
        geometry: geo,
        material: mat,
        texture: map,
        owned,
        bend: captureBendBuffers(geo)
      };
    });
    const liveSpec = layout.live !== void 0 ? layout.live : winterEffects ? DEFAULT_WINTER_LIVE : null;
    const liveRt = liveSpec ? createLiveRuntime(liveSpec) : null;
    if (liveSpec) {
      moverShader.setMovers(packMoverUniforms(liveSpec, liveRt));
    }
    const particleSpec = layout.particles !== void 0 ? layout.particles : winterEffects ? DEFAULT_WINTER.particles : null;
    let snowfallTex = null;
    let snowfallMat = null;
    let snowfallMesh = null;
    let cardParticles = null;
    let particleBounds = { xMin: 0.45, xMax: 2.15, yMin: -0.9, yMax: 1.2 };
    const spreadSets = [];
    const spreadHalves = [
      {
        xMin: -CARD_W * 1.12,
        xMax: CARD_W * 0.06,
        yMin: -CARD_H * 0.62,
        yMax: CARD_H * 0.62
      },
      {
        xMin: -CARD_W * 0.06,
        xMax: CARD_W * 1.12,
        yMin: -CARD_H * 0.62,
        yMax: CARD_H * 0.62
      }
    ];
    const snowRoot = new Ha();
    snowRoot.position.set(0, 0, CARD_THICKNESS + 0.42);
    const snowInner = new Ha();
    snowInner.position.x = -CARD_W / 2;
    snowRoot.add(snowInner);
    const spreadInner = new Ha();
    snowRoot.add(spreadInner);
    introRoot.add(snowRoot);
    if (particleSpec) {
      const area = particleSpec.area || [160, 120, coverW - 320, coverH - 360];
      particleBounds = {
        xMin: area[0] / coverW * CARD_W,
        xMax: (area[0] + area[2]) / coverW * CARD_W,
        yMax: (0.5 - area[1] / coverH) * CARD_H,
        yMin: (0.5 - (area[1] + area[3]) / coverH) * CARD_H
      };
      cardParticles = createCardParticles({
        kind: particleSpec.kind || "snow",
        count: particleSpec.count,
        size: particleSpec.size,
        color: particleSpec.color !== void 0 ? parseColor(particleSpec.color, 16777215) : void 0,
        opacity: particleSpec.opacity,
        z: CARD_THICKNESS + 0.04,
        bounds: particleBounds
      });
      snowInner.add(cardParticles.points);
      for (const bounds of spreadHalves) {
        const p2 = createCardParticles({
          kind: particleSpec.kind || "snow",
          count: Math.max(42, particleSpec.count * 2),
          size: particleSpec.size,
          color: particleSpec.color !== void 0 ? parseColor(particleSpec.color, 16777215) : void 0,
          opacity: particleSpec.opacity,
          z: CARD_THICKNESS + 0.06,
          bounds
        });
        p2.points.visible = false;
        spreadInner.add(p2.points);
        spreadSets.push({ p: p2, bounds });
      }
      if ((particleSpec.kind || "snow") === "snow" && winterEffects) {
        snowfallTex = makeTexture(createSnowfallCanvas(), maxAnisotropy, false);
        snowfallTex.wrapS = pt;
        snowfallTex.wrapT = pt;
        snowfallMat = new en({
          map: snowfallTex,
          transparent: true,
          opacity: 0.9,
          depthWrite: false
        });
        snowfallMesh = new Vn(
          new ul(CARD_W * 2.24, CARD_H * 1.24),
          snowfallMat
        );
        snowfallMesh.position.set(0, 0, 4e-3);
        snowfallTex.repeat.set(2.24, 1.24);
        spreadInner.add(snowfallMesh);
        snowfallMesh.visible = false;
        if (layout.cover) {
          try {
            const coverComposite = await loadImage(layout.cover);
            snowfallMat.alphaMap = makeTexture(
              createSnowMaskCanvas(coverComposite, area),
              maxAnisotropy,
              false
            );
            snowfallMat.needsUpdate = true;
          } catch {
          }
        }
      }
    }
    const glowSpec = layout.glow !== void 0 ? layout.glow : winterEffects ? DEFAULT_WINTER.glow : null;
    let glowSprite = null;
    let glowSpriteMat = null;
    let glowLight = null;
    let glowBaseIntensity = 0.65;
    let glowFlicker = true;
    if (glowSpec && Array.isArray(glowSpec.at)) {
      const glowHex = parseColor(glowSpec.color, 16765562);
      glowBaseIntensity = glowSpec.intensity ?? 0.68;
      glowFlicker = glowSpec.flicker !== false;
      glowSpriteMat = new ho({
        map: makeTexture(makeGlowCanvas(), maxAnisotropy),
        color: glowHex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: f
      });
      glowSprite = new So(glowSpriteMat);
      const gx = glowSpec.at[0] / coverW * CARD_W;
      const gy = (0.5 - glowSpec.at[1] / coverH) * CARD_H;
      glowSprite.position.set(gx, gy, CARD_THICKNESS + 0.045);
      const gs2 = (glowSpec.size ?? 0.5) * 1.05;
      glowSprite.scale.set(gs2, gs2, 1);
      frontPivot.add(glowSprite);
      glowLight = new Ac(glowHex, glowBaseIntensity, 1.45);
      glowLight.position.set(gx, gy, CARD_THICKNESS + 0.35);
      frontPivot.add(glowLight);
    }
    const twinkleLightSprites = [];
    for (const [index, lightSpec] of (layout.twinkleLights || []).entries()) {
      if (!Array.isArray(lightSpec.at)) continue;
      const lightMat = new ho({
        map: makeTexture(makeGlowCanvas(), maxAnisotropy),
        color: parseColor(lightSpec.color, 11066869),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: f
      });
      const lightSprite = new So(lightMat);
      const lx = lightSpec.at[0] / coverW * CARD_W;
      const ly = (0.5 - lightSpec.at[1] / coverH) * CARD_H;
      lightSprite.position.set(lx, ly, CARD_THICKNESS + 0.052);
      const lightSize = lightSpec.size ?? 0.085;
      lightSprite.scale.set(lightSize, lightSize, 1);
      frontPivot.add(lightSprite);
      twinkleLightSprites.push({
        sprite: lightSprite,
        material: lightMat,
        base: lightSpec.intensity ?? 0.42,
        speed: lightSpec.speed ?? 3.2,
        phase: lightSpec.phase ?? index * 1.7
      });
    }
    const reducedMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = reducedMotion ? 0 : 1;
    const hingeParams = reducedMotion ? HINGE_SPRING_REDUCED : void 0;
    const camera = new $n(CAMERA_FOV, 1, 0.1, 100);
    let stage = fitStage(CARD_W, CARD_H, CAMERA_FOV, 1);
    const raycaster = new Bu();
    const rayNdc = new Zs();
    const bends = {
      cover: captureBendBuffers(frontGeo),
      right: captureBendBuffers(rightGeo),
      sheet: captureBendBuffers(sheetGeo)
    };
    let openTarget = 0;
    let hinge = { x: 0, v: 0 };
    let layoutSpring = { x: 0, v: 0 };
    let tiltX = 0;
    let tiltY = 0;
    let orbitX = 0;
    let orbitY = 0;
    let orbitVX = 0;
    let orbitVY = 0;
    let dragging = false;
    let hoverX = 0;
    let hoverY = 0;
    let pointerOver = false;
    let lampWanted = 0;
    let wind = 0;
    const sweepWind = { x: 0, y: 0 };
    let glowFlare = 0;
    let releasedImpulse = 0;
    let greeted = false;
    let disposed = false;
    let rafId = 0;
    let elapsed = 0;
    let lastT = performance.now();
    let lastAngle = Number.NaN;
    let lastBend = Number.NaN;
    function applyTilt(x2, y2) {
      const nx = Math.min(1, Math.max(-1, Number.isFinite(x2) ? x2 : 0));
      const ny = Math.min(1, Math.max(-1, Number.isFinite(y2) ? y2 : 0));
      tiltX = ny * 0.6;
      tiltY = nx * 0.9;
    }
    function raycastCard(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      rayNdc.set(
        (clientX - rect.left) / rect.width * 2 - 1,
        -(2 * ((clientY - rect.top) / rect.height)) + 1
      );
      raycaster.setFromCamera(rayNdc, camera);
      return raycaster.intersectObjects([coverMesh, sheetMesh, rightMesh], false).length > 0;
    }
    function raycastCover(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      rayNdc.set(
        (clientX - rect.left) / rect.width * 2 - 1,
        -(2 * ((clientY - rect.top) / rect.height)) + 1
      );
      raycaster.setFromCamera(rayNdc, camera);
      const hits = raycaster.intersectObject(coverMesh, false);
      const hit = hits.find((h2) => h2.face);
      if (!hit) return null;
      return {
        point: hit.point,
        local: coverMesh.worldToLocal(hit.point.clone())
      };
    }
    function pageRectVars() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const v2 = new Ii();
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const [cx, cy] of [
        [-CARD_W / 2, CARD_H / 2],
        [CARD_W / 2, CARD_H / 2],
        [CARD_W / 2, -CARD_H / 2],
        [-CARD_W / 2, -CARD_H / 2]
      ]) {
        v2.set(cx, cy, 0);
        rightMesh.localToWorld(v2);
        v2.project(camera);
        const px = (v2.x + 1) / 2 * canvas.clientWidth;
        const py = (1 - v2.y) / 2 * canvas.clientHeight;
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minY = Math.min(minY, py);
        maxY = Math.max(maxY, py);
      }
      const style = parent.style;
      style.setProperty("--page-x", `${Math.round(minX)}px`);
      style.setProperty("--page-y", `${Math.round(minY)}px`);
      style.setProperty("--page-w", `${Math.round(maxX - minX)}px`);
      style.setProperty("--page-h", `${Math.round(maxY - minY)}px`);
    }
    function resize() {
      const parent = canvas.parentElement;
      const w2 = Math.max(
        1,
        (parent ? parent.clientWidth : 0) || canvas.clientWidth || window.innerWidth
      );
      const h2 = Math.max(
        1,
        (parent ? parent.clientHeight : 0) || canvas.clientHeight || window.innerHeight
      );
      renderer.setSize(w2, h2, false);
      camera.aspect = w2 / h2;
      stage = fitStage(CARD_W, CARD_H, CAMERA_FOV, w2 / h2);
      camera.updateProjectionMatrix();
    }
    function layoutCard(dt2) {
      const wasStill = hinge.v === 0 && layoutSpring.v === 0;
      hinge = stepHinge(hinge, openTarget * OPEN_MAX, dt2, hingeParams);
      layoutSpring = stepSpring(layoutSpring, openTarget > 0.5 ? 1 : 0, LAYOUT_SPRING, dt2);
      const angle = hinge.x;
      const progress = Ys.clamp(angle / OPEN_MAX, 0, 1);
      const bowMix = Math.sin(Math.min(Math.PI, angle / OPEN_MAX) * Math.PI);
      const bend = BOW_AMP * bowMix;
      if (wasStill && bend === 0 && lastBend === 0 && angle === lastAngle) return progress;
      lastBend = bend;
      lastAngle = angle;
      frontPivot.rotation.y = -angle;
      applyBow(frontGeo, CARD_W, bend, bends.cover);
      for (const lm of lifted) applyBow(lm.geometry, CARD_W, bend, lm.bend);
      applyBow(rightGeo, CARD_W, bend * 0.35, bends.right);
      applyBow(sheetGeo, SHEET_W, bend * 0.35, bends.sheet);
      const shade = 1 - 0.45 * bowMix;
      insideLeft.color.setRGB(1, 1, 1).multiplyScalar(shade);
      insideRightBase.color.setRGB(1, 1, 1).multiplyScalar(1 - 0.28 * (1 - shade));
      center.position.x = -CARD_W / 2 * (1 - layoutSpring.x);
      const footLeft = Math.min(0, CARD_W * Math.cos(angle));
      const footW = CARD_W - footLeft;
      shadowPlane.position.x = center.position.x + (footLeft + CARD_W) / 2 + CARD_SHADOW_OFFSET.x;
      shadowPlane.scale.set(
        (footW + CARD_W * (CARD_SHADOW_PAD_X - 1)) / (CARD_W * CARD_SHADOW_PAD_X),
        1,
        1
      );
      return progress;
    }
    function frame(now) {
      if (disposed) return;
      const dt2 = Math.min(0.05, (now - lastT) / 1e3);
      lastT = now;
      elapsed += dt2;
      if (!greeted && !reducedMotion && elapsed > 0.45 && liveSpec && liveRt) {
        greeted = true;
        if (liveSpec.greet && liveSpec.greet.length) {
          kickMovers(liveRt, liveSpec.greet, 0.75);
        }
      }
      const progress = layoutCard(dt2);
      const openFade = 1 - Math.min(1, progress * 1.4);
      if (!dragging && (orbitVX !== 0 || orbitVY !== 0)) {
        const decay = Math.exp(-COAST_DAMPING * dt2);
        const step = (1 - decay) / COAST_DAMPING;
        orbitY = Ys.clamp(
          orbitY + orbitVX * ORBIT_PER_PX.yaw * step,
          -ORBIT_LIMIT.yaw,
          ORBIT_LIMIT.yaw
        );
        orbitX = Ys.clamp(
          orbitX + orbitVY * ORBIT_PER_PX.pitch * step,
          -ORBIT_LIMIT.pitch,
          ORBIT_LIMIT.pitch
        );
        orbitVX *= decay;
        orbitVY *= decay;
        if (Math.hypot(orbitVX, orbitVY) < 5) {
          orbitVX = 0;
          orbitVY = 0;
        }
      }
      const windDecay = Math.exp(-dt2 * 4.5);
      wind *= windDecay;
      sweepWind.x *= windDecay;
      sweepWind.y *= windDecay;
      glowFlare = Math.max(0, glowFlare - dt2 * 1.25);
      const floatFactor = openFade * motion;
      const floatY = Math.sin(elapsed * 1.15) * 0.016 * floatFactor;
      const floatRotZ = Math.sin(elapsed * 0.8) * 4e-3 * floatFactor;
      const baseRotX = 0.012 * openFade;
      const baseRotY = -0.035 * openFade;
      const targetRotX = baseRotX + tiltX + orbitX + hoverY * 0.06 * openFade;
      const targetRotY = baseRotY + tiltY + orbitY + hoverX * 0.08 * openFade;
      const ease = 1 - Math.exp(-dt2 * 8);
      outer.position.y += (floatY - outer.position.y) * ease;
      outer.rotation.x += (targetRotX - outer.rotation.x) * ease;
      outer.rotation.y += (targetRotY - outer.rotation.y) * ease;
      outer.rotation.z += (floatRotZ - outer.rotation.z) * ease;
      keyTarget.position.x = Ys.lerp(
        keyTarget.position.x,
        (hoverX + orbitY * 0.4) * 1.2,
        1 - Math.exp(-dt2 * 4)
      );
      keyTarget.position.y = Ys.lerp(
        keyTarget.position.y,
        (-hoverY - orbitX * 0.4) * 0.9,
        1 - Math.exp(-dt2 * 4)
      );
      const targetLamp = pointerOver && progress < 0.4 ? lampWanted : 0;
      hoverLamp.intensity = Ys.lerp(
        hoverLamp.intensity,
        targetLamp,
        1 - Math.exp(-dt2 * 8)
      );
      const zTarget = Ys.lerp(stage.closedZ, stage.openZ, layoutSpring.x);
      camera.position.x = 0;
      camera.position.z += (zTarget - camera.position.z) * Math.min(1, dt2 * 8);
      camera.position.y = stage.camYPerZ * camera.position.z;
      if (liveRt && !reducedMotion) {
        stepLive(liveRt, dt2 * motion, wind);
        moverShader.writePose(liveRt);
      }
      if (glowLight && glowSprite && glowSpriteMat) {
        const flick = reducedMotion || !glowFlicker ? 1 : 1 + Math.sin(elapsed * 5.2) * 0.07 + Math.sin(elapsed * 13.7) * 0.04 + Math.sin(elapsed * 1.9) * 0.05;
        const flare = 1 + glowFlare * 1.6;
        glowLight.intensity = glowBaseIntensity * flick * flare * (0.15 + 0.85 * openFade);
        glowSprite.visible = progress < 0.7;
        glowSpriteMat.opacity = Math.min(1, 0.68 * flick * flare * (0.2 + 0.8 * openFade));
      }
      for (const light of twinkleLightSprites) {
        const pulse = reducedMotion ? 1 : 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(elapsed * light.speed + light.phase));
        light.sprite.visible = progress < 0.9;
        light.material.opacity = light.base * pulse * (0.3 + 0.7 * openFade);
      }
      const spreadMix = Math.min(1, Math.max(0, progress * 2.4));
      const snowBase = particleSpec ? particleSpec.opacity ?? (particleSpec.kind === "gold" ? 0.85 : 0.92) : 0.92;
      if (cardParticles) {
        cardParticles.points.visible = spreadMix < 0.995;
        cardParticles.points.material.opacity = snowBase * (1 - spreadMix * 0.9);
        cardParticles.update(dt2, elapsed, particleBounds, sweepWind, motion);
      }
      for (const s2 of spreadSets) {
        s2.p.points.visible = spreadMix > 5e-3;
        s2.p.points.material.opacity = snowBase * spreadMix;
        s2.p.update(dt2, elapsed, s2.bounds, sweepWind, motion);
      }
      if (snowfallMat && snowfallMesh && snowfallTex) {
        snowfallMat.opacity = 0.9 * spreadMix;
        snowfallMesh.visible = spreadMix > 5e-3;
        if (!reducedMotion) snowfallTex.offset.y = (snowfallTex.offset.y - dt2 * 0.02) % 1;
      }
      const impulse = releasedImpulse;
      releasedImpulse = Math.max(0, releasedImpulse - dt2 * 1.8);
      if (!reducedMotion) {
        for (const lm of lifted) {
          lm.impulse = Math.max(lm.impulse, impulse * 0.6);
          const bob = Math.sin(elapsed * 2.1 + lm.phase) * (lm.bob + lm.impulse * 0.015);
          lm.mesh.position.z = bob;
          lm.impulse = Math.max(0, lm.impulse - dt2 * 2.4);
        }
      }
      lampGate.update(hoverLamp, camera);
      renderer.render(scene, camera);
      pageRectVars();
      rafId = requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener("resize", resize);
    const resizeObserver = canvas.parentElement && typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (resizeObserver && canvas.parentElement) resizeObserver.observe(canvas.parentElement);
    const warmTarget = new Si(1, 1);
    const prevRT = renderer.getRenderTarget();
    renderer.setRenderTarget(warmTarget);
    const compiled = renderer.compileAsync(scene, camera);
    renderer.setRenderTarget(prevRT);
    await compiled;
    camera.position.set(0, stage.camYPerZ * stage.closedZ, stage.closedZ);
    rafId = requestAnimationFrame((t2) => {
      lastT = t2;
      frame(t2);
    });
    return {
      /** Envelope intro: scale + lift the real 3D card. scale 1 / y 0 = normal. */
      setIntroTransform(scale, offsetY, rotY = 0) {
        introRoot.scale.setScalar(scale);
        introRoot.position.set(0, offsetY, 0);
        introRoot.rotation.y = rotY;
        shadowPlane.visible = scale > 0.995 && Math.abs(offsetY) < 0.02;
      },
      /** CSS-pixel bounding box of the card as currently projected on screen. */
      getCardScreenRect() {
        introRoot.updateMatrixWorld(true);
        camera.updateMatrixWorld(true);
        const xs2 = [], ys2 = [];
        const w2 = canvas.clientWidth || window.innerWidth;
        const h2 = canvas.clientHeight || window.innerHeight;
        for (const x2 of [-CARD_W / 2, CARD_W / 2]) {
          for (const y2 of [-CARD_H / 2, CARD_H / 2]) {
            const v2 = new Ii(x2, y2, 0).applyMatrix4(introRoot.matrixWorld).project(camera);
            xs2.push((v2.x * 0.5 + 0.5) * w2);
            ys2.push((-v2.y * 0.5 + 0.5) * h2);
          }
        }
        const left = Math.min(...xs2), top = Math.min(...ys2);
        return { left, top, width: Math.max(...xs2) - left, height: Math.max(...ys2) - top };
      },
      /** Instantly restore the closed pose (used when returning to the sealed envelope). */
      snapClosed() {
        openTarget = 0;
        hinge = { x: 0, v: 0 };
        layoutSpring = { x: 0, v: 0 };
        orbitX = 0;
        orbitY = 0;
        orbitVX = 0;
        orbitVY = 0;
        lastAngle = Number.NaN;
        lastBend = Number.NaN;
        camera.position.set(0, stage.camYPerZ * stage.closedZ, stage.closedZ);
      },
      /** Open (true) or close (false) the cover; it hinges left, spring-driven. */
      setOpen(open) {
        const next = open ? 1 : 0;
        if (next === 1 && openTarget === 0) {
          orbitX = 0;
          orbitY = 0;
          orbitVX = 0;
          orbitVY = 0;
        }
        openTarget = next;
      },
      /** Normalized tilt, each -1..1: x yaws the card, y pitches it. */
      setTilt(x2, y2) {
        applyTilt(x2, y2);
      },
      /** Feed pointer hover + sweep velocity (px/s) for Pointer Lamp & wind. */
      setPointer(clientX, clientY, over, vxPx = 0, vyPx = 0) {
        pointerOver = Boolean(over);
        if (!pointerOver) {
          hoverX = 0;
          hoverY = 0;
          lampWanted = 0;
          return;
        }
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          hoverX = Ys.clamp((clientX - rect.left) / rect.width * 2 - 1, -1, 1);
          hoverY = Ys.clamp((clientY - rect.top) / rect.height * 2 - 1, -1, 1);
        }
        if (Number.isFinite(vxPx)) {
          wind = Ys.clamp(wind + vxPx * 11e-4, -1, 1);
          sweepWind.x = Ys.clamp(sweepWind.x + vxPx * 5e-3, -4, 4);
        }
        if (Number.isFinite(vyPx)) {
          sweepWind.y = Ys.clamp(sweepWind.y - vyPx * 5e-3, -4, 4);
        }
        const hit = raycastCover(clientX, clientY);
        if (hit) {
          const inCenter = center.worldToLocal(hit.point.clone());
          hoverLamp.position.set(inCenter.x, inCenter.y, CARD_THICKNESS + 0.52);
          lampWanted = 1.65;
        } else {
          lampWanted = 0;
        }
      },
      /** Free drag-orbit: delta pixels from drag start relative to base orbit. */
      setOrbit(rotX, rotY, isDragging = true) {
        dragging = Boolean(isDragging);
        orbitX = Ys.clamp(Number.isFinite(rotX) ? rotX : 0, -ORBIT_LIMIT.pitch, ORBIT_LIMIT.pitch);
        orbitY = Ys.clamp(Number.isFinite(rotY) ? rotY : 0, -ORBIT_LIMIT.yaw, ORBIT_LIMIT.yaw);
        if (dragging) {
          orbitVX = 0;
          orbitVY = 0;
        }
      },
      /** Return current orbit radians so the host can drag smoothly from it. */
      getOrbit() {
        return { x: orbitX, y: orbitY };
      },
      /** Release drag with pointer velocity (px/s) for inertia coasting + jiggle. */
      releaseOrbit(vxPx = 0, vyPx = 0) {
        dragging = false;
        orbitVX = Ys.clamp(Number.isFinite(vxPx) ? vxPx : 0, -1800, 1800);
        orbitVY = Ys.clamp(Number.isFinite(vyPx) ? vyPx : 0, -1800, 1800);
        releasedImpulse = Math.max(
          releasedImpulse,
          Ys.clamp(Math.hypot(orbitVX, orbitVY) / 1400, 0, 0.7)
        );
      },
      /** True when the pointer lands on the card (cover or inside pages). */
      hitCard(clientX, clientY) {
        return raycastCard(clientX, clientY);
      },
      /**
       * Test a quick tap against live cover hotspots (candle glow, bells, flowers).
       * Returns true when a hotspot handled the tap (stay closed & play reaction);
       * returns false when the host should flip the card.
       */
      tapAt(clientX, clientY) {
        if (openTarget > 0.5 || !liveSpec || !liveRt) return false;
        const hit = raycastCover(clientX, clientY);
        if (!hit) return false;
        const px = coverLocalToPx(hit.local, coverW, coverH);
        const res = resolveLiveTap(liveSpec, px.x, px.y);
        if (res.kind === "glow") {
          glowFlare = 1;
          if (liveSpec.glowKick) kickMovers(liveRt, liveSpec.glowKick, 1.15);
          releasedImpulse = Math.max(releasedImpulse, 0.45);
          return true;
        }
        if (res.kind === "tap") {
          if (res.tap.kick) kickMovers(liveRt, res.tap.kick, 1.1);
          if (res.tap.lift) releasedImpulse = Math.max(releasedImpulse, 0.55);
          return true;
        }
        return false;
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        if (resizeObserver) resizeObserver.disconnect();
        for (const lm of lifted) {
          lm.mesh.removeFromParent();
          lm.geometry.dispose();
          lm.texture.dispose();
          lm.material.dispose();
          for (const o2 of lm.owned) o2.dispose();
        }
        for (const t2 of coverReliefOwned) t2.dispose();
        frontGeo.dispose();
        rightGeo.dispose();
        sheetGeo.dispose();
        if (cardParticles) cardParticles.dispose();
        for (const s2 of spreadSets) s2.p.dispose();
        if (snowfallMesh && snowfallMat && snowfallTex) {
          snowfallMesh.geometry.dispose();
          snowfallMat.alphaMap && snowfallMat.alphaMap.dispose();
          snowfallMat.dispose();
          snowfallTex.dispose();
        }
        for (const light of twinkleLightSprites) {
          light.material.map && light.material.map.dispose();
          light.material.dispose();
        }
        if (glowSpriteMat) {
          glowSpriteMat.map && glowSpriteMat.map.dispose();
          glowSpriteMat.dispose();
        }
        if (glowLight) glowLight.dispose();
        hoverLamp.dispose();
        shadowPlane.geometry.dispose();
        shadowMat.dispose();
        for (const m2 of [edge, cover, insideLeft, insideRightBase, insideRightSheet, back]) {
          m2.dispose();
        }
        paperNormalTex.dispose();
        shadowTex.dispose();
        cover.map && cover.map.dispose();
        insideLeft.map && insideLeft.map.dispose();
        insideRightBase.map && insideRightBase.map.dispose();
        back.map && back.map.dispose();
        insideRightSheet.map && insideRightSheet.map.dispose();
        envRT.dispose();
        pmrem.dispose();
        renderer.dispose();
        outer.removeFromParent();
        const parent = canvas.parentElement;
        if (parent) {
          for (const k2 of ["--page-x", "--page-y", "--page-w", "--page-h"]) {
            parent.style.removeProperty(k2);
          }
        }
      }
    };
  }
  function pixelsToCanvas(pixels) {
    const size = Math.round(Math.sqrt(pixels.length / 4));
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.putImageData(new ImageData(pixels, size, size), 0, 0);
    return canvas;
  }
  function makeGlowCanvas() {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g2 = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2 - 4);
      g2.addColorStop(0, "rgba(255, 245, 200, 0.95)");
      g2.addColorStop(0.28, "rgba(255, 208, 110, 0.55)");
      g2.addColorStop(0.62, "rgba(255, 180, 75, 0.16)");
      g2.addColorStop(1, "rgba(255, 180, 75, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, size, size);
    }
    return canvas;
  }
  function createRoomEnvironment() {
    const envScene = new ro();
    const geometry = new jn();
    geometry.deleteAttribute("uv");
    const roomMaterial = new _l({ side: d });
    const boxMaterial = new _l();
    const mainLight = new Ac(16777215, 900, 28, 2);
    mainLight.position.set(0.418, 16.199, 0.3);
    envScene.add(mainLight);
    const room = new Vn(geometry, roomMaterial);
    room.position.set(-0.757, 13.219, 0.717);
    room.scale.set(31.713, 28.305, 28.591);
    envScene.add(room);
    const boxes = [
      [-10.906, 2.009, 1.846, 0, -0.195, 2.328, 7.905, 4.651],
      [-5.607, -0.754, -0.758, 0, 0.994, 1.97, 1.534, 3.955],
      [6.167, 0.857, 7.803, 0, 0.561, 3.927, 6.285, 3.687],
      [-2.017, 0.018, 6.124, 0, 0.333, 2.002, 4.566, 2.062],
      [2.291, -0.756, -2.621, 0, -0.286, 1.546, 1.552, 1.496],
      [-2.193, -0.369, -5.547, 0, 0.516, 3.875, 3.482, 2.982]
    ];
    for (const b2 of boxes) {
      const box = new Vn(geometry, boxMaterial);
      box.position.set(b2[0], b2[1], b2[2]);
      box.rotation.set(b2[3], b2[4], 0);
      box.scale.set(b2[5], b2[6], b2[7]);
      envScene.add(box);
    }
    const lights = [
      [-16.116, 14.37, 8.208, 0.1, 2.428, 2.739, 50],
      [-16.109, 18.021, -8.207, 0.1, 2.425, 2.751, 50],
      [14.904, 12.198, -1.832, 0.15, 4.265, 6.331, 17],
      [-0.462, 8.89, 14.52, 4.38, 5.441, 0.088, 43],
      [3.235, 11.486, -12.541, 2.5, 2, 0.1, 20],
      [0, 20, 0, 1, 0.1, 1, 100]
    ];
    for (const l2 of lights) {
      const light = new Vn(geometry, new en());
      light.material.color.setScalar(l2[6]);
      light.position.set(l2[0], l2[1], l2[2]);
      light.scale.set(l2[3], l2[4], l2[5]);
      envScene.add(light);
    }
    const softboxes = [
      [-4.2, 4.8, 13.8, 11, 8, 0.2, 16775404, 6.5],
      [3.8, 1.4, 14.2, 10, 7.5, 0.2, 16775922, 3.2]
    ];
    for (const s2 of softboxes) {
      const panel = new Vn(
        geometry,
        new en({ color: new $r(s2[6]).multiplyScalar(s2[7]) })
      );
      panel.position.set(s2[0], s2[1], s2[2]);
      panel.scale.set(s2[3], s2[4], s2[5]);
      envScene.add(panel);
    }
    return envScene;
  }
  var CAMERA_FOV, FIT_HEIGHT, FIT_WIDTH_CLOSED, FIT_WIDTH_OPEN, DOCK_RESERVE, MOBILE_ASPECT_FLOOR, LAYER_BACKING_TONE, LIFT_SEGMENTS, BOW_AMP, ORBIT_LIMIT, ORBIT_PER_PX, COAST_DAMPING, DEFAULT_WINTER;
  var init_scene = __esm({
    "src/scene.js"() {
      init_three_module_min();
      init_layout();
      init_bend();
      init_motion();
      init_surfaces();
      init_lampGate();
      init_live();
      init_particles();
      init_slotText();
      CAMERA_FOV = 30;
      FIT_HEIGHT = 0.66;
      FIT_WIDTH_CLOSED = 0.74;
      FIT_WIDTH_OPEN = 0.86;
      DOCK_RESERVE = 0.08;
      MOBILE_ASPECT_FLOOR = 0.46;
      LAYER_BACKING_TONE = new $r(0.74, 0.7, 0.64);
      LIFT_SEGMENTS = 16;
      BOW_AMP = LAYOUT_BEND_AMP;
      ORBIT_LIMIT = { yaw: 1.15, pitch: 0.6 };
      ORBIT_PER_PX = { yaw: 65e-4, pitch: 5e-3 };
      COAST_DAMPING = 5;
      DEFAULT_WINTER = {
        snowArea: [218, 140, 504, 655],
        glow: { at: [418, 640], color: "#ffd27a", size: 0.5, intensity: 0.68, flicker: true },
        particles: { kind: "snow", area: [218, 140, 504, 655], count: 40, size: 0.15 }
      };
    }
  });

  // src/app.js
  var require_app = __commonJS({
    "src/app.js"() {
      init_music();
      var $2 = (selector) => document.querySelector(selector);
      var main = $2("main");
      var stage = $2("#stage");
      var button = $2("#toggle");
      var statusLine = $2("#status");
      var reduced = matchMedia("(prefers-reduced-motion: reduce)");
      var scene;
      var music = { start() {
      } };
      var open = false;
      var ORBIT_PER_PX2 = { yaw: 65e-4, pitch: 5e-3 };
      var TAP_MOVE_PX = 7;
      var TAP_MAX_MS = 600;
      function syncToggleButton() {
        button.setAttribute("aria-label", open ? "\u5408\u4E0A\u8D3A\u5361" : "\u7FFB\u5F00\u8D3A\u5361");
        button.setAttribute("title", open ? "\u5408\u4E0A" : "\u7FFB\u5F00");
        button.setAttribute("aria-expanded", String(open));
      }
      function flip() {
        if (button.disabled) return;
        open = !open;
        main.dataset.open = String(open);
        $2("#letter").hidden = !open;
        syncToggleButton();
        scene?.setOpen(open);
        if (open) music.start();
      }
      function attachControls() {
        let down = null;
        let lastX = 0;
        let lastY = 0;
        let lastT = 0;
        let vx = 0;
        let vy = 0;
        button.addEventListener("click", flip);
        stage.addEventListener("pointerdown", (event) => {
          const onWriting = Boolean(event.target.closest(".writing"));
          if (!event.isPrimary || event.button !== 0) return;
          if (onWriting && main.dataset.renderer !== "webgl") return;
          const base = scene?.getOrbit ? scene.getOrbit() : { x: 0, y: 0 };
          down = {
            x0: event.clientX,
            y0: event.clientY,
            t0: performance.now(),
            moved: 0,
            baseX: base.x,
            baseY: base.y,
            onWriting
          };
          lastX = event.clientX;
          lastY = event.clientY;
          lastT = down.t0;
          vx = 0;
          vy = 0;
          stage.setPointerCapture(event.pointerId);
        });
        stage.addEventListener("pointermove", (event) => {
          const now = performance.now();
          const dt2 = Math.max(4e-3, (now - lastT) / 1e3);
          const dxStep = event.clientX - lastX;
          const dyStep = event.clientY - lastY;
          vx = vx * 0.4 + dxStep / dt2 * 0.6;
          vy = vy * 0.4 + dyStep / dt2 * 0.6;
          lastX = event.clientX;
          lastY = event.clientY;
          lastT = now;
          if (down) {
            down.moved = Math.max(down.moved, Math.hypot(event.clientX - down.x0, event.clientY - down.y0));
            if (!reduced.matches && down.moved >= TAP_MOVE_PX) {
              const dx = event.clientX - down.x0;
              const dy = event.clientY - down.y0;
              scene?.setOrbit(
                down.baseX + dy * ORBIT_PER_PX2.pitch,
                down.baseY + dx * ORBIT_PER_PX2.yaw,
                true
              );
            }
            if (!reduced.matches && !open) {
              scene?.setPointer(event.clientX, event.clientY, true, vx, vy);
            }
            return;
          }
          if (event.pointerType !== "mouse" || reduced.matches || open) return;
          scene?.setPointer(event.clientX, event.clientY, true, vx, vy);
        });
        stage.addEventListener("pointerup", (event) => {
          if (!down) return;
          const heldMs = performance.now() - down.t0;
          const isTap = down.moved < TAP_MOVE_PX && heldMs < TAP_MAX_MS;
          const onWriting = down.onWriting;
          down = null;
          if (isTap) {
            if (onWriting) return;
            const onCard = scene?.hitCard ? scene.hitCard(event.clientX, event.clientY) : true;
            if (onCard) flip();
          } else if (!reduced.matches) {
            scene?.releaseOrbit(vx, vy);
          }
          if (event.pointerType !== "mouse" || open) {
            scene?.setPointer(0, 0, false, 0, 0);
          }
        });
        stage.addEventListener("pointercancel", () => {
          down = null;
          scene?.releaseOrbit(0, 0);
          scene?.setPointer(0, 0, false, 0, 0);
        });
        stage.addEventListener("pointerleave", () => {
          if (!down) scene?.setPointer(0, 0, false, 0, 0);
        });
      }
      async function load() {
        statusLine.textContent = "";
        const card = window.__CARD_EMBEDDED__.card;
        for (const key of ["title", "greeting", "message", "signature"]) {
          if (typeof card?.[key] !== "string") throw new Error(`card.json\uFF1A${key} \u5FC5\u987B\u662F\u6587\u672C`);
          $2(key === "title" ? "h1" : `#${key}`).textContent = card[key];
        }
        document.title = card.title;
        if (card.credit === false) $2("#credit")?.remove();
        music = createMusic(card.music, $2("#bgm"), $2("#music-toggle"));
        window.__CARD_MUSIC__ = music;
        button.disabled = false;
        syncToggleButton();
        attachControls();
        try {
          const { createScene: createScene2 } = await Promise.resolve().then(() => (init_scene(), scene_exports));
          scene = await createScene2($2("canvas"), card);
          window.__CARD_SCENE__ = scene;
          scene.setOpen(open);
          main.dataset.renderer = "webgl";
          statusLine.textContent = "";
        } catch (error) {
          main.dataset.renderer = "flat";
          statusLine.textContent = "3D \u672A\u80FD\u8F7D\u5165\uFF0C\u5DF2\u5207\u6362\u4E3A\u5E73\u9762\u9884\u89C8\uFF0C\u4ECD\u53EF\u7FFB\u9875\u3002";
          console.warn("3D preview unavailable:", error);
        }
      }
      load().catch((error) => {
        statusLine.textContent = `\u8D3A\u5361\u52A0\u8F7D\u5931\u8D25\uFF1A${error.message}`;
        console.error("Card failed to start:", error);
      });
    }
  });
  require_app();
})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

/* ==== section ==== */

(() => {
  const main = document.querySelector('main');
  const tpl = document.getElementById('introTpl');
  const hint = document.getElementById('introHint');
  const replayBtn = document.getElementById('replayIntro');
  const orbitBtn = document.getElementById('orbitEnvelope');
  if (!main || !tpl) return;

  /* 统一轨道旋转：信封与「进入内页后的贺卡」用完全同一套模式 ——
     同一像素角速度、同一限位、同一惯性 coasting。不再另写一套线性角度映射：
     一个 orbit 弧度值同时驱动 WebGL 贺卡，并镜像成信封 DOM 的 CSS 角度。 */
  const BASE_RX = 8, BASE_RY = -6;          // 封好态基准斜置（度）
  const RAD2DEG = 180 / Math.PI;
  const ORBIT_PER_PX = { yaw: 0.0065, pitch: 0.005 };  // 与 app.js / scene.js 一致
  const TAP_MOVE_PX = 7;               // 与 app.js 相同的 tap / drag 判定阈值
  /* 同一个 orbit 值、同一套惯性；只是信封作为独立物件镜像时收敛一点幅度，
     免得随手一拖就侧立成一条线。贺卡本体仍用内页模式的完整限位。 */
  const ENV_ORBIT_GAIN = 0.72;
  let pressed = null;
  let followTimer = 0;
  const getScene = () => window.__CARD_SCENE__ || scene;

  /* 信封是一张平面纸，但与贺卡共用同一套 orbit 旋转姿态：
     同一个弧度值镜像成 CSS 角度，拖动时信封和藏在里面的贺卡一起转 */
  const syncEnvelope = (ox, oy) => {
    const rx = BASE_RX + ox * RAD2DEG * ENV_ORBIT_GAIN;
    const ry = BASE_RY + oy * RAD2DEG * ENV_ORBIT_GAIN;
    main.style.setProperty('--env-rx', rx.toFixed(2) + 'deg');
    main.style.setProperty('--env-ry', ry.toFixed(2) + 'deg');
    main.style.setProperty('--cast-dx', (ry * 0.55).toFixed(1) + 'px');
  };

  /* 松手后惯性仍在 WebGL 里 coasting；这里持续镜像到信封 DOM，
     直到状态离开 sealed（拆封后的姿态归位由时间轴接管）。 */
  function followOrbit() {
    clearTimeout(followTimer);
    const tick = () => {
      if (state !== 'sealed' || !main.querySelector('#envBackAnchor')) return;
      const sc = getScene();
      if (sc && typeof sc.getOrbit === 'function') {
        const o = sc.getOrbit();
        syncEnvelope(o.x, o.y);
      }
      followTimer = setTimeout(tick, 16);
    };
    tick();
  }

  /* 按钮轻点：走同一套 orbit + 惯性，而不是另写一套角度 */
  const nudgeOrbit = () => {
    const sc = getScene();
    if (!sc || typeof sc.getOrbit !== 'function') return;
    const o = sc.getOrbit();
    sc.setOrbit(o.x + 0.03, o.y + 0.32, false);
    if (typeof sc.releaseOrbit === 'function') sc.releaseOrbit(260, 90);
    syncEnvelope(o.x + 0.03, o.y + 0.32);
  };

  /* 信封命中区：用信封背板的实际投影矩形，3D 倾斜后依然准确 */
  const hitEnvelope = (x, y) => {
    const el = main.querySelector('#envBackAnchor');
    if (!el) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return false;
    const px = r.width * 0.02, py = r.height * 0.02;
    return x >= r.left - px && x <= r.right + px &&
           y >= r.top - py && y <= r.bottom + py;
  };

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!main.classList.contains('intro-playing') || reduced) {
    main.classList.remove('intro-playing');
    main.classList.add('intro-veil-off');
    return;
  }

  /* 真 3D 贺卡的初始姿态：缩小、略沉在信封里；结束时回到 scale 1 / y 0 */
  const S0 = 0.76;
  const Y0 = -0.42;
  /* 抽卡阶段贺卡自己往上走这么多（世界单位 ≈ 屏幕上抬 130px），
     与信封下移同时进行：贺卡从敞口里被抽出来，而不是信封一掉下去就露全 */
  const Y_UP = 0.30;
  let scene = null;
  let synced = false;
  let state = 'sealed'; // sealed -> opening -> ready -> opened -> sealed(返回)
  let generation = 0;   // 每次「返回信封」递增，用来掐断正在跑的动画时间轴
  let lastReturn = 0;
  const easeOut = (p) => 1 - Math.pow(1 - p, 3);
  const easeIn = (p) => p * p * p;
  const easeInOut = (p) =>
    p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

  const showHint = (text) => {
    if (!hint) return;
    if (text) hint.textContent = text;
    hint.classList.add('show');
  };
  const hideHint = () => hint && hint.classList.remove('show');

  /* 音乐必须在「第一次点击」这个用户手势里同步发起，浏览器才允许播放 */
  function startMusicNow() {
    try {
      const m = window.__CARD_MUSIC__;
      if (m && typeof m.start === 'function') m.start();
    } catch (e) { /* 没有音源时静默跳过 */ }
  }

  function waitScene() {
    return new Promise((resolve) => {
      const deadline = performance.now() + 15000;
      const tick = () => {
        if (window.__CARD_SCENE__) return setTimeout(() => resolve(true), 50);
        if (main.dataset.renderer === 'flat' || performance.now() > deadline)
          return resolve(false);
        setTimeout(tick, 60);
      };
      tick();
    });
  }

  /* 把信封精确对齐到「此刻 3D 贺卡在屏幕上的投影」，做到和贺纸一样大 */
  function syncEnvelopeSize() {
    scene = window.__CARD_SCENE__;
    if (!scene || typeof scene.setIntroTransform !== 'function') return false;
    scene.setIntroTransform(S0, Y0);
    const r = scene.getCardScreenRect();
    if (!r || r.width < 40 || r.height < 40) return false;
    const w = r.width * 1.04, h = r.height * 1.04;
    main.style.setProperty('--env-w', w.toFixed(1) + 'px');
    main.style.setProperty('--env-h', h.toFixed(1) + 'px');
    main.style.setProperty('--env-x', (r.left + r.width / 2).toFixed(1) + 'px');
    main.style.setProperty('--env-y', (r.top + r.height / 2).toFixed(1) + 'px');
    main.style.setProperty('--wax-sz',
      Math.max(46, Math.min(104, w * 0.235)).toFixed(1) + 'px');
    synced = true;
    // 此刻贺卡已缩到信封大小、信封也已对齐，才允许 3D 画布露面
    main.classList.add('intro-card-ready');
    return true;
  }

  /* 相机在合上贺卡后需要一点时间回到闭合取景，返回后复测几次尺寸 */
  function scheduleResync() {
    [150, 600, 1100, 1800, 2600].forEach((ms) => setTimeout(() => {
      if (state === 'sealed' && window.__CARD_SCENE__) syncEnvelopeSize();
    }, ms));
  }

  const LAYERS = ['#envCast', '#envBack', '#envFront', '#envTop'];

  /* 正常 WebGL 路径下 HTML 里不再放平面预览图元素（避免文件刚打开时
     图片未解码先闪出一个小方框、放大后又消失）。仅当 3D 不可用、需要平面
     降级显示时，才从内嵌卡片数据里把封面装回去。 */
  function restoreFlatProof() {
    if (main.querySelector('.proof')) return;
    try {
      const d = JSON.parse(document.getElementById('embedded-card').textContent);
      const data = d.assets['./art/cover.webp'].data;
      const img = document.createElement('img');
      img.className = 'proof';
      img.alt = '纸雕贺卡封面';
      img.draggable = false;
      img.src = 'data:image/webp;base64,' + data;
      const stage = main.querySelector('.stage');
      if (stage) stage.insertBefore(img, stage.firstChild);
    } catch (e) { /* 内嵌数据缺失时保持空白 */ }
  }

  /* 回到「点击屏幕之前」：封好的信封、提示语、缩到信封大小的贺卡 */
  function setup() {
    generation++;
    LAYERS.forEach((id) => {
      const old = main.querySelector(id);
      if (old) old.remove();
    });
    main.appendChild(tpl.content.cloneNode(true));
    main.classList.add('intro-playing');
    main.classList.remove('intro-card-ready');
    main.classList.remove('intro-returnable'); // 封好态不显示返回按钮，保持只有信封
    main.classList.remove('intro-flap-behind');// 封好态上襟回到贺卡前面
    main.classList.remove('intro-card-in-front');// 封好态信封重新盖住藏在里面的贺卡
    main.classList.remove('intro-veil-off');   // 重新盖住画布，回到「只有信封」
    main.style.removeProperty('--env-rx');     // 回到封好态基准姿态
    main.style.removeProperty('--env-ry');
    main.style.removeProperty('--cast-dx');
    pressed = null;
    followOrbit();          // 重启「orbit → 信封 DOM」镜像，惯性也能带动信封
    hideHint();
  }

  function fallback() {
    generation++;
    main.classList.add('intro-card-ready');
    main.classList.add('intro-returnable');
    main.classList.add('intro-veil-off');
    main.classList.remove('intro-flap-behind');
    main.classList.remove('intro-card-in-front');
    LAYERS.forEach((id) => {
      const el = main.querySelector(id);
      if (el) el.remove();
    });
    main.classList.remove('intro-playing');
    hideHint();
    state = 'opened';
    if (scene) scene.setIntroTransform(1, 0);
    if (main.dataset.renderer !== 'webgl') restoreFlatProof();
  }

  /* 自写时间轴：定时器驱动（软渲染下 rAF 帧率太低）；返回时按 generation 掐断 */
  function track(delay, dur, fn, ease) {
    const gen = generation;
    return new Promise((resolve) => {
      const start = performance.now() + delay;
      const step = () => {
        if (gen !== generation) return resolve();
        const now = performance.now();
        if (now < start) return setTimeout(step, 16);
        if (gen !== generation) return resolve();
        const p = Math.min(1, (now - start) / dur);
        fn(ease ? ease(p) : p, p);
        if (p < 1) setTimeout(step, 16);
        else resolve();
      };
      step();
    });
  }

  async function playOpening() {
    const gen = generation;
    const ok = await waitScene();
    if (gen !== generation) return;
    if (!ok) return fallback();
    // 每次拆封都按当前相机重新量一次（返回后相机可能还在回位）
    if (!syncEnvelopeSize()) return fallback();
    if (gen !== generation) return;
    // 此刻场景与贴图早已就绪；在用户手势里揭开遮罩，露出真 3D 贺卡
    main.classList.add('intro-veil-off');
    hideHint();

    const q = (s) => main.querySelector(s);
    const envLayers = ['#envBack', '#envFront', '#envTop'].map((id) => q(id));
    let zoomHidden = false;
    let cardInFront = false;
    const envCast = q('#envCast');
    const backAnchor = q('#envBackAnchor');
    const frontAnchor = q('#envFrontAnchor');
    const topAnchor = q('#envTopAnchor');
    const wax = q('#waxDrop');
    const waxString = q('#waxString');
    const flapTop = q('#flapTop');
    const flapFront = q('#flapFront');
    const flapBack = q('#flapBack');
    if (!backAnchor || !frontAnchor || !topAnchor || !wax) return fallback();
    const fromSc = getScene();
    const from = fromSc && typeof fromSc.getOrbit === 'function'
      ? fromSc.getOrbit() : { x: 0, y: 0 };

    /* 信封下移到「顶边完全越过贺卡最下面」才算脱离。在这之前四片襟
       始终保持不透明，脱离之后才开始渐渐淡出，不会刚一动就消失。 */
    const envCss = getComputedStyle(main);
    const envH = parseFloat(envCss.getPropertyValue('--env-h')) || 520;
    const cardH = envH / 1.04;                       // 信封比贺卡投影大 4%
    const clearDist = envH / 2 + cardH / 2 + envH * 0.16;  // 完全脱离后再多走 16%，三个角先完整露出来
    const totalDist = 1.15 * window.innerHeight;    // 与 translateY(115vh) 对应
    const releaseE = Math.max(0.15, Math.min(0.86, clearDist / totalDist));

    await Promise.all([
      /* 0. 若用户先把信封转着玩过，拆封前用同一套 orbit 平滑归零 */
      track(0, 520, (e) => {
        const ox = from.x * (1 - e), oy = from.y * (1 - e);
        const sc = getScene();
        if (sc && typeof sc.setOrbit === 'function') sc.setOrbit(ox, oy, true);
        syncEnvelope(ox, oy);
        if (e >= 1 && sc && typeof sc.setOrbit === 'function') sc.setOrbit(0, 0, false);
      }, easeOut),

      /* 1. 封蜡：翘起后立刻揭离纸面、快速飞出并淡出，
            不在信封那一角留下半透明圆影或投影 */
      track(0, 700, (e, p) => {
        if (p < 0.24) {
          const k = p / 0.24;
          wax.style.transform =
            `translate(${-3 * k}px, ${-7 * k}px) ` +
            `scale(${1 + 0.07 * k}) rotate(${-5 * k}deg)`;
          wax.style.opacity = '1';
        } else {
          const k = (p - 0.24) / 0.76;
          const fly = easeOut(k);   // 一揭起就快速离开纸面（含 Z 方向抬起）
          wax.style.transform =
            `translate(${(-3 + 210 * fly).toFixed(1)}px, ${(-7 + 250 * fly).toFixed(1)}px) ` +
            `scale(${(1.07 - 0.22 * k).toFixed(3)}) rotate(${(-5 - 24 * k).toFixed(1)}deg)`;
          // 约 0.4s 就完全消失，早于上襟翻开
          wax.style.opacity = String(Math.max(0, 1 - k * 2.4));
        }
      }),

      /* 2. 粘性拉丝：拉长 → 绷细 → 断干净，信封上不留圆影 */
      track(120, 420, (e, p) => {
        const h = p < 0.55 ? 14 + 78 * (p / 0.55) : 92 - 18 * ((p - 0.55) / 0.45);
        waxString.style.height = h.toFixed(1) + 'px';
        waxString.style.width = (2.4 - 1.5 * p).toFixed(2) + 'px';
        waxString.style.opacity = String(p < 0.16 ? p / 0.16 :
          p < 0.72 ? 0.9 : Math.max(0, 0.9 * (1 - (p - 0.72) / 0.28)));
      }),

      /* 3. 上面折叠下来的那个角「往上翻开」：绕信封顶边 3D 翻起后停住，
            露出巧克力内里和装在里面的贺卡；随后随信封一起从下方移开。
            翻过侧立点时把这一角放到贺卡图层后面，让贺卡完整压在它前面 */
      track(640, 900, (e) => {
        // 从基础折角 7deg 起翻，到 -180deg 时巧克力色背面正朝人
        flapTop.style.transform =
          `rotateX(${(-180 * e).toFixed(2)}deg)`;
        // 在襟侧立的瞬间硬切正反面，翻起后朝人的是巧克力色纸背
        flapFront.style.opacity = String(e < 0.5 ? 1 : 0);
        flapBack.style.opacity = String(e < 0.5 ? 0 : 1);
        // 只有上角退到贺卡后面；下/左/右三片襟仍留在贺卡前面，
        // 所以上角展开后贺卡不会一下子全露出来，仍旧被这三片襟挡着
        if (e >= 0.5) main.classList.add('intro-flap-behind');
      }, easeInOut),

      /* 4a. 翻开后先静止一拍让贺卡「在其中显露」，然后只向外冒一点点、轻微转正。
             关键：信封还在屏幕里时 scale 恒为 S0，贺卡一直保持信封大小 */
      track(1720, 1000, (e, p) => {
        // 贺卡往上、信封往下：两者反向同时运动，贺卡从三片襟后面逐渐抽出来。
        // 这段时间贺卡尺寸恒为 S0，一直保持信封大小
        scene.setIntroTransform(
          S0,
          Y0 + (Y_UP - Y0) * p,
          -0.06 * Math.sin(Math.PI * p),
        );
        // 信封这张平面纸跟着贺卡一起从斜置转正
        main.style.setProperty('--env-rx', (8 - 8 * p).toFixed(2) + 'deg');
        main.style.setProperty('--env-ry',
          (-6 + 6 * p + 3 * Math.sin(Math.PI * p)).toFixed(2) + 'deg');
      }, easeInOut),

      /* 5. 与抽卡同时：拆开的信封（含已翻开的上襟）整片向下移出。
            四片襟在「顶边还没越过贺卡最下面」之前完全不透明，
            等真正脱离贺卡下缘、从贺卡下方露出来之后才开始渐渐淡出。 */
      track(1720, 1000, (e) => {
        const t = `translate(-50%, -50%) translateY(${(115 * e).toFixed(2)}vh) ` +
                  `rotateX(var(--env-rx)) rotateY(var(--env-ry))`;
        frontAnchor.style.transform = t;
        backAnchor.style.transform = t;
        topAnchor.style.transform = t;   // 上襟随信封一起下移，不单独向上飞走
        if (envCast) {
          envCast.style.transform =
            `translate(calc(-50% + var(--cast-dx, 0px)), -50%) ` +
            `translateY(${(115 * e).toFixed(2)}vh) rotate(-1.2deg)`;
        }
        // e 就是「已走位移 / 总位移」：没到 releaseE 一直保持 1，
        // 之后用一条前段很缓的曲线淡出，避免一下子消失
        const fade = e <= releaseE ? 1 : Math.max(0, 1 - Math.pow(
          (e - releaseE) / (1 - releaseE), 1.8));
        // 三片襟已经完全滑到贺卡下方、不再重叠，这时才把贺卡放到信封前面；
        // 抽卡全程三片襟都在贺卡前面，贺卡是被「抽」出来的，不是瞬间露全
        if (e >= releaseE && !cardInFront) {
          cardInFront = true;
          main.classList.add('intro-card-in-front');
        }
        envLayers.concat(envCast ? [envCast] : []).forEach((el) => {
          if (!el) return;
          el.style.opacity = String(el === envCast ? fade * 0.92 : fade);
          if (fade <= 0) el.style.visibility = 'hidden';
        });
      }, easeInOut),

      /* 4b. 信封已完全离开屏幕，贺卡这才从信封大小放大到正常尺寸并升回原位 */
      track(2720, 950, (e) => {
        // 放大开始时信封位移已达 115vh、早就出屏，直接从 DOM 摘掉；
        // 不再强行把可能还在半透明的襟设成 0，渐隐得以完整播完
        if (!zoomHidden) {
          zoomHidden = true;
          envLayers.concat(envCast ? [envCast] : []).forEach((el) => {
            if (el && el.parentNode) el.parentNode.removeChild(el);
          });
        }
        scene.setIntroTransform(
          S0 + (1 - S0) * e,
          Y_UP * (1 - e),
          -0.06 * (1 - e) * Math.sin(Math.PI * e * 0.5),
        );
      }, easeOut),
    ]);

    if (gen !== generation) return;   // 动画途中点了「返回信封」
    if (scene) scene.setIntroTransform(1, 0);
    LAYERS.forEach((id) => {
      const el = main.querySelector(id);
      if (el) el.remove();
    });
    state = 'ready';
    showHint('再轻点 查看HBH的来信');
  }

  const onReturnButton = (e) =>
    Boolean(replayBtn && e.target &&
      (e.target === replayBtn || replayBtn.contains(e.target)));
  const onOrbitButton = (e) =>
    Boolean(orbitBtn && e.target &&
      (e.target === orbitBtn || orbitBtn.contains(e.target)));
  const swallow = (e) => { e.stopImmediatePropagation(); e.preventDefault(); };

  /* 与「进入内页后」完全一致的拖拽轨道：dy→pitch、dx→yaw、松手带惯性。
     修复点：ready（拆完信封、还没翻开内页）现在也能拖动旋转贺卡；
     sealed 阶段则由同一 orbit 值同时驱动信封 DOM，两者姿态始终一致。 */
  function onPointerDown(e) {
    if (onReturnButton(e)) {
      // 直接处理，避免按钮在 setup() 里被隐藏后丢掉后续的 click
      e.preventDefault();
      returnToEnvelope().catch(() => fallback());
      return;
    }
    if (state === 'opened') return;      // 内页阶段交回 app.js 原生接管
    swallow(e);
    const onOrbit = onOrbitButton(e);
    const sc = getScene();
    const base = sc && typeof sc.getOrbit === 'function'
      ? sc.getOrbit() : { x: 0, y: 0 };
    const now = performance.now();
    pressed = {
      x0: e.clientX, y0: e.clientY, t0: now,
      lastX: e.clientX, lastY: e.clientY, lastT: now,
      vx: 0, vy: 0, moved: false,
      state, onOrbit,
      inside: state === 'sealed' && !onOrbit && hitEnvelope(e.clientX, e.clientY),
      baseX: base.x, baseY: base.y,
    };
  }

  function onPointerMove(e) {
    const d = pressed;
    if (!d) return;
    swallow(e);
    // 与 app.js 相同的速度采样（px/s，指数平滑），用于松手惯性
    const now = performance.now();
    const dt = Math.max(0.004, (now - d.lastT) / 1000);
    d.vx = d.vx * 0.4 + ((e.clientX - d.lastX) / dt) * 0.6;
    d.vy = d.vy * 0.4 + ((e.clientY - d.lastY) / dt) * 0.6;
    d.lastX = e.clientX; d.lastY = e.clientY; d.lastT = now;

    const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
    if (Math.hypot(dx, dy) >= TAP_MOVE_PX) d.moved = true;
    if (!d.moved) return;
    const sc = getScene();
    if (!sc || typeof sc.setOrbit !== 'function') return;
    sc.setOrbit(
      d.baseX + dy * ORBIT_PER_PX.pitch,
      d.baseY + dx * ORBIT_PER_PX.yaw,
      true,
    );
    if (typeof sc.setPointer === 'function') {
      sc.setPointer(e.clientX, e.clientY, true, d.vx, d.vy);
    }
    // 信封层还在时镜像同一 orbit；ready 阶段信封已移除，只转 3D 贺卡
    if (d.state === 'sealed') {
      const o = sc.getOrbit();
      syncEnvelope(o.x, o.y);
    }
  }

  function finishOpen() {
    state = 'opening';
    main.classList.add('intro-returnable');   // 旋转按钮随之隐藏
    hideHint();
    startMusicNow();          // 必须留在这个用户手势的同步调用栈里
    playOpening().catch(() => fallback());
  }

  function onPointerUp(e) {
    const d = pressed;
    pressed = null;
    if (!d) {
      if (state !== 'opened') swallow(e);
      return;
    }
    swallow(e);
    const sc = getScene();
    if (d.moved) {
      // 松手交给引擎做惯性 coasting + 轻微 jiggle，与内页旋转一致
      if (sc && typeof sc.releaseOrbit === 'function') {
        sc.releaseOrbit(d.vx, d.vy);
        if (typeof sc.setPointer === 'function') sc.setPointer(0, 0, false, 0, 0);
      }
      return;                 // 拖动过：只旋转，不触发任何点击
    }
    if (d.onOrbit) {          // 点一下旋转按钮：轻转一点，不拆封
      nudgeOrbit();
      return;
    }
    if (d.state === 'sealed') {
      if (!d.inside) return;  // 信封外的单击不再拆封
      finishOpen();
    } else if (d.state === 'ready') {
      // 展开时让引擎把 orbit 缓动归正，内页才正对读者；归正后仍可继续自由旋转
      state = 'opened';
      hideHint();
      main.classList.remove('intro-playing');
      const toggle = document.getElementById('toggle');
      if (toggle && !toggle.disabled) toggle.click();
    }
  }

  function blockRest(e) {
    if (onReturnButton(e)) return;   // 放行返回按钮
    if (state === 'opened') return;
    swallow(e);
  }

  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('pointermove', onPointerMove, true);
  document.addEventListener('pointerup', onPointerUp, true);
  document.addEventListener('pointercancel', (e) => {
    const d = pressed;
    pressed = null;
    const sc = getScene();
    if (d && sc && typeof sc.releaseOrbit === 'function') sc.releaseOrbit(0, 0);
    if (state !== 'opened') swallow(e);
  }, true);
  ['click', 'touchstart'].forEach((t) =>
    document.addEventListener(t, blockRest, true));

  /* 返回「点击屏幕之前」：封蜡回到中心、四襟合拢、贺卡收回信封大小 */
  async function returnToEnvelope() {
    const now = performance.now();
    if (now - lastReturn < 400 || state === 'sealed') return;
    lastReturn = now;
    // 先合上已翻开的贺卡（此时 state 还不是 sealed，事件不会被拦）
    if (main.dataset.open === 'true') {
      const toggle = document.getElementById('toggle');
      if (toggle && !toggle.disabled) toggle.click();
    }
    // 不等弹簧慢慢回位：把铰链、相机、粒子一次性复位，返回后画面立即干净
    const sc = window.__CARD_SCENE__;
    if (sc && typeof sc.snapClosed === 'function') sc.snapClosed();
    state = 'sealed';
    synced = false;
    setup();                       // generation++，掐断旧时间轴
    const ok = await waitScene();
    if (state !== 'sealed') return;
    if (!ok) return fallback();
    syncEnvelopeSize();
    scheduleResync();
    showHint('轻点画面拆开来自HBH的贺卡');
  }

  if (orbitBtn) {
    orbitBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nudgeOrbit();
      }
    });
  }

  if (replayBtn) {
    // 鼠标已在 pointerdown 处理；这里只接键盘等合成 click，避免重复
    replayBtn.addEventListener('click', (e) => {
      if (e.detail === 0) returnToEnvelope();
    });
    replayBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        returnToEnvelope();
      }
    });
  }

  /* 开场信封先立住；场景就绪后把尺寸对齐到真实贺卡投影 */
  setup();
  (async () => {
    const gen = generation;
    const ok = await waitScene();
    if (gen !== generation) return;
    if (!ok) return fallback();
    if (state === 'sealed') {
      syncEnvelopeSize();
      scheduleResync();
      showHint('轻点画面拆开来自HBH的贺卡');
    }
  })().catch(() => fallback());
})();

/* ==== section ==== */

/* 歌词放送：严格按给定 LRC 时间轴与内嵌音频 currentTime 同步，逐句渐隐渐显。
   每句 = 原文（英文/韩文）+ 中文翻译；重复句沿用前文已给译文。
   两种手写体都内嵌在文件里，file:// 下无需联网；歌曲循环时歌词自然从头再来。 */
(() => {
  const audio = document.getElementById('bgm');
  const box = document.getElementById('lyrics');
  if (!audio || !box) return;

  // [秒, 原文, 中文翻译]
  const L = [[6.3,"In this moment","在这一刻"],[10.0,"I see you","我眼里 映着你"],[13.5,"It always comes around","总是能够如期发生"],[15.4,"As I believed","正如我所坚信那般"],[20.0,"When the rain stops","当雨淅淅沥沥之时"],[23.0,"You shine on me","是你 照耀着我"],[27.0,"Your light's the only thing","你的光 便是唯一"],[29.0,"that keeps the cold out","能够为我驱逐寒冷"],[33.0,"Moon in the summer night","夏夜中的皎月"],[36.8,"Whispering of the stars","星星们的喃喃低语"],[39.6,"They're singing like Christmas trees for us","它们犹如圣诞树般 为你我欢声歌唱"],[47.0,"So I'll tell you","我还会告诉你"],[49.0,"A Million tiny things that","那成千上万件 微不足道的"],[53.0,"You have never known","你未曾知晓的事情"],[57.0,"It all gets tangled up inside","纠结缠绕于我心中"],[61.0,"And I'll tell you","我还会告诉你"],[63.0,"A Million little reasons","那数不尽 毫不起眼的理由"],[66.0,"I'm falling for your eyes","我正沦陷于你的双眸中"],[70.0,"I just want to be where you are","我只是渴望 与你身处同一个地方"],[76.0,"It's such a strange thing to do","这实在是件怪事"],[79.2,"Sometimes I don't understand you","有的时候 我根本不懂你"],[82.8,"But It always brings me back","但这也总是会令我重回"],[87.2,"To where you are","有你在的地方"],[105.2,"혹시 아니","或许 你知道吧"],[109.2,"너에겐 나만 아는 모습이 있어","关于你 存在着只有我一人知晓的模样"],[118.4,"한여름밤 오는 첫눈같이","就像仲夏夜里 飘落而至的初雪一般"],[124.8,"믿기지 않는 기적 같은 놀라운 순간 넌","你便是这如同难以置信的奇迹般 令人惊叹的瞬间"],[134.4,"언젠가 또","终有一日"],[137.6,"불어온 바람에","纵使我再次于这吹拂而来的风中"],[140.8,"마음이 날아다녀도","心绪纷飞"],[146.0,"기다릴게","也会一直等着你"],[150.0,"So I'll tell you","我会告诉你"],[152.4,"A Million tiny things that","那成千上万件 微不足道的"],[156.0,"You have never known","你未曾知晓的事情"],[160.0,"It all gets tangled up inside","纠结缠绕于我心中"],[164.0,"And I'll tell you","我还会告诉你"],[166.0,"A Million little reasons","那数不尽 毫不起眼的理由"],[169.2,"I'm falling for your eyes","我正沦陷于你的双眸中"],[173.0,"I just want to be where you are","我只是渴望 与你身处同一个地方"],[178.0,"Tell you","让你知道"],[180.0,"A Million tiny things that","那成千上万件 微不足道的"],[183.0,"You have never known","你未曾知晓的事情"],[187.0,"It all gets tangled up inside","纠结缠绕于我心中"],[192.0,"Tell you","让你知道"],[194.0,"A Million little reasons","那数不尽 毫不起眼的理由"],[197.0,"I'm falling for your eyes","我正沦陷于你的双眸中"],[201.0,"I just want to be where you are","我只是渴望 与你身处同一个地方"]];
  /* FIN/FOUT：句首渐显、句尾渐隐；GAP 以上的间隔视为间奏，唱完即留白，
     短间隔则一直唱到下一句开口，两句自然交接——不再有固定秒数截断。
     逐词渐显不再用固定 0.6s 抢完：按这一句自己的演唱时长铺开，
     唱到哪儿亮到哪儿，直到接近句尾才补满，最后一小段整句停留再淡出。 */
  const FIN = 0.70, FOUT = 0.60, GAP = 8.5, SING = 5.0, REVEAL_PART = 0.88, TAIL = 209.85;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp01 = (v) => v < 0 ? 0 : (v > 1 ? 1 : v);
  const isKo = (t) => /[\uAC00-\uD7AF\u1100-\u11FF]/.test(t);

  const lines = L.map(([t0, src, zh], i) => {
    const next = i + 1 < L.length ? L[i + 1][0] : TAIL;
    const end = (next - t0 > GAP) ? Math.min(t0 + SING, TAIL) : next - 0.10;
    const el = document.createElement('div');
    el.className = 'lyric-line' + (isKo(src) ? ' ko' : '');
    const a = document.createElement('span');
    a.className = 'lyric-src'; a.textContent = src;
    const b = document.createElement('span');
    b.className = 'lyric-zh'; b.textContent = zh;
    el.appendChild(a); el.appendChild(b);
    box.appendChild(el);
    return { t0, end, span: end - t0, src, zh, el, last: -1, lastR: -1 };
  });

  function frame() {
    const t = audio.currentTime;
    for (const line of lines) {
      let a = Math.min(clamp01((t - line.t0) / FIN), clamp01((line.end - t) / FOUT));
      // 静音/暂停时歌词一并淡出，画面不留下半句字
      if (audio.paused || audio.muted) a = 0;
      // 逐词渐显：按这句的演唱时长铺满，缓出曲线让开口有字、尾段仍在慢慢补，
      // 单调不回缩；句尾淡出时字已基本补全，不会边亮边消失
      const p = clamp01((t - line.t0) / Math.max(line.span * REVEAL_PART, 0.6));
      const r = 1 - Math.pow(1 - p, 1.5);
      const da = Math.abs(a - line.last), dr = Math.abs(r - line.lastR);
      if (da < 0.004 && dr < 0.006) continue;
      if (da >= 0.004) {
        line.last = a;
        line.el.style.opacity = a.toFixed(3);
        if (!reduced) line.el.style.transform = 'translateY(' + ((1 - a) * 10).toFixed(1) + 'px)';
      }
      if (dr >= 0.006) {
        line.lastR = r;
        line.el.style.setProperty('--reveal', (r * 100).toFixed(1) + '%');
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();