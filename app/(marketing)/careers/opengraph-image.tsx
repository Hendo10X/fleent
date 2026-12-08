import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Help people start."

export default function Image() {
  return shareImage("yellow", ["Help people", "start."])
}
