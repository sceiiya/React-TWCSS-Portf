const MEME_FONT_STACK = 'Impact, Haettenschweiler, "Arial Black", sans-serif';

function wrapLine(ctx, text, maxWidth) {
  if (!text) return [];

  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const lines = [];
  let current = '';

  const pushBrokenWord = (word) => {
    let chunk = '';
    for (const char of word) {
      const candidate = chunk + char;
      if (ctx.measureText(candidate).width <= maxWidth || chunk === '') {
        chunk = candidate;
      } else {
        lines.push(chunk);
        chunk = char;
      }
    }
    current = chunk;
  };

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else if (!current) {
      pushBrokenWord(word);
    } else {
      lines.push(current);
      if (ctx.measureText(word).width <= maxWidth) {
        current = word;
      } else {
        pushBrokenWord(word);
      }
    }
  }

  if (current) lines.push(current);
  return lines;
}

function drawOutlinedText(ctx, lines, x, startY, lineHeight, fillColor, outlineColor, outlineWidth) {
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  ctx.fillStyle = fillColor;
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = outlineWidth;

  lines.forEach((line, index) => {
    const y = startY + index * lineHeight;
    if (outlineWidth > 0) {
      ctx.strokeText(line, x, y);
    }
    ctx.fillText(line, x, y);
  });
}

export function renderMemeToCanvas(canvas, image, options) {
  const {
    topText = '',
    bottomText = '',
    extraText = '',
    fontSize = 48,
    fillColor = '#ffffff',
    outlineColor = '#000000',
    outlineWidth = 6,
    uppercase = true,
  } = options;

  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(image, 0, 0, width, height);

  const padding = Math.round(width * 0.04);
  const maxTextWidth = width - padding * 2;
  const normalize = (value) => {
    const trimmed = value.trim();
    return uppercase ? trimmed.toUpperCase() : trimmed;
  };

  let scaledFontSize = Math.max(12, Math.round((fontSize / 500) * width));
  let scaledOutline = Math.max(0, (outlineWidth / 500) * width);
  let lineHeight = Math.round(scaledFontSize * 1.15);
  let topLines = [];
  let extraLines = [];
  let bottomLines = [];

  const measureBlocks = () => {
    ctx.font = `700 ${scaledFontSize}px ${MEME_FONT_STACK}`;
    ctx.textBaseline = 'top';
    topLines = wrapLine(ctx, normalize(topText), maxTextWidth);
    extraLines = wrapLine(ctx, normalize(extraText), maxTextWidth);
    bottomLines = wrapLine(ctx, normalize(bottomText), maxTextWidth);
    const gap = Math.round(lineHeight * 0.35);
    const used =
      padding * 2 +
      topLines.length * lineHeight +
      extraLines.length * lineHeight +
      bottomLines.length * lineHeight +
      (topLines.length && extraLines.length ? gap : 0) +
      (extraLines.length && bottomLines.length ? gap : 0) +
      (topLines.length && bottomLines.length && !extraLines.length ? gap : 0);
    return used <= height;
  };

  while (!measureBlocks() && scaledFontSize > 12) {
    scaledFontSize -= 1;
    scaledOutline = Math.max(0, scaledOutline * 0.96);
    lineHeight = Math.round(scaledFontSize * 1.15);
  }

  if (topLines.length) {
    drawOutlinedText(
      ctx,
      topLines,
      width / 2,
      padding,
      lineHeight,
      fillColor,
      outlineColor,
      scaledOutline,
    );
  }

  if (extraLines.length) {
    const extraHeight = extraLines.length * lineHeight;
    const topBlock = topLines.length ? padding + topLines.length * lineHeight : padding;
    const bottomBlock = bottomLines.length
      ? height - padding - bottomLines.length * lineHeight
      : height - padding;
    const centered = (height - extraHeight) / 2;
    const minY = topBlock + Math.round(lineHeight * 0.25);
    const maxY = bottomBlock - extraHeight - Math.round(lineHeight * 0.25);
    const extraY = Math.min(Math.max(centered, minY), Math.max(minY, maxY));

    drawOutlinedText(
      ctx,
      extraLines,
      width / 2,
      extraY,
      lineHeight,
      fillColor,
      outlineColor,
      scaledOutline,
    );
  }

  if (bottomLines.length) {
    const blockHeight = bottomLines.length * lineHeight;
    drawOutlinedText(
      ctx,
      bottomLines,
      width / 2,
      Math.max(padding, height - padding - blockHeight),
      lineHeight,
      fillColor,
      outlineColor,
      scaledOutline,
    );
  }

  return canvas;
}

export function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('PNG export failed. The canvas may be blocked by CORS.'));
        return;
      }
      resolve(blob);
    }, 'image/png');
  });
}

export function downloadBlob(blob, filename) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

export function buildMemeFilename(name) {
  const slug = (name || 'meme')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `${slug || 'meme'}.png`;
}
