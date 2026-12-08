import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Need a hand?"

export default function Image() {
  return shareImage("orange", ["Need", "a hand?"])
}
