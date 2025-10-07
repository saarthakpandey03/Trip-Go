"use client"

import useSWR from "swr"

type AuthUser = { email: string; name: string }
const KEY = "tripgo-user-v1"

const read = (): AuthUser | null => {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

const write = (u: AuthUser | null) => {
  if (typeof window === "undefined") return
  if (u) localStorage.setItem(KEY, JSON.stringify(u))
  else localStorage.removeItem(KEY)
}

function deriveNameFromEmail(email: string) {
  const base = email.split("@")[0] || "User"
  return base
    .split(/[.\-_]+/)
    .filter(Boolean)
    .map((p) => p[0]?.toUpperCase() + p.slice(1))
    .join(" ")
}

export function useAuth() {
  const { data, mutate } = useSWR<AuthUser | null>(KEY, async () => read(), { fallbackData: null })
  const login = (email: string) => {
    const user = { email, name: deriveNameFromEmail(email) }
    write(user)
    mutate(user, false)
    return user
  }
  const logout = () => {
    write(null)
    mutate(null, false)
  }
  return { user: data, login, logout }
}

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export function useRequireAuth() {
  const { user } = useAuth()
  const router = useRouter()
  useEffect(() => {
    if (user === null) {
      // not logged in
      router.replace("/login")
    }
  }, [user, router])
  return user
}
