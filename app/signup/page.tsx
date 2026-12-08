import type { Metadata } from "next"
import { SignupForm } from "@/features/account/auth-form"
import { AuthPage } from "@/features/account/auth-page"
import { redirectIfSignedIn } from "@/features/account/session"

export const metadata: Metadata = {
  title: "Create an account",
  description: "Bring the assignment you have been avoiding.",
}

export default async function SignupPage() {
  await redirectIfSignedIn()
  return (
    <AuthPage
      title="Create your account"
      other={{
        question: "Already have an account?",
        label: "Log in",
        href: "/login",
      }}
    >
      <SignupForm />
    </AuthPage>
  )
}
