import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Notes on starting."

export default function Image() {
  return shareImage("purple", ["Notes on", "starting."])
}
