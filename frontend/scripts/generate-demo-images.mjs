#!/usr/bin/env node
/**
 * Generates the DEMO photography used by the template.
 *
 * Why generated art instead of stock photos: this is a children's photography
 * template, so it must not ship images of real children or invented clients.
 * Each scene is an art-directed, soft-focus "photograph" (studio light, bokeh,
 * props, silhouettes) rendered to optimized WebP, with a small "DEMO" mark.
 * Replace them with the studio's own consented photography (see FRONTEND_GUIDE.md).
 *
 * Usage: npm run images:demo
 * Output: public/images/demo/*.webp, public/og-default.jpg, src/content/demo-images.json
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public/images/demo");
const MANIFEST = path.join(ROOT, "src/content/demo-images.json");

/* ---------- deterministic randomness ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SKIN = ["#f3d2bf", "#e2b08f", "#c98d66", "#9c6644", "#6f4630"];

/* ---------- shared scene pieces ---------- */
function defs(id, p) {
  return `
  <defs>
    <linearGradient id="${id}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.wallTop}"/><stop offset="1" stop-color="${p.wallBottom}"/>
    </linearGradient>
    <linearGradient id="${id}-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.floorTop}"/><stop offset="1" stop-color="${p.floorBottom}"/>
    </linearGradient>
    <radialGradient id="${id}-light" cx="${p.lightX ?? 0.25}" cy="${p.lightY ?? 0.2}" r="0.75">
      <stop offset="0" stop-color="#fffaf2" stop-opacity="${p.lightStrength ?? 0.75}"/>
      <stop offset="1" stop-color="#fffaf2" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}-vignette" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#2a1a14" stop-opacity="0.28"/>
    </radialGradient>
    <filter id="${id}-blur-lg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="${id}-blur-md" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="${id}-blur-sm" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter>
    <pattern id="${id}-knit" width="28" height="22" patternUnits="userSpaceOnUse">
      <path d="M0 0 L14 14 L28 0" fill="none" stroke="#000" stroke-opacity="0.07" stroke-width="5"/>
    </pattern>
  </defs>`;
}

function backdrop(id, w, h, horizon) {
  return `
  <rect width="${w}" height="${h}" fill="url(#${id}-wall)"/>
  <rect y="${horizon}" width="${w}" height="${h - horizon}" fill="url(#${id}-floor)"/>
  <rect y="${horizon - 30}" width="${w}" height="60" fill="url(#${id}-floor)" opacity="0.6" filter="url(#${id}-blur-lg)"/>
  <rect width="${w}" height="${h}" fill="url(#${id}-light)"/>`;
}

function bokeh(id, w, h, r, colors, count, maxY = 0.6) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const cx = r() * w;
    const cy = r() * h * maxY;
    const rad = (0.015 + r() * 0.05) * Math.max(w, h);
    const c = colors[Math.floor(r() * colors.length)];
    out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" fill="${c}" opacity="${(0.12 + r() * 0.25).toFixed(2)}" filter="url(#${id}-blur-md)"/>`;
  }
  return out;
}

function finish(id, w, h) {
  const size = Math.round(Math.min(w, h) * 0.022);
  return `
  <rect width="${w}" height="${h}" fill="url(#${id}-vignette)"/>
  <text x="${w - size * 1.2}" y="${h - size * 1.1}" text-anchor="end" font-family="DejaVu Sans, sans-serif"
        font-size="${size}" letter-spacing="${size * 0.25}" fill="#ffffff" fill-opacity="0.7">DEMO</text>`;
}

function shadow(id, cx, cy, rx, ry, opacity = 0.22) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#2a1a14" opacity="${opacity}" filter="url(#${id}-blur-lg)"/>`;
}

