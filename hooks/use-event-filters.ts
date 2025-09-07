"use client"

import { useState, useMemo } from "react"
import type { Event } from "@/lib/mock-data"
import type { FilterState } from "@/components/events/event-filters"

export function useEventFilters(events: Event[]) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: "All Categories",
    location: "All Locations",
    priceRange: "all",
    dateRange: "all",
  })

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        const matchesSearch =
          event.title.toLowerCase().includes(searchTerm) ||
          event.description.toLowerCase().includes(searchTerm) ||
          event.organizer.toLowerCase().includes(searchTerm) ||
          event.tags.some((tag) => tag.toLowerCase().includes(searchTerm))

        if (!matchesSearch) return false
      }

      // Category filter
      if (filters.category !== "All Categories" && event.category !== filters.category) {
        return false
      }

      // Location filter
      if (filters.location !== "All Locations" && event.location !== filters.location) {
        return false
      }

      // Price range filter
      if (filters.priceRange !== "all") {
        switch (filters.priceRange) {
          case "free":
            if (event.price !== 0) return false
            break
          case "0-50":
            if (event.price < 0 || event.price > 50) return false
            break
          case "50-150":
            if (event.price < 50 || event.price > 150) return false
            break
          case "150-300":
            if (event.price < 150 || event.price > 300) return false
            break
          case "300+":
            if (event.price < 300) return false
            break
        }
      }

      // Date range filter
      if (filters.dateRange !== "all") {
        const eventDate = new Date(event.date)
        const today = new Date()
        const tomorrow = new Date(today)
        tomorrow.setDate(tomorrow.getDate() + 1)

        switch (filters.dateRange) {
          case "today":
            if (eventDate.toDateString() !== today.toDateString()) return false
            break
          case "tomorrow":
            if (eventDate.toDateString() !== tomorrow.toDateString()) return false
            break
          case "this-week":
            const weekFromNow = new Date(today)
            weekFromNow.setDate(weekFromNow.getDate() + 7)
            if (eventDate < today || eventDate > weekFromNow) return false
            break
          case "this-month":
            const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0)
            if (eventDate < today || eventDate > endOfMonth) return false
            break
          case "next-month":
            const startOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1)
            const endOfNextMonth = new Date(today.getFullYear(), today.getMonth() + 2, 0)
            if (eventDate < startOfNextMonth || eventDate > endOfNextMonth) return false
            break
        }
      }

      return true
    })
  }, [events, filters])

  return {
    filters,
    setFilters,
    filteredEvents,
  }
}
