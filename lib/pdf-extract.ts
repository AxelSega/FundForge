export async function extractTextFromBuffer(bytes: Buffer, filename: string): Promise<string> {
  if (filename.toLowerCase().endsWith('.pdf')) {
    const pdfParseModule = await import('pdf-parse')
    const pdfParse = (pdfParseModule as any).default ?? pdfParseModule
    const data = await pdfParse(bytes)
    return data.text.slice(0, 15000)
  }

  if (filename.toLowerCase().endsWith('.pptx') || filename.toLowerCase().endsWith('.ppt')) {
    const JSZip = (await import('jszip')).default
    const zip = await JSZip.loadAsync(bytes)
    const texts: string[] = []

    for (const [name, file] of Object.entries(zip.files)) {
      if (name.startsWith('ppt/slides/slide') && name.endsWith('.xml')) {
        const xml = await file.async('text')
        const cleaned = xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
        texts.push(cleaned)
      }
    }
    return texts.join('\n').slice(0, 15000)
  }

  throw new Error('Unsupported file type. Please upload a PDF or PPTX file.')
}

/**
 * @deprecated Use extractTextFromBuffer instead
 */
export async function extractTextFromUrl(url: string, filename: string): Promise<string> {
  const res = await fetch(url)
  const buffer = await res.arrayBuffer()
  return extractTextFromBuffer(Buffer.from(buffer), filename)
}