/* ---------- motifs (drawn around 0,0 in a ~1000-unit space) ---------- */
function newbornBundle(id, { skin, fabric, fabricDark, hat, basket = true, crown = false }) {
  const head = `
    <defs>
      <radialGradient id="${id}-skin" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="0.45" stop-color="${skin}" stop-opacity="1"/>
        <stop offset="1" stop-color="${skin}"/>
      </radialGradient>
      <linearGradient id="${id}-fabric" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${fabric}"/><stop offset="1" stop-color="${fabricDark}"/>
      </linearGradient>
      <linearGradient id="${id}-basket" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c9a27e"/><stop offset="1" stop-color="#8f6646"/>
      </linearGradient>
      <clipPath id="${id}-headclip"><circle cx="210" cy="-40" r="92"/></clipPath>
    </defs>
    <circle cx="210" cy="-40" r="92" fill="url(#${id}-skin)"/>
    <path d="M168 -22 q14 9 28 0" fill="none" stroke="#5b3b2e" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    <path d="M222 -20 q14 9 28 0" fill="none" stroke="#5b3b2e" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    <circle cx="170" cy="8" r="20" fill="#e58f8f" opacity="0.28"/>
    <circle cx="255" cy="10" r="18" fill="#e58f8f" opacity="0.22"/>
    <path d="M205 18 q8 6 16 0" fill="none" stroke="#7b4a3a" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`;
  const headwear = crown
    ? `<g>${[-58, -36, -14, 8, 30, 52]
        .map((a, i) => {
          const fx = 210 + Math.sin((a * Math.PI) / 180) * 90;
          const fy = -40 - Math.cos((a * Math.PI) / 180) * 90;
          const fr = i % 2 ? 11 : 14;
          return `<g><ellipse cx="${fx - 14}" cy="${fy + 4}" rx="12" ry="6" fill="#9fb592" transform="rotate(${a - 20} ${fx - 14} ${fy + 4})"/>
            ${[0, 72, 144, 216, 288].map((p) => `<circle cx="${fx + Math.cos((p * Math.PI) / 180) * fr * 0.6}" cy="${fy + Math.sin((p * Math.PI) / 180) * fr * 0.6}" r="${fr * 0.55}" fill="${i % 2 ? "#f3c6cf" : "#fff3ea"}"/>`).join("")}
            <circle cx="${fx}" cy="${fy}" r="${fr * 0.3}" fill="#f2c66d"/></g>`;
        })
        .join("")}</g>`
    : `<g clip-path="url(#${id}-headclip)">
        <rect x="110" y="-140" width="200" height="88" fill="${hat}"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${122 + i * 24}" y1="-140" x2="${122 + i * 24}" y2="-52" stroke="#000" stroke-opacity="0.07" stroke-width="8"/>`).join("")}
        <rect x="110" y="-62" width="200" height="14" fill="#000" opacity="0.06"/>
      </g>
      <circle cx="210" cy="-138" r="26" fill="${hat}"/><circle cx="210" cy="-138" r="26" fill="url(#${id}-knit)"/>`;
  return `
  <g>
    ${shadow(id, 0, 200, 360, 46)}
    ${
      basket
        ? `<path d="M-340 40 Q-330 215 0 222 Q330 215 340 40 Z" fill="url(#${id}-basket)"/>
           ${[80, 120, 160].map((y) => `<path d="M${-330 + (y - 40) * 0.12} ${y} Q0 ${y + 40} ${330 - (y - 40) * 0.12} ${y}" fill="none" stroke="#000" stroke-opacity="0.13" stroke-width="6"/>`).join("")}
           <ellipse cx="0" cy="40" rx="345" ry="48" fill="#b48a64"/>
           <ellipse cx="0" cy="36" rx="318" ry="36" fill="${fabricDark}"/>`
        : `<ellipse cx="0" cy="70" rx="420" ry="80" fill="${fabricDark}" opacity="0.7"/>`
    }
    <g transform="rotate(-6)">
      <rect x="-270" y="-92" width="440" height="176" rx="88" fill="url(#${id}-fabric)"/>
      <rect x="-270" y="-92" width="440" height="176" rx="88" fill="url(#${id}-knit)"/>
      <path d="M-160 -86 Q-110 0 -150 82" fill="none" stroke="${fabricDark}" stroke-width="7" opacity="0.7"/>
      <path d="M-40 -90 Q10 0 -30 86" fill="none" stroke="${fabricDark}" stroke-width="7" opacity="0.7"/>
      <path d="M70 -88 Q115 0 80 84" fill="none" stroke="${fabricDark}" stroke-width="7" opacity="0.5"/>
    </g>
    ${head}
    ${headwear}
  </g>`;
}

function babyFeet(id, { skin, blanket, blanketDark }) {
  const foot = (x, flip) => `
    <g transform="translate(${x} 0) scale(${flip ? -1 : 1} 1)">
      <path d="M-62 150 C-95 60 -90 -60 -40 -120 C-5 -160 55 -150 68 -95 C82 -35 60 70 30 150 Z" fill="url(#${id}-skin)"/>
      ${[
        [-44, -135, 26],
        [-8, -152, 20],
        [24, -150, 17],
        [50, -138, 15],
        [70, -118, 13],
      ]
        .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}-skin)"/>`)
        .join("")}
      <path d="M-40 40 Q0 60 35 38" fill="none" stroke="#000" stroke-opacity="0.08" stroke-width="5"/>
    </g>`;
  return `
  <defs>
    <radialGradient id="${id}-skin" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="0.5" stop-color="${skin}"/><stop offset="1" stop-color="${skin}"/>
    </radialGradient>
  </defs>
  <g>
    <rect x="-900" y="60" width="1800" height="600" fill="${blanket}"/>
    <rect x="-900" y="60" width="1800" height="600" fill="url(#${id}-knit)"/>
    <path d="M-900 70 Q0 20 900 70" fill="none" stroke="${blanketDark}" stroke-width="14" opacity="0.5"/>
    ${shadow(id, 0, 210, 260, 40, 0.25)}
    <g transform="translate(0 40) rotate(-4)">${foot(-95, true)}${foot(95, false)}</g>
  </g>`;
}

function block(x, y, s, color, label) {
  return `
  <g transform="translate(${x} ${y})">
    <path d="M0 0 L${s * 0.28} ${-s * 0.22} L${s * 1.28} ${-s * 0.22} L${s} 0 Z" fill="${color}" opacity="0.75"/>
    <path d="M${s} 0 L${s * 1.28} ${-s * 0.22} L${s * 1.28} ${s * 0.78} L${s} ${s} Z" fill="${color}" opacity="0.6"/>
    <rect width="${s}" height="${s}" rx="${s * 0.06}" fill="${color}"/>
    <rect x="${s * 0.1}" y="${s * 0.1}" width="${s * 0.8}" height="${s * 0.8}" rx="${s * 0.05}" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="${s * 0.03}"/>
    <text x="${s / 2}" y="${s * 0.7}" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="bold" font-size="${s * 0.55}" fill="#fff" fill-opacity="0.92">${label}</text>
  </g>`;
}

function balloon(id, x, y, r, color, stringTo) {
  return `
  <g>
    <path d="M${x} ${y + r * 1.15} C ${x - 30} ${y + r * 2} ${stringTo[0] + 40} ${stringTo[1] - 120} ${stringTo[0]} ${stringTo[1]}" fill="none" stroke="#8a7a70" stroke-width="3" opacity="0.7"/>
    <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${color}"/>
    <path d="M${x - 10} ${y + r * 1.13} L${x + 10} ${y + r * 1.13} L${x} ${y + r * 1.25} Z" fill="${color}"/>
    <ellipse cx="${x - r * 0.35}" cy="${y - r * 0.45}" rx="${r * 0.22}" ry="${r * 0.32}" fill="#fff" opacity="0.45" filter="url(#${id}-blur-sm)"/>
  </g>`;
}

function teddy(id, x, y, s, fur = "#c89f78") {
  const dark = "#8c6a4d";
  return `
  <g transform="translate(${x} ${y}) scale(${s})">
    ${shadow(id, 0, 175, 170, 26, 0.25)}
    <ellipse cx="-95" cy="140" rx="62" ry="44" fill="${fur}"/><ellipse cx="95" cy="140" rx="62" ry="44" fill="${fur}"/>
    <ellipse cx="-95" cy="145" rx="30" ry="22" fill="#e9d4bd"/><ellipse cx="95" cy="145" rx="30" ry="22" fill="#e9d4bd"/>
    <ellipse cx="0" cy="70" rx="125" ry="120" fill="${fur}"/>
    <ellipse cx="0" cy="85" rx="70" ry="72" fill="#e9d4bd" opacity="0.7"/>
    <ellipse cx="-120" cy="40" rx="40" ry="70" fill="${fur}" transform="rotate(20 -120 40)"/>
    <ellipse cx="120" cy="40" rx="40" ry="70" fill="${fur}" transform="rotate(-20 120 40)"/>
    <circle cx="-85" cy="-155" r="42" fill="${fur}"/><circle cx="85" cy="-155" r="42" fill="${fur}"/>
    <circle cx="-85" cy="-155" r="22" fill="#e9d4bd"/><circle cx="85" cy="-155" r="22" fill="#e9d4bd"/>
    <circle cx="0" cy="-85" r="112" fill="${fur}"/>
    <ellipse cx="0" cy="-55" rx="50" ry="38" fill="#e9d4bd"/>
    <ellipse cx="0" cy="-70" rx="16" ry="11" fill="${dark}"/>
    <path d="M0 -60 L0 -42 M-14 -38 Q0 -30 14 -38" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-40" cy="-108" r="10" fill="#3d2a20"/><circle cx="40" cy="-108" r="10" fill="#3d2a20"/>
    <circle cx="-37" cy="-111" r="3" fill="#fff"/><circle cx="43" cy="-111" r="3" fill="#fff"/>
    <path d="M-60 -5 Q0 30 60 -5" fill="none" stroke="#d98b9a" stroke-width="16" stroke-linecap="round"/>
  </g>`;
}

function stackRings(x, y, s, colors) {
  return `
  <g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-12" y="-230" width="24" height="230" rx="10" fill="#d9c3a5"/>
    ${colors
      .map((c, i) => {
        const rx = 120 - i * 20;
        const cy = -25 - i * 44;
        return `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="26" fill="${c}"/><ellipse cx="0" cy="${cy - 8}" rx="${rx * 0.92}" ry="16" fill="#fff" opacity="0.18"/>`;
      })
      .join("")}
    <circle cx="0" cy="-250" r="32" fill="${colors[colors.length - 1]}"/>
  </g>`;
}

function cake(id, x, y, s, { sponge, frosting, drip, candleLabel = "1", tiers = 1, smashed = false, r }) {
  let sprinkles = "";
  const colors = ["#f6b6c8", "#9fd3e6", "#fbe39a", "#c7b5ea", "#ffffff"];
  for (let i = 0; i < 40; i++) {
    const sx = -150 + r() * 300;
    const sy = -10 + r() * 150;
    sprinkles += `<rect x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" width="14" height="4" rx="2" fill="${colors[i % colors.length]}" transform="rotate(${Math.round(r() * 180)} ${sx.toFixed(1)} ${sy.toFixed(1)})"/>`;
  }
  const crumbs = smashed
    ? Array.from({ length: 16 }, () => {
        const cx = -260 + r() * 520;
        return `<ellipse cx="${cx.toFixed(1)}" cy="${(205 + r() * 30).toFixed(1)}" rx="${(8 + r() * 16).toFixed(1)}" ry="${(5 + r() * 8).toFixed(1)}" fill="${frosting}"/>`;
      }).join("")
    : "";
  const top = tiers === 2 ? -210 : -20;
  return `
  <defs>
    <linearGradient id="${id}-sponge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${sponge}"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.25"/><stop offset="1" stop-color="${sponge}"/>
    </linearGradient>
  </defs>
  <g transform="translate(${x} ${y}) scale(${s})">
    ${shadow(id, 0, 215, 300, 34)}
    <ellipse cx="0" cy="190" rx="290" ry="44" fill="#f4f0ea"/><ellipse cx="0" cy="182" rx="270" ry="34" fill="#ffffff"/>
    <rect x="-190" y="-20" width="380" height="200" rx="18" fill="url(#${id}-sponge)"/>
    <ellipse cx="0" cy="-20" rx="190" ry="40" fill="${frosting}"/>
    <path d="M-190 -20 ${Array.from({ length: 10 }, (_, i) => `Q ${-171 + i * 38} ${40 + (i % 3) * 22} ${-152 + i * 38} -10`).join(" ")} L190 -20 Z" fill="${drip}"/>
    ${smashed ? `<path d="M40 -30 q30 40 80 10 q20 40 60 20 l10 60 q-60 20 -150 -30 Z" fill="${sponge}" opacity="0.9"/>` : ""}
    <g>${sprinkles}</g>
    ${
      tiers === 2
        ? `<rect x="-120" y="-210" width="240" height="185" rx="14" fill="url(#${id}-sponge)"/>
           <ellipse cx="0" cy="-210" rx="120" ry="28" fill="${frosting}"/>
           <path d="M-120 -210 ${Array.from({ length: 6 }, (_, i) => `Q ${-100 + i * 40} ${-160 + (i % 2) * 20} ${-80 + i * 40} -205`).join(" ")} L120 -210 Z" fill="${drip}"/>`
        : ""
    }
    <g transform="translate(0 ${top - 10})">
      <text x="0" y="0" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="bold" font-size="170" fill="#f7d9a0" stroke="#d9a75e" stroke-width="5">${candleLabel}</text>
      <ellipse cx="0" cy="-150" rx="34" ry="34" fill="#ffd27a" opacity="0.6" filter="url(#${id}-blur-md)"/>
      <path d="M0 -185 C 16 -160 14 -140 0 -132 C -14 -140 -16 -160 0 -185 Z" fill="#ffcf5c"/>
      <path d="M0 -168 C 7 -156 6 -146 0 -142 C -6 -146 -7 -156 0 -168 Z" fill="#fff6d8"/>
      <line x1="0" y1="-132" x2="0" y2="-122" stroke="#5b4636" stroke-width="3"/>
    </g>
    ${crumbs}
  </g>`;
}

