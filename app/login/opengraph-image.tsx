import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Welcome back."

export default function Image() {
  return shareImage("yellow", ["Welcome", "back."])
}
