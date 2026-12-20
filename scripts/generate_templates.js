import { Document, Footer, Header, HeadingLevel, Packer, PageNumber, Paragraph, TextRun } from 'docx';
import * as XLSX from 'xlsx';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..'); const out = resolve(root, 'templates'); mkdirSync(out, { recursive: true });
const line = (text, options = {}) => new Paragraph({ ...options, children: [new TextRun({ text, font: 'Aptos', color: options.color ?? '1F2937', bold: options.bold })] });
const doc = new Document({ sections: [{
  properties: { page: { margin: { top: 900, right: 900, bottom: 900, left: 900 } } },
  headers: { default: new Header({ children: [line('{{CompanyName}}  |  CONTENT ORIGINALITY REPORT', { bold: true, color: '17365D' })] }) },
  footers: { default: new Footer({ children: [new Paragraph({ alignment: 'center', children: [new TextRun('Confidential • '), new TextRun({ children: [PageNumber.CURRENT] })] })] }) },
  children: [
    line('CLIENT A', { bold: true, color: '17365D' }), new Paragraph({ text: 'Content Humanization & Originality Report', heading: HeadingLevel.TITLE }), line('{{DocumentTitle}}', { bold: true }), line('Prepared for {{ReceiverName}} • {{ProcessingDate}}'), line('Run ID: {{RunId}}'),
    new Paragraph({ text: 'Processing Summary', heading: HeadingLevel.HEADING_1 }), line('Original AI-like score: {{OriginalAiScore}}    Final: {{FinalAiScore}}'), line('Original web similarity estimate: {{OriginalPlagiarismScore}}    Final: {{FinalPlagiarismScore}}'), line('Words: {{OriginalWordCount}} original / {{FinalWordCount}} final'), line('Chunks: {{TotalChunks}} total / {{RewrittenChunks}} rewritten / {{FlaggedChunks}} flagged'), line('Gemini tokens: {{TokensUsed}}    Searches: {{WebSearchCount}}    Coverage: {{SearchCoverage}}'),
    new Paragraph({ text: 'Originality Findings', heading: HeadingLevel.HEADING_1 }), line('{{MatchedSources}}'), new Paragraph({ text: 'Final Document', heading: HeadingLevel.HEADING_1 }), line('{{FinalContent}}'), new Paragraph({ text: 'Editor Review', heading: HeadingLevel.HEADING_1 }), line('{{EditorReviewNotes}}'),
    new Paragraph({ text: 'Important Disclaimer', heading: HeadingLevel.HEADING_1 }), line('The AI-like score is a deterministic style heuristic, not proof of authorship. Web similarity checks are limited by search coverage, snippets, and request budget and are not an official plagiarism certification. Unavailable or incomplete checks require editorial review.'),
  ],
}] });
writeFileSync(resolve(out, 'Report_Template.docx'), await Packer.toBuffer(doc));

const headers = ['Date & Time','Title of the Document','AI Content Found','Humanized Content','Plagiarism Found','Plagiarism-Free Content','Current Plagiarism %','Current AI %','Original AI %','Original Plagiarism %','Receiver Email','Status','Tokens Used','Run ID','Web Searches Used','Search Coverage','Processing Duration','Total Chunks','Rewritten Chunks','Flagged Chunks','Original Document Link','Final Report Link','Error Message'];
const dummy = [
  ['DUMMY — 01 Jan 2026 10:00 IST','DUMMY — Harbour Study','Sample preview','Sample final preview','Unavailable','Sample only','Unavailable','31.2%','47.8%','Unavailable','reader1@example.invalid','Needs review',0,'DUMMY-001',0,'0.0%','00:00:12',3,1,1,'','','Dummy record — delete before use'],
  ['DUMMY — 02 Jan 2026 11:30 IST','DUMMY — Orchard Notes','Sample preview','Sample final preview','No snippet match recorded','Sample only','0.0%','22.0%','41.0%','50.0%','reader2@example.invalid','Sent',820,'DUMMY-002',6,'100.0%','00:00:33',4,2,0,'https://example.invalid/original','https://example.invalid/report','Dummy record — values are illustrative'],
  ['DUMMY — 03 Jan 2026 09:15 IST','DUMMY — Transit Memo','Sample preview','Sample final preview','One public-domain match','Sample only','25.0%','35.0%','52.0%','50.0%','reader3@example.invalid','Failed',410,'DUMMY-003',4,'80.0%','00:00:28',2,1,1,'','','Dummy record — delivery not attempted'],
];
const wb = XLSX.utils.book_new(); const log = XLSX.utils.aoa_to_sheet([headers, ...dummy]); log['!cols'] = headers.map((h) => ({ wch: Math.min(32, Math.max(14, h.length + 2)) })); XLSX.utils.book_append_sheet(wb, log, 'Processing Log');
XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Date & Time','Run ID','Workflow Name','Failed Node','Error Category','Error Message','Document Title','Execution ID','Status']]), 'Errors');
XLSX.writeFile(wb, resolve(out, 'Humanizer_Log.xlsx'));
console.log('Generated Report_Template.docx and Humanizer_Log.xlsx.');