function bunting(w, y, colors, sag = 60) {
  const n = 11;
  let flags = "";
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = t * w;
    const yy = y + Math.sin(t * Math.PI) * sag;
    flags += `<path d="M${(x - w / n / 2.4).toFixed(1)} ${yy.toFixed(1)} L${(x + w / n / 2.4).toFixed(1)} ${yy.toFixed(1)} L${x.toFixed(1)} ${(yy + w / n / 1.3).toFixed(1)} Z" fill="${colors[i % colors.length]}" opacity="0.92"/>`;
  }
  return `<path d="M0 ${y} Q ${w / 2} ${y + sag * 2} ${w} ${y}" fill="none" stroke="#b9a497" stroke-width="3"/>${flags}`;
}

function maternitySilhouette(id, color, rim) {
  return `
  <g>
    <path d="M -15,-305 C -60,-280 -75,-200 -70,-120 C -65,-40 -95,40 -110,120 L -240,450 L 210,450 C 160,300 125,200 112,120
             C 192,92 218,-12 176,-92 C 150,-140 92,-150 72,-170 C 96,-200 86,-250 40,-265 C 25,-285 20,-300 20,-305 Z"
          fill="${color}" stroke="${rim}" stroke-opacity="0.55" stroke-width="5"/>
    <circle cx="6" cy="-360" r="54" fill="${color}" stroke="${rim}" stroke-opacity="0.55" stroke-width="5"/>
    <circle cx="-42" cy="-392" r="34" fill="${color}"/>
    <path d="M 22 -262 C 70 -200 150 -150 160 -70" fill="none" stroke="${color}" stroke-width="36" stroke-linecap="round"/>
    <path d="M -40 -250 C -20 -170 80 -110 130 -40" fill="none" stroke="${color}" stroke-width="32" stroke-linecap="round"/>
    <path d="M -240,450 L 210,450" stroke="${rim}" stroke-opacity="0.3" stroke-width="6"/>
  </g>`;
}

