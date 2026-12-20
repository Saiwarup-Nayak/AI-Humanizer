import mammoth from 'mammoth';
// The package root executes a bundled demo when imported from ESM; use its parser entry directly.
import pdf from 'pdf-parse/lib/pdf-parse.js';

export async function extractText(buffer, extension) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) throw new Error('EXTRACTION_EMPTY_FILE: File has no data.');
  try {
    let text = '';
    if (extension === 'docx') text = (await mammoth.extractRawText({ buffer })).value;
    else if (extension === 'pdf') text = (await pdf(buffer)).text;
    else throw new Error('Unsupported extraction format.');
    text = String(text ?? '').trim();
    if (!text) throw new Error(extension === 'pdf' ? 'SCANNED_PDF: No extractable text was found; OCR is not enabled.' : 'EXTRACTION_EMPTY: The document contains no readable text.');
    return text;
  } catch (error) {
    if (/SCANNED_PDF|EXTRACTION_EMPTY/.test(error.message)) throw error;
    if (/password|encrypted/i.test(error.message)) throw new Error('PASSWORD_PROTECTED: Password-protected documents are not supported.');
    if (extension === 'pdf' && buffer.toString('latin1').includes('/Subtype /Image')) throw new Error('SCANNED_PDF: The PDF appears image-based and has no extractable text; OCR is not enabled.');
    throw new Error(`EXTRACTION_FAILED: The document is corrupted or unreadable. ${error.message}`);
  }
}
