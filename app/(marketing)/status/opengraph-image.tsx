import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent: Service status."

export default function Image() {
  return shareImage("green", ["Service", "status."])
}
