// Files offered for download across the site. The files themselves live in
// public/appendices_pdf/. To publish a new version, add the new files there and
// update the filenames below.

export const frameworkDownload = {
  id: "full-framework",
  number: 12,
  title: "Synthetic Health Data Governance Framework",
  version: "v1.03",
  purpose: "The complete governance framework document (v1.03).",
  pdfFilename: "SynD_Synthetic Health Data Governance Framework (SHDGF)_v1.03 (FHA).pdf",
  docxFilename: "SynD_Synthetic Health Data Governance Framework (SHDGF)_v1.03 (FHA).docx",
}

export const dataSharingAgreementTemplate = {
  version: "Draft v1.1",
  pdfFilename: "SynD_SHDGF_Template Data Sharing Agreement (DSA)_Draft_v1.1 (FHA).pdf",
  docxFilename: "SynD_SHDGF_Template Data Sharing Agreement (DSA)_Draft_v1.1 (FHA).docx",
}

export const appendixFileHref = (filename: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/appendices_pdf/${encodeURIComponent(filename)}`
