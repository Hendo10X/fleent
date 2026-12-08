import { createRouteHandler } from "uploadthing/next"

import { uploadRouter } from "@/features/account/avatar-upload"

export const { GET, POST } = createRouteHandler({ router: uploadRouter })
