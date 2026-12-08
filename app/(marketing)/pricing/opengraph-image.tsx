import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Free to start."

export default function Image() {
  return shareImage("yellow", ["Free", "to start."])
}