function person(x, baseY, h, color, { armL = null, armR = null, child = false, dress = false } = {}) {
  const headRy = h * (child ? 0.095 : 0.068);
  const headRx = headRy * 0.86;
  const headCy = baseY - h + headRy;
  const neckY = headCy + headRy * 0.95;
  const shoulderY = neckY + h * 0.035;
  const sw = h * (child ? 0.135 : dress ? 0.105 : 0.125);
  const hipY = baseY - h * (child ? 0.42 : 0.47);
  const footW = h * 0.05;
  const torso = dress
    ? `M${x - h * 0.025} ${neckY} C ${x - sw * 0.6} ${shoulderY - 4} ${x - sw} ${shoulderY} ${x - sw} ${shoulderY + h * 0.05}
       C ${x - sw * 0.75} ${hipY - h * 0.12} ${x - sw * 0.55} ${hipY - h * 0.05} ${x - sw * 0.7} ${hipY}
       L ${x - sw * 1.35} ${baseY - h * 0.17} L ${x + sw * 1.35} ${baseY - h * 0.17} L ${x + sw * 0.7} ${hipY}
       C ${x + sw * 0.55} ${hipY - h * 0.05} ${x + sw * 0.75} ${hipY - h * 0.12} ${x + sw} ${shoulderY + h * 0.05}
       C ${x + sw} ${shoulderY} ${x + sw * 0.6} ${shoulderY - 4} ${x + h * 0.025} ${neckY} Z`
    : `M${x - h * 0.028} ${neckY} C ${x - sw * 0.6} ${shoulderY - 4} ${x - sw} ${shoulderY} ${x - sw} ${shoulderY + h * 0.06}
       C ${x - sw * 0.95} ${hipY - h * 0.1} ${x - sw * 0.82} ${hipY - h * 0.04} ${x - sw * 0.8} ${hipY + h * 0.09}
       L ${x + sw * 0.8} ${hipY + h * 0.09}
       C ${x + sw * 0.82} ${hipY - h * 0.04} ${x + sw * 0.95} ${hipY - h * 0.1} ${x + sw} ${shoulderY + h * 0.06}
       C ${x + sw} ${shoulderY} ${x + sw * 0.6} ${shoulderY - 4} ${x + h * 0.028} ${neckY} Z`;
  const legTop = dress ? baseY - h * 0.2 : hipY;
  const legs = `
    <path d="M${x - sw * 0.78} ${legTop} L ${x - sw * 0.62} ${baseY - 6} L ${x - sw * 0.62 - footW} ${baseY} L ${x - sw * 0.1} ${baseY} L ${x - sw * 0.12} ${baseY - 8} L ${x - h * 0.012} ${legTop + h * 0.08} Z" fill="${color}"/>
    <path d="M${x + sw * 0.78} ${legTop} L ${x + sw * 0.62} ${baseY - 6} L ${x + sw * 0.62 + footW} ${baseY} L ${x + sw * 0.1} ${baseY} L ${x + sw * 0.12} ${baseY - 8} L ${x + h * 0.012} ${legTop + h * 0.08} Z" fill="${color}"/>`;
  const arm = (to, side) => {
    const sx = x + side * sw * 0.92;
    const sy = shoulderY + h * 0.04;
    const [tx, ty] = to ?? [x + side * sw * 1.05, hipY + h * 0.06];
    return `<path d="M${sx} ${sy} Q ${sx + side * h * 0.035} ${(sy + ty) / 2 + h * 0.03} ${tx} ${ty}" fill="none" stroke="${color}" stroke-width="${h * (child ? 0.05 : 0.04)}" stroke-linecap="round"/>
            <circle cx="${tx}" cy="${ty}" r="${h * (child ? 0.03 : 0.024)}" fill="${color}"/>`;
  };
  const hair = dress
    ? `<ellipse cx="${x - headRx * 0.15}" cy="${headCy - headRy * 0.1}" rx="${headRx * 1.12}" ry="${headRy * 1.1}" fill="${color}"/>
       <path d="M${x - headRx * 0.9} ${headCy} Q ${x - headRx * 1.5} ${headCy + headRy * 1.6} ${x - headRx * 0.4} ${headCy + headRy * 2.1}" fill="none" stroke="${color}" stroke-width="${headRx * 0.7}" stroke-linecap="round"/>`
    : "";
  return `
  <g>
    ${hair}
    <ellipse cx="${x}" cy="${headCy}" rx="${headRx}" ry="${headRy}" fill="${color}"/>
    <rect x="${x - h * 0.022}" y="${headCy + headRy * 0.6}" width="${h * 0.044}" height="${h * 0.05}" fill="${color}"/>
    <path d="${torso}" fill="${color}"/>
    ${legs}
    ${arm(armL, -1)}${arm(armR, 1)}
  </g>`;
}

function shoe(x, y, s, color, strap, flip = false) {
  return `
  <g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M-120 92 L 112 92 Q 140 92 136 62 Q 128 22 70 14 L 24 8 Q -6 -26 -64 -22 Q -112 -16 -118 34 Z" fill="${color}"/>
    <path d="M-120 92 L 112 92 Q 140 92 136 70 L -122 70 Z" fill="#fff" opacity="0.55"/>
    <path d="M-70 -10 Q -20 -6 18 10" fill="none" stroke="${strap}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="-62" cy="-6" r="9" fill="${strap}"/>
    <ellipse cx="60" cy="40" rx="40" ry="14" fill="#fff" opacity="0.35"/>
  </g>`;
}

