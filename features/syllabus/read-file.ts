import "server-only"
import mammoth from "mammoth"
import { extractText, getDocumentProxy } from "unpdf"
import { UserError } from "@/features/account/user-action"

/** The words in a PDF, Word document or text file. */
export async function readFile(file: File): Promise<string> {
  const bytes = await file.arrayBuffer()
  try {
    switch (file.name.toLowerCase().split(".").at(-1)) {
      case "pdf": {
        const pdf = await getDocumentProxy(new Uint8Array(bytes))
        return (await extractText(pdf, { mergePages: true })).text
      }
      case "docx":
        return (await mammoth.extractRawText({ buffer: Buffer.from(bytes) }))
          .value
      case "txt":
        return new TextDecoder().decode(bytes)
    }
  } catch (error) {
    console.error(error)
    throw new UserError("Couldn't open that file. Paste the text instead.")
  }
  throw new UserError("Fleent reads PDF, Word and text files.")
}
