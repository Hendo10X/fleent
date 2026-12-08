import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Write to us."

export default function Image() {
  return shareImage("purple", ["Write", "to us."])
}