function sunset(id, w, h, horizon, sun, colors) {
  return `
  <defs>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
      ${colors.sky.map((c, i) => `<stop offset="${i / (colors.sky.length - 1)}" stop-color="${c}"/>`).join("")}
    </linearGradient>
    <radialGradient id="${id}-sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff8e5"/><stop offset="0.35" stop-color="#ffe2b0" stop-opacity="0.9"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#${id}-sky)"/>
  <circle cx="${sun[0]}" cy="${sun[1]}" r="${Math.max(w, h) * 0.32}" fill="url(#${id}-sun)"/>
  <path d="M0 ${horizon} Q ${w * 0.3} ${horizon - h * 0.04} ${w * 0.6} ${horizon + h * 0.01} T ${w} ${horizon - h * 0.02} L ${w} ${h} L 0 ${h} Z" fill="${colors.ground}"/>
  <rect y="${horizon - 20}" width="${w}" height="50" fill="${colors.haze}" opacity="0.5" filter="url(#${id}-blur-lg)"/>`;
}

function grass(w, h, horizon, color, r) {
  let out = "";
  for (let i = 0; i < 160; i++) {
    const x = r() * w;
    const y = horizon + 20 + r() * (h - horizon);
    const len = 20 + r() * 60;
    out += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q ${(r() * 16 - 8).toFixed(1)} ${(-len / 2).toFixed(1)} ${(r() * 20 - 10).toFixed(1)} ${(-len).toFixed(1)}" stroke="${color}" stroke-width="3" fill="none" opacity="0.55"/>`;
  }
  return out;
}

function studioInterior(id, w, h, r) {
  const floorY = h * 0.72;
  return `
  <rect width="${w}" height="${h}" fill="#efe4da"/>
  <rect x="${w * 0.08}" y="0" width="${w * 0.2}" height="${h * 0.62}" fill="#fffaf2" opacity="0.9"/>
  <rect x="${w * 0.08}" y="0" width="${w * 0.2}" height="${h * 0.62}" fill="none" stroke="#d8c7b6" stroke-width="10"/>
  <line x1="${w * 0.18}" y1="0" x2="${w * 0.18}" y2="${h * 0.62}" stroke="#d8c7b6" stroke-width="8"/>
  <path d="M${w * 0.05} 0 Q ${w * 0.1} ${h * 0.4} ${w * 0.06} ${h * 0.7} L ${w * 0.13} ${h * 0.7} Q ${w * 0.15} ${h * 0.35} ${w * 0.12} 0 Z" fill="#ffffff" opacity="0.6"/>
  <rect y="${floorY}" width="${w}" height="${h - floorY}" fill="#d9c4ae"/>
  <path d="M${w * 0.38} 0 L ${w * 0.9} 0 L ${w * 0.9} ${floorY} Q ${w * 0.9} ${h * 0.86} ${w * 0.98} ${h * 0.9} L ${w * 0.3} ${h * 0.9} Q ${w * 0.38} ${h * 0.86} ${w * 0.38} ${floorY} Z" fill="#e7cfc8"/>
  <path d="M${w * 0.38} 0 L ${w * 0.9} 0 L ${w * 0.9} ${h * 0.05} L ${w * 0.38} ${h * 0.05} Z" fill="#cdb2aa"/>
  ${shadow(id, w * 0.64, h * 0.82, w * 0.14, h * 0.03, 0.25)}
  <ellipse cx="${w * 0.64}" cy="${h * 0.76}" rx="${w * 0.13}" ry="${h * 0.07}" fill="#f5ece4"/>
  <ellipse cx="${w * 0.64}" cy="${h * 0.745}" rx="${w * 0.11}" ry="${h * 0.045}" fill="#fbf6f1"/>
  <ellipse cx="${w * 0.64}" cy="${h * 0.745}" rx="${w * 0.11}" ry="${h * 0.045}" fill="url(#${id}-knit)"/>
  <g>
    <line x1="${w * 0.96}" y1="${h * 0.3}" x2="${w * 0.96}" y2="${floorY + h * 0.05}" stroke="#4a3d36" stroke-width="8"/>
    <path d="M${w * 0.96} ${floorY + h * 0.05} l -40 30 M ${w * 0.96} ${floorY + h * 0.05} l 40 30" stroke="#4a3d36" stroke-width="8"/>
    <rect x="${w * 0.9}" y="${h * 0.12}" width="${w * 0.12}" height="${h * 0.22}" rx="8" fill="#f7f3ee" stroke="#4a3d36" stroke-width="10"/>
    <rect x="${w * 0.86}" y="${h * 0.08}" width="${w * 0.2}" height="${h * 0.3}" fill="#fffaf0" opacity="0.5" filter="url(#${id}-blur-lg)"/>
  </g>
  <g transform="translate(${w * 0.3} ${floorY})">
    <path d="M-40 0 L-30 -110 L30 -110 L40 0 Z" fill="#c7a98c"/>
    ${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${-40 + i * 13}" cy="${-170 - (i % 3) * 30}" rx="18" ry="60" fill="#8fa58a" transform="rotate(${-30 + i * 10} ${-40 + i * 13} -120)" opacity="0.9"/>`).join("")}
  </g>
  ${bokeh(id, w, h, r, ["#fff6e8", "#f3d8cf"], 8, 0.4)}`;
}

/* ---------- scene catalogue ---------- */
const P = {
  blush: { wallTop: "#f4e5df", wallBottom: "#e8d3ca", floorTop: "#e3cbbf", floorBottom: "#d4b7a8" },
  cream: { wallTop: "#f6eee3", wallBottom: "#ebdfcf", floorTop: "#e2d2bd", floorBottom: "#cfbba1" },
  sky: { wallTop: "#e5eef4", wallBottom: "#d6e3ec", floorTop: "#e9dccb", floorBottom: "#d9c8b2" },
  peach: { wallTop: "#f8e8da", wallBottom: "#f1d6c2", floorTop: "#ead2bf", floorBottom: "#dcbca5" },
  lilac: { wallTop: "#eee7f3", wallBottom: "#e1d6ea", floorTop: "#e6dccf", floorBottom: "#d6c7b6" },
  sage: { wallTop: "#e8ece3", wallBottom: "#d9e0d2", floorTop: "#e2d8c7", floorBottom: "#cfc1ab" },
  charcoal: {
    wallTop: "#3a3436",
    wallBottom: "#2b2628",
    floorTop: "#3d3537",
    floorBottom: "#2a2425",
    lightStrength: 0.35,
  },
};

const PORTRAIT = [1200, 1500];
const LANDSCAPE = [1600, 1067];
const HERO = [2400, 1350];

function studioScene(id, [w, h], palette, motif, opts = {}) {
  const r = rng(opts.seed ?? 1);
  const horizon = h * (opts.horizon ?? 0.62);
  const s = (Math.min(w, h) / 1000) * (opts.scale ?? 1);
  const [cx, cy] = [w * (opts.x ?? 0.5), h * (opts.y ?? 0.62)];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${defs(id, { ...palette, lightX: opts.lightX, lightY: opts.lightY })}
    ${backdrop(id, w, h, horizon)}
    ${bokeh(id, w, h, r, opts.bokeh ?? ["#ffffff", "#f6d6dc", "#fbe7c6"], opts.bokehCount ?? 12)}
    ${opts.before ? opts.before(w, h, r) : ""}
    <g transform="translate(${cx} ${cy}) scale(${s})">${motif(r)}</g>
    ${opts.after ? opts.after(w, h, r) : ""}
    ${finish(id, w, h)}
  </svg>`;
}

