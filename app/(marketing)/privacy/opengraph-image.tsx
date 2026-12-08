import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Your data is yours."

export default function Image() {
  return shareImage("purple", ["Your data", "is yours."])
}
