import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Never a blank page."

export default function Image() {
  return shareImage("purple", ["Never a", "blank page."])
}