function outdoorScene(id, [w, h], colors, figure, opts = {}) {
  const r = rng(opts.seed ?? 1);
  const horizon = h * (opts.horizon ?? 0.7);
  const sun = [w * (opts.sunX ?? 0.6), horizon - h * 0.08];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${defs(id, { ...P.cream })}
    ${sunset(id, w, h, horizon, sun, colors)}
    ${bokeh(id, w, h, r, ["#fff3d6", "#ffd9b8"], 10, 0.55)}
    ${grass(w, h, horizon, colors.grass, r)}
    ${figure(w, h, horizon)}
    ${finish(id, w, h)}
  </svg>`;
}

const SUNSET = {
  sky: ["#f7dcc0", "#f2b99a", "#d9918f", "#9a6f86"],
  ground: "#6d5848",
  haze: "#ffd8b5",
  grass: "#4d3e33",
};
const GOLDEN = {
  sky: ["#fbe9c8", "#f6cf98", "#e9a77d"],
  ground: "#8a7556",
  haze: "#ffe7bf",
  grass: "#5d4c36",
};
const DUSK = {
  sky: ["#e9dff0", "#dcbdd3", "#c58fa5", "#7f6680"],
  ground: "#4f4250",
  haze: "#f3cfe0",
  grass: "#3a2f3b",
};

const SCENES = [
  // ---- newborn ----
  {
    key: "newborn-1",
    size: PORTRAIT,
    alt: "Demo image: a sleeping newborn wrapped in a cream knit blanket inside a woven basket, soft window light",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.blush,
        () => newbornBundle(id, { skin: SKIN[0], fabric: "#f8f1e8", fabricDark: "#e6d5c3", hat: "#f2c9cf" }),
        { seed: 11, scale: 1.05 },
      ),
  },
  {
    key: "newborn-2",
    size: LANDSCAPE,
    alt: "Demo image: close-up of tiny newborn feet resting on a soft knitted blanket",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.cream,
        () => babyFeet(id, { skin: SKIN[2], blanket: "#efe3d3", blanketDark: "#d9c6ae" }),
        {
          seed: 12,
          y: 0.5,
          scale: 1.1,
          horizon: 0.55,
        },
      ),
  },
  {
    key: "newborn-3",
    size: PORTRAIT,
    alt: "Demo image: newborn wearing a delicate flower crown, swaddled in sage fabric",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.sage,
        () =>
          newbornBundle(id, {
            skin: SKIN[3],
            fabric: "#dfe6d6",
            fabricDark: "#bfcbb2",
            hat: "#fff",
            basket: false,
            crown: true,
          }),
        { seed: 13, bokeh: ["#ffffff", "#f3e6c9"] },
      ),
  },
  {
    key: "newborn-4",
    size: LANDSCAPE,
    alt: "Demo image: newborn in a knitted bonnet sleeping in a basket against a warm peach backdrop",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.peach,
        () => newbornBundle(id, { skin: SKIN[1], fabric: "#fbefe6", fabricDark: "#ebcdb8", hat: "#e9d7c3" }),
        {
          seed: 14,
          scale: 0.95,
          x: 0.55,
        },
      ),
  },
  // ---- milestone ----
  {
    key: "milestone-1",
    size: PORTRAIT,
    alt: "Demo image: wooden alphabet blocks marking a six-month milestone beside a pastel balloon",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.sky,
        () =>
          `${block(-330, 60, 170, "#9fc7dd", "6")}${block(-120, 60, 170, "#f0b7a4", "M")}${balloon(id, 230, -330, 110, "#f4cdd6", [150, 210])}${teddy(id, 200, 60, 0.75)}`,
        {
          seed: 21,
        },
      ),
  },
  {
    key: "milestone-2",
    size: LANDSCAPE,
    alt: "Demo image: a soft teddy bear sitting next to a balloon for a first birthday milestone",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.lilac,
        () =>
          `${teddy(id, -120, 0, 1)}${balloon(id, 260, -260, 120, "#c9b8ea", [200, 220])}${balloon(id, 400, -180, 90, "#fbe3a3", [210, 220])}`,
        {
          seed: 22,
          y: 0.6,
        },
      ),
  },
  {
    key: "milestone-3",
    size: PORTRAIT,
    alt: "Demo image: a stacking ring toy and letter blocks celebrating a nine-month milestone",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.cream,
        () =>
          `${stackRings(-160, 190, 1, ["#9fc7dd", "#bfe0c6", "#fbe39a", "#f6b9a4", "#d9b8e3"])}${block(60, 30, 160, "#e9b98a", "9")}`,
        {
          seed: 23,
        },
      ),
  },
  {
    key: "milestone-4",
    size: LANDSCAPE,
    alt: "Demo image: three pastel blocks spelling ONE with a balloon garland",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.peach,
        () =>
          `${block(-330, 20, 180, "#f2b5c4", "O")}${block(-90, 20, 180, "#a9d3e8", "N")}${block(150, 20, 180, "#f6d98c", "E")}`,
        {
          seed: 24,
          after: (w, h) =>
            `${balloon(id, w * 0.12, h * 0.22, 70, "#f6c9d3", [w * 0.1, h * 0.55])}${balloon(id, w * 0.88, h * 0.2, 80, "#c8e2f0", [w * 0.86, h * 0.55])}`,
        },
      ),
  },
  // ---- cake smash ----
  {
    key: "cake-smash-1",
    size: PORTRAIT,
    alt: "Demo image: a pink drip cake with a number one candle under festive bunting",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.blush,
        (r) => cake(id, 0, 0, 1, { sponge: "#f8e6d8", frosting: "#f6c3cf", drip: "#f2a9ba", r }),
        {
          seed: 31,
          y: 0.6,
          after: (w, h) => bunting(w, h * 0.08, ["#f6b6c8", "#fbe39a", "#9fd3e6", "#c7b5ea"]),
        },
      ),
  },
  {
    key: "cake-smash-2",
    size: LANDSCAPE,
    alt: "Demo image: a happily smashed first birthday cake with crumbs and sprinkles",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.sky,
        (r) =>
          cake(id, 0, 0, 0.95, { sponge: "#fbe9cf", frosting: "#bfe0f0", drip: "#9fcbe3", smashed: true, r }),
        {
          seed: 32,
          y: 0.58,
        },
      ),
  },
  {
    key: "cake-smash-3",
    size: PORTRAIT,
    alt: "Demo image: a two-tier lavender celebration cake with balloons",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.lilac,
        (r) => cake(id, 0, 60, 0.9, { sponge: "#f7efe6", frosting: "#d9c8f0", drip: "#c3aee6", tiers: 2, r }),
        {
          seed: 33,
          y: 0.62,
          after: (w, h) =>
            `${balloon(id, w * 0.18, h * 0.16, 85, "#f4cdd6", [w * 0.2, h * 0.5])}${balloon(id, w * 0.82, h * 0.14, 95, "#fbe39a", [w * 0.8, h * 0.5])}`,
        },
      ),
  },
  {
    key: "cake-smash-4",
    size: LANDSCAPE,
    alt: "Demo image: a peach cake with a glowing candle and bunting in a bright studio",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.peach,
        (r) => cake(id, 0, 0, 0.9, { sponge: "#fdf1e4", frosting: "#ffd2b8", drip: "#f7b796", r }),
        {
          seed: 34,
          y: 0.6,
          after: (w, h) => bunting(w, h * 0.06, ["#ffd2b8", "#bfe0f0", "#fbe39a", "#f6b6c8"], 40),
        },
      ),
  },
  // ---- maternity ----
  {
    key: "maternity-1",
    size: PORTRAIT,
    alt: "Demo image: silhouette of an expectant mother cradling her bump at sunset",
    svg: (id, [w, h]) =>
      outdoorScene(
        id,
        [w, h],
        SUNSET,
        (W, H, hz) =>
          `<g transform="translate(${W * 0.45} ${hz - H * 0.2}) scale(${H / 1500})">${maternitySilhouette(id, "#3b2a2c", "#ffd9b0")}</g>`,
        {
          seed: 41,
          sunX: 0.62,
        },
      ),
  },
  {
    key: "maternity-2",
    size: LANDSCAPE,
    alt: "Demo image: expectant mother in a flowing gown backlit by window light",
    svg: (id, sz) =>
      studioScene(id, sz, P.cream, () => maternitySilhouette(id, "#6b5450", "#fff6e6"), {
        seed: 42,
        y: 0.42,
        scale: 0.85,
        x: 0.62,
        lightX: 0.7,
        lightY: 0.3,
        before: (w, h) =>
          `<rect x="${w * 0.42}" y="${h * 0.05}" width="${w * 0.4}" height="${h * 0.62}" fill="#fffaf0" opacity="0.85"/><line x1="${w * 0.62}" y1="${h * 0.05}" x2="${w * 0.62}" y2="${h * 0.67}" stroke="#e5d6c4" stroke-width="10"/><line x1="${w * 0.42}" y1="${h * 0.36}" x2="${w * 0.82}" y2="${h * 0.36}" stroke="#e5d6c4" stroke-width="10"/><path d="M${w * 0.38} 0 Q ${w * 0.46} ${h * 0.5} ${w * 0.36} ${h * 0.8} L ${w * 0.46} ${h * 0.8} Q ${w * 0.5} ${h * 0.4} ${w * 0.46} 0 Z" fill="#ffffff" opacity="0.5"/>`,
      }),
  },
  {
    key: "maternity-3",
    size: PORTRAIT,
    alt: "Demo image: maternity portrait silhouette in a meadow at dusk",
    svg: (id, [w, h]) =>
      outdoorScene(
        id,
        [w, h],
        DUSK,
        (W, H, hz) =>
          `<g transform="translate(${W * 0.5} ${hz - H * 0.18}) scale(${H / 1450})">${maternitySilhouette(id, "#2f2430", "#f6d4e4")}</g>`,
        {
          seed: 43,
          sunX: 0.35,
        },
      ),
  },
  {
    key: "maternity-4",
    size: LANDSCAPE,
    alt: "Demo image: a pair of tiny baby shoes and a knitted toy waiting for a new arrival",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.blush,
        () => `
        ${shadow(id, 0, 120, 420, 40)}
        ${shoe(-150, 20, 1.15, "#f7dce1", "#e3a3b2")}${shoe(130, 40, 1.15, "#f7dce1", "#e3a3b2", true)}
        ${teddy(id, 420, -40, 0.55, "#e9d2bf")}`,
        { seed: 44, y: 0.6 },
      ),
  },
  // ---- family ----
  {
    key: "family-1",
    size: LANDSCAPE,
    alt: "Demo image: silhouettes of two parents and a child holding hands at golden hour",
    svg: (id, sz) =>
      outdoorScene(
        id,
        sz,
        GOLDEN,
        (w, h, hz) => {
          const base = hz + h * 0.12;
          const c = "#3a2c24";
          return `${person(w * 0.38, base, h * 0.5, c, { armR: [w * 0.445, base - h * 0.21] })}${person(w * 0.5, base, h * 0.27, c, { child: true, armL: [w * 0.455, base - h * 0.205], armR: [w * 0.545, base - h * 0.2] })}${person(w * 0.62, base, h * 0.46, c, { dress: true, armL: [w * 0.555, base - h * 0.2] })}`;
        },
        { seed: 51, sunX: 0.5 },
      ),
  },
  {
    key: "family-2",
    size: PORTRAIT,
    alt: "Demo image: two pairs of grown-up shoes and a tiny pair of baby shoes lined up on a wooden floor",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.cream,
        () => `
        ${shadow(id, 0, 150, 470, 46)}
        ${shoe(-230, 0, 1.2, "#8b6a55", "#6e5241")}
        ${shoe(70, 15, 1.08, "#e2c9b8", "#c9a893")}
        ${shoe(300, 60, 0.62, "#f6d6dc", "#e3a3b2")}`,
        { seed: 52, y: 0.62, horizon: 0.6 },
      ),
  },
  {
    key: "family-3",
    size: LANDSCAPE,
    alt: "Demo image: a family of four walking together through a meadow at dusk",
    svg: (id, sz) =>
      outdoorScene(
        id,
        sz,
        DUSK,
        (w, h, hz) => {
          const base = hz + h * 0.1;
          const c = "#2f2430";
          return `${person(w * 0.3, base, h * 0.46, c, { armR: [w * 0.355, base - h * 0.19] })}${person(w * 0.41, base, h * 0.25, c, { child: true, armL: [w * 0.365, base - h * 0.19], armR: [w * 0.455, base - h * 0.17] })}${person(w * 0.51, base, h * 0.2, c, { child: true, armL: [w * 0.465, base - h * 0.17], armR: [w * 0.565, base - h * 0.19] })}${person(w * 0.63, base, h * 0.43, c, { dress: true, armL: [w * 0.575, base - h * 0.19] })}`;
        },
        { seed: 53, sunX: 0.75 },
      ),
  },
  {
    key: "family-4",
    size: PORTRAIT,
    alt: "Demo image: a family picnic blanket with a wicker basket, a teddy bear and baby shoes at golden hour",
    svg: (id, sz) =>
      outdoorScene(
        id,
        sz,
        GOLDEN,
        (w, h, hz) => {
          const s = w / 1000;
          return `<g transform="translate(${w * 0.5} ${hz + h * 0.14}) scale(${s})">
          ${shadow(id, 0, 60, 460, 50, 0.3)}
          <path d="M-460 40 L 430 -20 L 470 150 L -420 210 Z" fill="#f3e3d3"/>
          ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-440 + i * 150} ${38 - i * 10} L ${-400 + i * 150} ${208 - i * 10}" stroke="#e3a3b2" stroke-width="22" opacity="0.6"/>`).join("")}
          <path d="M-450 90 L 445 30" stroke="#e3a3b2" stroke-width="22" opacity="0.6"/>
          <g transform="translate(-230 -40)"><path d="M-130 0 L 130 0 L 110 120 L -110 120 Z" fill="#b98d62"/>
            ${[25, 55, 85].map((y) => `<line x1="-125" y1="${y}" x2="125" y2="${y}" stroke="#000" stroke-opacity="0.12" stroke-width="6"/>`).join("")}
            <path d="M-100 0 Q 0 -150 100 0" fill="none" stroke="#9c7450" stroke-width="16"/></g>
          ${teddy(id, 140, -60, 0.55)}
          ${shoe(330, 80, 0.6, "#f6d6dc", "#e3a3b2")}
        </g>`;
        },
        { seed: 54, sunX: 0.7 },
      ),
  },
  // ---- heroes & studio ----
  {
    key: "hero-home",
    size: HERO,
    alt: "Demo image: a sleeping newborn in a woven basket in a softly lit photography studio",
    svg: (id, sz) =>
      studioScene(
        id,
        sz,
        P.blush,
        () => newbornBundle(id, { skin: SKIN[1], fabric: "#fbf3ea", fabricDark: "#e8d4c4", hat: "#f2c9cf" }),
        {
          seed: 61,
          x: 0.66,
          y: 0.66,
          scale: 1.3,
          lightX: 0.75,
          lightY: 0.15,
          bokehCount: 18,
        },
      ),
  },
  {
    key: "studio",
    size: LANDSCAPE,
    alt: "Demo image: a bright photography studio with a seamless backdrop, posing beanbag and softbox light",
    svg: (id, [w, h]) => {
      const r = rng(71);
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs(id, P.cream)}${studioInterior(id, w, h, r)}${finish(id, w, h)}</svg>`;
    },
  },
];

