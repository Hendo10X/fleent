import type { Metadata } from "next"
import { LoginForm } from "@/features/account/auth-form"
import { AuthPage } from "@/features/account/auth-page"
import { redirectIfSignedIn } from "@/features/account/session"

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in and pick up where you left off.",
}

export default async function LoginPage() {
  await redirectIfSignedIn()
  return (
    <AuthPage
      title="Welcome back"
      other={{
        question: "New here?",
        label: "Create an account",
        href: "/signup",
      }}
    >
      <LoginForm />
    </AuthPage>
  )
}
