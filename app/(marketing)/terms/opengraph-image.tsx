import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: The fine print."

export default function Image() {
  return shareImage("yellow", ["The fine", "print."])
}
