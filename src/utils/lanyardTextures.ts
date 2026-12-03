export interface LanyardTextures {
  frontImage: string;
  backImage: string;
  strapImage: string;
}

const CARD_W = 1024;
const CARD_H = 1440;

const drawGridTexture = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
  ctx.save();
  ctx.fillStyle = 'rgba(215, 226, 234, 0.05)';
  const step = 28;
  for (let y = 24; y < h; y += step) {
    for (let x = 24; x < w; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
};

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
};

const loadPortrait = (src: string): Promise<HTMLImageElement | null> =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const createFrontTexture = (portrait: HTMLImageElement | null): string => {
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return './abhijeet_avatar.png';

  // Dark editorial card base
  const bg = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  bg.addColorStop(0, '#14141A');
  bg.addColorStop(0.55, '#0F0F14');
  bg.addColorStop(1, '#12131A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Subtle ambient cyan & purple glow
  const glow1 = ctx.createRadialGradient(CARD_W * 0.2, CARD_H * 0.25, 20, CARD_W * 0.2, CARD_H * 0.25, 520);
  glow1.addColorStop(0, 'rgba(34, 211, 238, 0.14)');
  glow1.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  const glow2 = ctx.createRadialGradient(CARD_W * 0.85, CARD_H * 0.72, 20, CARD_W * 0.85, CARD_H * 0.72, 480);
  glow2.addColorStop(0, 'rgba(168, 85, 247, 0.14)');
  glow2.addColorStop(1, 'rgba(168, 85, 247, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  drawGridTexture(ctx, CARD_W, CARD_H);

  // Top pass metadata below the punch slot (slot sits near top ~6% of card)
  ctx.save();
  ctx.fillStyle = '#22d3ee';
  ctx.beginPath();
  ctx.arc(76, 178, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = 'rgba(215, 226, 234, 0.85)';
  ctx.textBaseline = 'middle';
  ctx.fillText('ENGINEER PASS • 2027', 98, 179);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(148, 163, 184, 0.75)';
  ctx.fillText('ID // 007', CARD_W - 64, 179);
  ctx.restore();

  // Portrait framed neatly between header and footer plate
  if (portrait) {
    const topY = 225;
    const availH = CARD_H - topY - 260;
    const scale = Math.min((CARD_W * 0.9) / portrait.width, availH / portrait.height);
    const drawW = portrait.width * scale;
    const drawH = portrait.height * scale;
    const drawX = (CARD_W - drawW) / 2;
    const drawY = topY + (availH - drawH) / 2 + 24;

    ctx.save();
    drawRoundedRect(ctx, 48, 222, CARD_W - 96, CARD_H - 470, 36);
    ctx.clip();
    ctx.drawImage(portrait, drawX, drawY, drawW, drawH);

    // Subtle bottom vignette into footer card
    const fade = ctx.createLinearGradient(0, CARD_H - 470, 0, CARD_H - 245);
    fade.addColorStop(0, 'rgba(15, 15, 20, 0)');
    fade.addColorStop(1, 'rgba(15, 15, 20, 0.92)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, CARD_H - 470, CARD_W, 225);
    ctx.restore();
  }

  // Bottom name plate matching replaced card design
  ctx.save();
  drawRoundedRect(ctx, 48, CARD_H - 244, CARD_W - 96, 192, 34);
  ctx.fillStyle = 'rgba(10, 10, 14, 0.88)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 42px Kanit, system-ui, sans-serif';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('ABHIJEET GOSWAMI', 84, CARD_H - 150);

  ctx.fillStyle = '#22d3ee';
  ctx.font = '600 26px Kanit, system-ui, sans-serif';
  ctx.fillText('Data Science & AI Engineer', 84, CARD_H - 98);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('MITAOE', CARD_W - 84, CARD_H - 126);
  ctx.restore();

  // Outer hairline border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, CARD_W - 4, CARD_H - 4);

  return canvas.toDataURL('image/png');
};

const createBackTexture = (): string => {
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const bg = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  bg.addColorStop(0, '#101016');
  bg.addColorStop(1, '#161620');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  drawGridTexture(ctx, CARD_W, CARD_H);

  // Accent top-right glow
  const glow = ctx.createRadialGradient(CARD_W * 0.8, CARD_H * 0.25, 20, CARD_W * 0.8, CARD_H * 0.25, 450);
  glow.addColorStop(0, 'rgba(34, 211, 238, 0.12)');
  glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  ctx.save();
  // Header below slot
  ctx.fillStyle = '#22d3ee';
  ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('VERIFIED CREDENTIAL', 72, 210);

  ctx.fillStyle = '#D7E2EA';
  ctx.font = '900 66px Kanit, system-ui, sans-serif';
  ctx.fillText('ABHIJEET', 72, 295);
  ctx.fillText('GOSWAMI', 72, 365);

  // Divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(72, 420);
  ctx.lineTo(CARD_W - 72, 420);
  ctx.stroke();

  // Focus Pillars
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('CORE FOCUS', 72, 480);

  const pillars = [
    { label: 'Deterministic Network AI', color: '#c084fc' },
    { label: 'Verified Full-Stack Systems', color: '#22d3ee' },
    { label: 'Interactive 3D Web & Audio', color: '#f472b6' },
    { label: 'Data Science & ML Pipelines', color: '#34d399' },
  ];

  pillars.forEach((p, idx) => {
    const y = 550 + idx * 88;
    drawRoundedRect(ctx, 72, y - 42, CARD_W - 144, 66, 20);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.stroke();

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(108, y - 9, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 28px Kanit, system-ui, sans-serif';
    ctx.fillText(p.label, 134, y);
  });

  // Stats / Credentials Box
  drawRoundedRect(ctx, 72, 940, CARD_W - 144, 210, 28);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.25)';
  ctx.stroke();

  ctx.fillStyle = '#22d3ee';
  ctx.font = '800 54px Kanit, system-ui, sans-serif';
  ctx.fillText('21+', 112, 1030);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('VERIFIED CERTIFICATIONS', 112, 1075);
  ctx.fillStyle = 'rgba(215, 226, 234, 0.7)';
  ctx.font = '400 22px Kanit, system-ui, sans-serif';
  ctx.fillText('Anthropic • Cisco • IBM SkillsBuild', 112, 1118);

  // Bottom bar
  ctx.fillStyle = 'rgba(215, 226, 234, 0.55)';
  ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('PUNE, INDIA • MITAOE', 72, CARD_H - 96);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#22d3ee';
  ctx.fillText('CLICK TO FLIP ↻', CARD_W - 72, CARD_H - 96);
  ctx.restore();

  return canvas.toDataURL('image/png');
};

const createStrapTexture = (): string => {
  const w = 512;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#14141B';
  ctx.fillRect(0, 0, w, h);

  // Top & bottom subtle accent edge stripes
  ctx.fillStyle = 'rgba(34, 211, 238, 0.35)';
  ctx.fillRect(0, 8, w, 3);
  ctx.fillRect(0, h - 11, w, 3);

  // Repeating woven badge text along strap
  ctx.fillStyle = 'rgba(215, 226, 234, 0.78)';
  ctx.font = '700 28px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText('ABHIJEET  •  DATA SCIENCE & AI  •', w / 2, h / 2);

  return canvas.toDataURL('image/png');
};

export async function generateLanyardTextures(portraitSrc = './abhijeet_avatar.png'): Promise<LanyardTextures> {
  try {
    await document.fonts?.ready;
  } catch {
    // proceed with system fonts if font readiness check fails
  }
  const portrait = await loadPortrait(portraitSrc);
  return {
    frontImage: createFrontTexture(portrait),
    backImage: createBackTexture(),
    strapImage: createStrapTexture(),
  };
}
