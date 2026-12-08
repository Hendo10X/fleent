import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: What's new."

export default function Image() {
  return shareImage("green", ["What's", "new."])
}
