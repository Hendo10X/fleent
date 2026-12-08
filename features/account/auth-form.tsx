"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Eye, EyeSlash } from "@phosphor-icons/react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { authClient } from "@/features/account/auth-client"
import { Button, IconButton } from "@/ui/button"
import { Field } from "@/ui/field"

const email = z.email("Enter a valid email address.")
const password = z.string().min(8, "Use at least 8 characters.")

const Login = z.object({ email, password })
const Signup = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Use at least 2 characters.")
    .max(32, "Use 32 characters or fewer."),
  email,
  password,
})

const AFTER_LOGIN = "/dashboard"
const AFTER_SIGNUP = "/onboarding"

export function LoginForm() {
  const router = useRouter()
  const form = useForm<z.infer<typeof Login>>({
    resolver: zodResolver(Login),
    defaultValues: { email: "", password: "" },
  })
  const { errors, isSubmitting } = form.formState

  return (
    <AuthForm
      action="Log in"
      destination={AFTER_LOGIN}
      pending={isSubmitting}
      onSubmit={form.handleSubmit(async (values) => {
        const { error } = await authClient.signIn.email(values)
        if (error) toast.error(error.message ?? "We couldn't log you in.")
        else router.push(AFTER_LOGIN)
      })}
    >
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <PasswordField
        autoComplete="current-password"
        error={errors.password?.message}
        {...form.register("password")}
      />
    </AuthForm>
  )
}

export function SignupForm() {
  const router = useRouter()
  const form = useForm<z.infer<typeof Signup>>({
    resolver: zodResolver(Signup),
    defaultValues: { name: "", email: "", password: "" },
  })
  const { errors, isSubmitting } = form.formState

  return (
    <AuthForm
      action="Create account"
      destination={AFTER_SIGNUP}
      pending={isSubmitting}
      onSubmit={form.handleSubmit(async (values) => {
        const { error } = await authClient.signUp.email(values)
        if (error)
          toast.error(error.message ?? "We couldn't create your account.")
        else router.push(AFTER_SIGNUP)
      })}
    >
      <Field
        label="Name"
        autoComplete="name"
        error={errors.name?.message}
        {...form.register("name")}
      />
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <PasswordField
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        {...form.register("password")}
      />
    </AuthForm>
  )
}

function AuthForm({
  action,
  destination,
  pending,
  children,
  ...form
}: {
  action: string
  destination: string
  pending: boolean
} & React.ComponentProps<"form">) {
  return (
    <div className="flex flex-col gap-8">
      <GoogleButton destination={destination} />
      <form noValidate {...form} className="flex flex-col gap-4">
        {children}
        <Button type="submit" size="lg" pending={pending}>
          {action}
        </Button>
      </form>
    </div>
  )
}

function GoogleButton({ destination }: { destination: string }) {
  const [pending, setPending] = useState(false)
  return (
    <Button
      variant="quiet"
      size="lg"
      pending={pending}
      onClick={async () => {
        setPending(true)
        const { error } = await authClient.signIn.social({
          provider: "google",
          callbackURL: destination,
        })
        if (error) {
          setPending(false)
          toast.error(error.message ?? "Google sign-in didn't work.")
        }
      }}
    >
      <Image src="/images/Google_Symbol_0.svg" alt="" width={18} height={18} />
      Continue with Google
    </Button>
  )
}

function PasswordField(
  props: Omit<React.ComponentProps<typeof Field>, "label" | "type" | "trailing">
) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeSlash : Eye
  return (
    <Field
      {...props}
      label="Password"
      type={visible ? "text" : "password"}
      trailing={
        <IconButton
          label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}
        >
          <Icon className="size-5" />
        </IconButton>
      }
    />
  )
}
