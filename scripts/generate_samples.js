import { Document, HeadingLevel, Packer, PageBreak, Paragraph } from 'docx';
import PDFDocument from 'pdfkit';
import { createWriteStream, mkdirSync, writeFileSync } from 'node:fs';
import { once } from 'node:events';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..'); const out = resolve(root, 'evidence', 'sample_documents'); mkdirSync(out, { recursive: true });
function safeWrite(path, data) {
  try { writeFileSync(path, data); }
  catch (error) {
    if (error.code !== 'EPERM') throw error;
    console.warn(`Retained locked existing fixture: ${path}`);
  }
}
const sections = [
  ['Harbour Weather Archive','Mira Sen opened the fictional North Quay archive on 12 March 2025. The ledger recorded 48 observations, including wind speeds of 17 km/h and rainfall of 26.4 mm. “The instruments tell us what memory forgets,” she wrote in her field notebook.'],
  ['Orchard Sensor Trial','In today’s fast-paced world, orchard monitoring plays a crucial role. Moreover, a comprehensive approach can unlock the potential of 36 low-power sensors. The trial began on 7 April 2025 and preserved every calibration value.'],
  ['Community Workshop','Jon Bell led three sessions for 27 fictional residents. Short demonstrations alternated with long discussions about maintenance, consent, and public access. No participant names were retained in the published dataset.'],
  ['Transit Model','Engineer Leela Varma compared Route 8 with Route 14 on 19 May 2025. The model used 1,250 simulated journeys; it did not use passenger records. Average delay fell from 11.2 minutes to 8.7 minutes.'],
  ['Editorial Notes','The evidence remains incomplete. Search snippets can indicate textual overlap, but they cannot certify originality. Client A therefore requires an editor to examine every unresolved passage before publication.'],
];
const expanded = sections.map(([title, body]) => [title, Array(8).fill(body).join('\n\n')]);
const doc = new Document({ sections: [{ children: expanded.flatMap(([title, body], i) => [new Paragraph({ text: title, heading: HeadingLevel.HEADING_1 }), new Paragraph(body), ...(i < expanded.length - 1 ? [new Paragraph({ children: [new PageBreak()] })] : [])]) }] });
safeWrite(resolve(out, 'five-page-sample.docx'), await Packer.toBuffer(doc));
const pdf = new PDFDocument({ autoFirstPage: false, info: { Title: 'Fictional five-page sample' } }); const pdfOutput = createWriteStream(resolve(out, 'five-page-sample.pdf')); pdf.pipe(pdfOutput);
for (const [title, body] of expanded) { pdf.addPage(); pdf.fontSize(20).fillColor('#17365D').text(title); pdf.moveDown().fontSize(11).fillColor('#111827').text(body, { lineGap: 5 }); } pdf.end(); await once(pdfOutput, 'finish');
const comparison = `${sections[1][1]}\n\nEDITORIAL TARGET:\nThirty-six low-power sensors were installed in the orchard on 7 April 2025. The team retained every calibration value and used the readings to monitor local conditions.`;
writeFileSync(resolve(out, 'before-after.txt'), comparison); writeFileSync(resolve(out, 'empty.txt'), ''); writeFileSync(resolve(out, 'corrupted.docx'), Buffer.from('This is deliberately not a ZIP container.')); writeFileSync(resolve(out, 'unsupported.csv'), 'name,value\nfictional,1\n');
const scanned = new PDFDocument(); const scannedOutput = createWriteStream(resolve(out, 'scanned-style-no-text.pdf')); scanned.pipe(scannedOutput);
const onePixelPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=', 'base64');
scanned.image(onePixelPng, 60, 80, { width: 490, height: 650 }); scanned.end(); await once(scannedOutput, 'finish');
console.log('Generated fictional DOCX/PDF and negative fixtures.');
