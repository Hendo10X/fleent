import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Starting is the hard part."

export default function Image() {
  return shareImage("green", ["Starting is", "the hard part."])
}