/* Category heroes: wide crops of category scenes. */
const HERO_SOURCES = {
  "hero-newborn": "newborn-4",
  "hero-milestone": "milestone-2",
  "hero-cake-smash": "cake-smash-4",
  "hero-maternity": "maternity-2",
  "hero-family": "family-1",
};

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const manifest = {};
  const rendered = {};

  for (const scene of SCENES) {
    const svg = scene.svg(scene.key.replace(/[^a-z0-9]/gi, ""), scene.size);
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    rendered[scene.key] = png;
    await addImage(manifest, scene.key, png, scene.alt);
  }

  for (const [key, source] of Object.entries(HERO_SOURCES)) {
    const src = SCENES.find((s) => s.key === source);
    const [w, h] = src.size;
    const cropH = Math.round(w * (9 / 16));
    const top = Math.max(0, Math.round((h - cropH) / 2));
    const png = await sharp(rendered[source])
      .extract({ left: 0, top, width: w, height: Math.min(cropH, h) })
      .png()
      .toBuffer();
    await addImage(manifest, key, png, src.alt);
  }

  // Open Graph default image (JPEG for widest crawler support).
  await sharp(rendered["hero-home"])
    .resize(1200, 630, { fit: "cover", position: "right" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ROOT, "public/og-default.jpg"));

  await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Generated ${Object.keys(manifest).length} demo images in ${path.relative(ROOT, OUT_DIR)}`);
}

async function addImage(manifest, key, png, alt) {
  const image = sharp(png);
  const { width, height } = await image.metadata();
  const file = `${key}.webp`;
  await image.webp({ quality: 80, effort: 5 }).toFile(path.join(OUT_DIR, file));
  const blur = await sharp(png).resize(16).webp({ quality: 40 }).toBuffer();
  manifest[key] = {
    src: `/images/demo/${file}`,
    width,
    height,
    alt,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
