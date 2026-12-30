/**
 * ============================================================================
 * PURE-JS QR CODE SVG GENERATOR (ISO/IEC 18004, Byte Mode, EC Level M)
 * Tanpa CDN/library eksternal — 100% offline & selalu tajam dalam format SVG.
 * Mendukung teks/URL hingga ~154 byte (Versi 1 sampai Versi 8).
 * ============================================================================
 */

window.WeddingQR = (function () {
  // GF(256) exp/log tables with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x = (x << 1) ^ (x & 0x80 ? 0x11d : 0);
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return Array.from(res.slice(data.length));
  }

  // Version specs for EC Level M: [totalDataCodewords, ecPerBlock, blocksG1, dataG1, blocksG2, dataG2, alignCenters]
  const VERSION_SPECS = {
    1:  { data: 16,  ec: 10, b1: 1, d1: 16, b2: 0, d2: 0, align: [] },
    2:  { data: 28,  ec: 16, b1: 1, d1: 28, b2: 0, d2: 0, align: [6, 18] },
    3:  { data: 44,  ec: 26, b1: 1, d1: 44, b2: 0, d2: 0, align: [6, 22] },
    4:  { data: 64,  ec: 18, b1: 2, d1: 32, b2: 0, d2: 0, align: [6, 26] },
    5:  { data: 86,  ec: 24, b1: 2, d1: 43, b2: 0, d2: 0, align: [6, 30] },
    6:  { data: 108, ec: 16, b1: 4, d1: 27, b2: 0, d2: 0, align: [6, 34] },
    7:  { data: 124, ec: 18, b1: 4, d1: 31, b2: 0, d2: 0, align: [6, 22, 38] },
    8:  { data: 154, ec: 22, b1: 2, d1: 38, b2: 2, d2: 39, align: [6, 24, 42] }
  };

  function utf8Bytes(str) {
    return Array.from(new TextEncoder().encode(str));
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 8; v++) {
      const cap = VERSION_SPECS[v].data - 2; // mode(4) + count(8) + terminator(4) = 16 bits
      if (byteLen <= cap) return v;
    }
    return 8;
  }

  function encodeData(bytes, version) {
    const spec = VERSION_SPECS[version];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    const maxBytes = spec.data - 2;
    const clipped = bytes.slice(0, maxBytes);
    pushBits(0b0100, 4); // Byte mode
    pushBits(clipped.length, 8);
    clipped.forEach((b) => pushBits(b, 8));

    const totalBits = spec.data * 8;
    pushBits(0, Math.min(4, totalBits - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let cw = 0;
      for (let j = 0; j < 8; j++) cw = (cw << 1) | bits[i + j];
      codewords.push(cw);
    }

    const pads = [0xec, 0x11];
    let p = 0;
    while (codewords.length < spec.data) {
      codewords.push(pads[p++ % 2]);
    }

    // Split into RS blocks & interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < spec.b1; i++) {
      const blk = codewords.slice(offset, offset + spec.d1);
      offset += spec.d1;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, spec.ec));
    }
    for (let i = 0; i < spec.b2; i++) {
      const blk = codewords.slice(offset, offset + spec.d2);
      offset += spec.d2;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, spec.ec));
    }

    const interleaved = [];
    const maxDataLen = Math.max(spec.d1, spec.d2);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) if (i < blk.length) interleaved.push(blk[i]);
    }
    for (let i = 0; i < spec.ec; i++) {
      for (const blk of ecBlocks) interleaved.push(blk[i]);
    }
    return interleaved;
  }

  function bchFormat(mask) {
    // EC level M = 00
    const data = (0b00 << 3) | mask;
    let rem = data << 10;
    const gen = 0b10100110111;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= gen << (i - 10);
    }
    return ((data << 10) | rem) ^ 0b101010000010010;
  }

  function bchVersion(version) {
    let rem = version << 12;
    const gen = 0b1111100100101;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) rem ^= gen << (i - 12);
    }
    return (version << 12) | rem;
  }

  function createMatrix(version) {
    const size = version * 4 + 17;
    const mat = Array.from({ length: size }, () => new Array(size).fill(null));
    const reserved = Array.from({ length: size }, () => new Array(size).fill(false));

    const setMod = (r, c, val, res = true) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mat[r][c] = val ? 1 : 0;
      if (res) reserved[r][c] = true;
    };

    const drawFinder = (r, c) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const isDark =
            inOuter &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setMod(r + dr, c + dc, isDark, true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const centers = VERSION_SPECS[version].align;
    for (const r of centers) {
      for (const c of centers) {
        if (reserved[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const isDark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setMod(r + dr, c + dc, isDark, true);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const dark = i % 2 === 0;
      if (!reserved[6][i]) setMod(6, i, dark, true);
      if (!reserved[i][6]) setMod(i, 6, dark, true);
    }

    // Dark module
    setMod(size - 8, 8, true, true);

    // Reserve format info cells
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        reserved[8][i] = true;
        reserved[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][size - 1 - i] = true;
      reserved[size - 1 - i][8] = true;
    }

    // Version info for v >= 7
    if (version >= 7) {
      const vBits = bchVersion(version);
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >>> i) & 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setMod(r, c, bit, true);
        setMod(c, r, bit, true);
      }
    }

    return { mat, reserved, size };
  }

  function applyMaskAndFormat(base, maskId, codewords) {
    const size = base.size;
    const mat = base.mat.map((row) => row.slice());
    const reserved = base.reserved;

    const bits = [];
    for (const cw of codewords) {
      for (let i = 7; i >= 0; i--) bits.push((cw >>> i) & 1);
    }

    const maskFn = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ][maskId];

    let bitIdx = 0;
    let upward = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = upward ? size - 1 - i : i;
        for (let k = 0; k < 2; k++) {
          const c = col - k;
          if (!reserved[r][c]) {
            const bit = bitIdx < bits.length ? bits[bitIdx++] : 0;
            mat[r][c] = maskFn(r, c) ? bit ^ 1 : bit;
          }
        }
      }
      upward = !upward;
    }

    // Write format info (ISO/IEC 18004 Figure 25: MSB bit 14 -> LSB bit 0)
    const fmt = bchFormat(maskId);
    const fmtBit = (i) => (fmt >>> (14 - i)) & 1; // i=0 is MSB (bit 14), i=14 is LSB (bit 0)

    // Copy 1 (around top-left finder)
    for (let i = 0; i <= 5; i++) mat[8][i] = fmtBit(i);
    mat[8][7] = fmtBit(6);
    mat[8][8] = fmtBit(7);
    mat[7][8] = fmtBit(8);
    for (let i = 9; i <= 14; i++) mat[14 - i][8] = fmtBit(i);

    // Copy 2 (bottom-left vertical & top-right horizontal)
    for (let i = 0; i <= 6; i++) mat[size - 1 - i][8] = fmtBit(i);
    for (let i = 7; i <= 14; i++) mat[8][size - 15 + i] = fmtBit(i);

    return mat;
  }

  function scorePenalty(mat) {
    const n = mat.length;
    let score = 0;
    // Rule 1: Runs of 5+
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (mat[r][c] === mat[r][c - 1]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (mat[r][c] === mat[r - 1][c]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = mat[r][c];
        if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) score += 3;
      }
    }
    // Rule 4: Dark ratio balance
    let dark = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) dark += mat[r][c];
    const pct = (dark * 100) / (n * n);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function generateMatrix(text) {
    const bytes = utf8Bytes(String(text || ''));
    const version = pickVersion(bytes.length);
    const codewords = encodeData(bytes, version);
    const base = createMatrix(version);
    let bestMat = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const candidate = applyMaskAndFormat(base, m, codewords);
      const s = scorePenalty(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestMat = candidate;
      }
    }
    return bestMat;
  }

  function renderSvg(text, options = {}) {
    const mat = generateMatrix(text);
    const quiet = options.quiet ?? 2;
    const size = mat.length + quiet * 2;
    const fg = options.fg || '#2D3425';
    const bg = options.bg || '#FFFFFF';

    let path = '';
    for (let r = 0; r < mat.length; r++) {
      for (let c = 0; c < mat.length; c++) {
        if (mat[r][c]) {
          path += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="QR Code Undangan">
      <rect width="${size}" height="${size}" fill="${bg}"/>
      <path d="${path}" fill="${fg}"/>
    </svg>`;
  }

  return {
    generateMatrix,
    renderSvg
  };
})();
