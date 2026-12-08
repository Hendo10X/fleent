import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Just start."

export default function Image() {
  return shareImage("green", ["Just", "start."])
}
