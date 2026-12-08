/** How the student likes things laid out. In cookies, so pages load that way. */
export type View = "grid" | "list"
export type Preferences = { view: View; sidebar: "open" | "closed" }

export function savePreference<K extends keyof Preferences>(
  name: K,
  value: Preferences[K]
) {
  document.cookie = `fleent-${name}=${value}; path=/; max-age=31536000; samesite=lax`
}
