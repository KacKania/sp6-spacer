const DIPLOMA_COLORS = {
  bg: '#f8fafc',
  cardBadge: '#e8f2fa',
  primary: '#0b5a93',
  secondary: '#eab308',
  accentText: '#a16207',
  textMain: '#0f172a',
  textMuted: '#475569',
  textFooter: '#64748b',
  line: '#cbd5e1',
};

function roundRectPath(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function loadImageSafe(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    const isSameOriginOrRelative =
      src.startsWith('/') || src.startsWith('./') || src.startsWith(window.location.origin);
    if (!isSameOriginOrRelative) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (blob) return resolve(blob);
        try {
          const dataUrl = canvas.toDataURL('image/png');
          resolve(dataUrlToBlob(dataUrl));
        } catch (err) {
          reject(err);
        }
      }, 'image/png');
      return;
    }

    try {
      const dataUrl = canvas.toDataURL('image/png');
      resolve(dataUrlToBlob(dataUrl));
    } catch (err) {
      reject(err);
    }
  });
}

function dataUrlToBlob(dataUrl) {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export async function downloadExplorerDiploma({ childName, school, foundCount, totalCount }) {
  const width = 1200;
  const height = 800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Brak dostępu do kontekstu Canvas.');
  }

  ctx.fillStyle = DIPLOMA_COLORS.bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = DIPLOMA_COLORS.primary;
  ctx.lineWidth = 10;
  ctx.strokeRect(32, 32, width - 64, height - 64);

  ctx.strokeStyle = DIPLOMA_COLORS.secondary;
  ctx.lineWidth = 4;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  const logoImg = await loadImageSafe(school?.logo);
  if (logoImg) {
    ctx.drawImage(logoImg, 90, 85, 110, 110);
  } else {
    ctx.fillStyle = DIPLOMA_COLORS.cardBadge;
    roundRectPath(ctx, 90, 85, 110, 110, 20);
    ctx.fill();
    ctx.fillStyle = DIPLOMA_COLORS.primary;
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SP 6', 145, 152);
  }

  ctx.fillStyle = DIPLOMA_COLORS.accentText;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  const city = (school?.city || '').toUpperCase();
  const slogan = (school?.slogan || '').toUpperCase();
  const headerLine = [city, slogan].filter(Boolean).join(' • ');
  if (headerLine) {
    ctx.fillText(headerLine, width / 2, 118);
  }

  ctx.fillStyle = DIPLOMA_COLORS.textMain;
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(school?.name || 'Szkoła Podstawowa nr 6', width / 2, 165);

  ctx.fillStyle = DIPLOMA_COLORS.primary;
  ctx.font = 'bold 54px sans-serif';
  ctx.fillText('DYPLOM ODKRYWCY', width / 2, 275);

  ctx.fillStyle = DIPLOMA_COLORS.textMuted;
  ctx.font = '24px sans-serif';
  ctx.fillText('przyznany dla:', width / 2, 340);

  const cleanName = (childName || '').trim() || 'Młody Odkrywca';
  ctx.fillStyle = DIPLOMA_COLORS.textMain;
  ctx.font = 'bold 58px sans-serif';
  ctx.fillText(cleanName, width / 2, 420);

  ctx.strokeStyle = DIPLOMA_COLORS.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(280, 448);
  ctx.lineTo(width - 280, 448);
  ctx.stroke();

  ctx.fillStyle = DIPLOMA_COLORS.accentText;
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('Odznaka: Honorowy Odkrywca SP6 w Zawierciu', width / 2, 520);

  ctx.fillStyle = DIPLOMA_COLORS.textMuted;
  ctx.font = '22px sans-serif';
  ctx.fillText(
    `Odkryte punkty w wirtualnym spacerze: ${foundCount} z ${totalCount}`,
    width / 2,
    565
  );

  ctx.fillStyle = DIPLOMA_COLORS.textFooter;
  ctx.font = '18px sans-serif';
  ctx.fillText(`${school?.address || ''} • tel. ${school?.phone || ''}`, width / 2, 710);

  const blob = await canvasToPngBlob(canvas);
  const url = URL.createObjectURL(blob);

  const slug = cleanName
    .toLowerCase()
    .replace(/[^a-z0-9ąćęłńóśźż]+/gi, '-')
    .replace(/^-|-$/g, '');

  const link = document.createElement('a');
  link.download = `dyplom-sp6-${slug || 'odkrywca'}.png`;
  link.href = url;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1500);
}