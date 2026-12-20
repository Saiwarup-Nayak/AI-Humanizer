const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED = new Map([
  ['pdf', new Set(['application/pdf'])],
  ['docx', new Set(['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/octet-stream'])],
]);

export function sanitizeFilename(value = 'document') {
  return String(value).normalize('NFKC').replace(/[<>:"/\\|?*\x00-\x1F]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 120) || 'document';
}

export function detectSignature(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 4) return 'unknown';
  if (buffer.subarray(0, 5).toString('ascii') === '%PDF-') return 'pdf';
  if (buffer[0] === 0x50 && buffer[1] === 0x4b && [0x03, 0x05, 0x07].includes(buffer[2])) return 'docx';
  return 'unknown';
}

export function validateInput(input, options = {}) {
  const maxBytes = (options.maxFileSizeMB ?? 10) * 1024 * 1024;
  const errors = [];
  const title = String(input?.documentTitle ?? '').trim();
  const receiverName = String(input?.receiverName ?? '').trim();
  const receiverEmail = String(input?.receiverEmail ?? '').trim();
  const file = input?.file;
  if (!title) errors.push('Document title is required.');
  if (!receiverName) errors.push('Receiver name is required.');
  if (!EMAIL_RE.test(receiverEmail)) errors.push('Enter a valid receiver email address.');
  if (!file?.buffer) errors.push('Upload a PDF or DOCX document.');
  if (file?.buffer && !Buffer.isBuffer(file.buffer)) errors.push('Uploaded file data is invalid.');
  if (Buffer.isBuffer(file?.buffer)) {
    const extension = String(file.fileName ?? '').split('.').pop().toLowerCase();
    const signature = detectSignature(file.buffer);
    if (!ALLOWED.has(extension)) errors.push('Unsupported file type. Upload a .pdf or .docx file.');
    else if (!ALLOWED.get(extension).has(String(file.mimeType ?? '').toLowerCase())) errors.push(`MIME type does not match a supported ${extension.toUpperCase()} document.`);
    if (file.buffer.length === 0) errors.push('The uploaded file is empty.');
    if (file.buffer.length > maxBytes) errors.push(`The file exceeds the ${options.maxFileSizeMB ?? 10} MB limit.`);
    if (signature !== 'unknown' && extension !== signature) errors.push('The file signature does not match its extension.');
    if (signature === 'unknown' && file.buffer.length > 0) errors.push('The file signature is not a valid PDF or DOCX container.');
  }
  return { valid: errors.length === 0, errors, normalized: { documentTitle: title, receiverName, receiverEmail, safeTitle: sanitizeFilename(title) } };
}
