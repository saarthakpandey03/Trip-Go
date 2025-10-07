"use client"

import useSWR from "swr"

export type Passenger = {
  name: string
  age: number
  idNumber: string
  documentNumber: string
}

export type BookingItem = {
  id: string
  type: "ride" | "hotel"
  title: string
  subtitle?: string
  date: string
  quantity?: number
  priceINR: number
  meta?: Record<string, any>
  passengers?: Passenger[]
  paid?: boolean
  image?: string
}

const KEY = "trip-bookings-v1"

const read = (): BookingItem[] => {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const write = (items: BookingItem[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(items))
}

export function useBookings() {
  const { data, mutate } = useSWR<BookingItem[]>(KEY, async () => read(), { fallbackData: [] })

  const add = (item: BookingItem) => {
    const next = [...(data || []), item]
    write(next)
    mutate(next, false)
  }
  const remove = (id: string) => {
    const next = (data || []).filter((i) => i.id !== id)
    write(next)
    mutate(next, false)
  }
  const markPaid = (id: string) => {
    const next = (data || []).map((i) => (i.id === id ? { ...i, paid: true } : i))
    write(next)
    mutate(next, false)
  }
  const markPaidMany = (ids: string[]) => {
    const set = new Set(ids)
    const next = (data || []).map((i) => (set.has(i.id) ? { ...i, paid: true } : i))
    write(next)
    mutate(next, false)
  }
  const payAll = () => {
    const next = (data || []).map((i) => ({ ...i, paid: true }))
    write(next)
    mutate(next, false)
  }

  return { items: data || [], add, remove, markPaid, markPaidMany, payAll }
}
