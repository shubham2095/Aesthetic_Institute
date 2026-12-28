// The type is read from the file itself, never trusted from the browser. SVG is refused: it can carry scripts.
const starts = (buffer, bytes, offset = 0) => bytes.every((byte, i) => buffer[offset + i] === byte);
const ascii = (buffer, from, to) => buffer.subarray(from, to).toString('latin1');

const detectFileType = (buffer) => {
  if (starts(buffer, [0xff, 0xd8, 0xff])) return { mime: 'image/jpeg', extension: '.jpg' };
  if (starts(buffer, [0x89, 0x50, 0x4e, 0x47])) return { mime: 'image/png', extension: '.png' };
  if (ascii(buffer, 0, 4) === 'RIFF' && ascii(buffer, 8, 12) === 'WEBP') return { mime: 'image/webp', extension: '.webp' };
  if (ascii(buffer, 0, 4) === 'GIF8') return { mime: 'image/gif', extension: '.gif' };
  if (ascii(buffer, 4, 8) === 'ftyp') {
    return /avif|avis/.test(ascii(buffer, 8, 12))
      ? { mime: 'image/avif', extension: '.avif' }
      : { mime: 'video/mp4', extension: '.mp4' };
  }
  if (starts(buffer, [0x1a, 0x45, 0xdf, 0xa3])) return { mime: 'video/webm', extension: '.webm' };
  return null;
};

module.exports = { detectFileType };
