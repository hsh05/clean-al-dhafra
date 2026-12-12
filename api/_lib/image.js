// Checks an uploaded photo and strips metadata (EXIF, GPS, XMP, text)
// from it. The browser already re-encodes photos as JPEG, which drops
// metadata; this is a second line of defence for anything sent directly.

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

// Returns "jpeg", "png", "webp" or null, judged by the file's first bytes.
function sniff(buf) {
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpeg";
  if (buf.length > 8 && buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf.length > 12 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  return null;
}

// Parses "data:image/jpeg;base64,...." into { type, buf }, or returns an
// error code.
function decodeDataUrl(dataUrl) {
  if (typeof dataUrl !== "string") return { error: "photo_missing" };
  const m = /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=\s]+)$/.exec(dataUrl);
  if (!m) return { error: "bad_image" };
  const buf = Buffer.from(m[2], "base64");
  if (!buf.length) return { error: "bad_image" };
  if (buf.length > MAX_IMAGE_BYTES) return { error: "image_too_large" };
  const type = sniff(buf);
  if (!type) return { error: "bad_image" };
  return { type, buf };
}

// JPEG: drop APP1 (EXIF/XMP) and COM segments.
function stripJpeg(buf) {
  const out = [buf.slice(0, 2)];
  let i = 2;
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff) return buf; // not where we expect a marker: leave as is
    const marker = buf[i + 1];
    if (marker === 0xda) { out.push(buf.slice(i)); return Buffer.concat(out); } // start of scan
    if (marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) { out.push(buf.slice(i, i + 2)); i += 2; continue; }
    const len = buf.readUInt16BE(i + 2);
    const end = i + 2 + len;
    if (end > buf.length) return buf;
    if (marker !== 0xe1 && marker !== 0xfe) out.push(buf.slice(i, end));
    i = end;
  }
  return buf;
}

// PNG: drop eXIf and text chunks.
function stripPng(buf) {
  const drop = new Set(["eXIf", "tEXt", "iTXt", "zTXt", "tIME"]);
  const out = [buf.slice(0, 8)];
  let i = 8;
  while (i + 12 <= buf.length) {
    const len = buf.readUInt32BE(i);
    const type = buf.toString("ascii", i + 4, i + 8);
    const end = i + 12 + len;
    if (end > buf.length) return buf;
    if (!drop.has(type)) out.push(buf.slice(i, end));
    i = end;
    if (type === "IEND") break;
  }
  return Buffer.concat(out);
}

// WEBP: drop EXIF and XMP chunks and clear their flags.
function stripWebp(buf) {
  const out = [];
  let i = 12;
  while (i + 8 <= buf.length) {
    const type = buf.toString("ascii", i, i + 4);
    const len = buf.readUInt32LE(i + 4);
    const end = i + 8 + len + (len % 2);
    if (end > buf.length + 1) return buf;
    let chunk = buf.slice(i, Math.min(end, buf.length));
    if (type === "VP8X") { chunk = Buffer.from(chunk); chunk[8] &= ~0x0c; }
    if (type !== "EXIF" && type !== "XMP ") out.push(chunk);
    i = end;
  }
  const body = Buffer.concat(out);
  const head = Buffer.alloc(12);
  head.write("RIFF", 0, "ascii");
  head.writeUInt32LE(body.length + 4, 4);
  head.write("WEBP", 8, "ascii");
  return Buffer.concat([head, body]);
}

function stripMetadata(type, buf) {
  try {
    if (type === "jpeg") return stripJpeg(buf);
    if (type === "png") return stripPng(buf);
    if (type === "webp") return stripWebp(buf);
  } catch (e) { /* fall through */ }
  return buf;
}

module.exports = { MAX_IMAGE_BYTES, decodeDataUrl, stripMetadata, sniff };
