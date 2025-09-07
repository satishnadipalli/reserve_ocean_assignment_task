"use client"

import { useState, Suspense } from "react"
import { Navigation } from "@/components/navigation"
import { EventCard } from "@/components/events/event-card"
import { EventFilters } from "@/components/events/event-filters"
import { EventDetailsModal } from "@/components/events/event-details-modal"
import { BookingModal } from "@/components/events/booking-modal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { mockEvents, type Event } from "@/lib/mock-data"
import { useEventFilters } from "@/hooks/use-event-filters"
import { ArrowUpDown, Grid, List } from "lucide-react"
import { ErrorBoundary } from "@/components/error/error-boundary"
import { EventCardSkeletonGrid } from "@/components/loading/event-card-skeleton"

export default function EventsPage() {
  const { filters, setFilters, filteredEvents } = useEventFilters(mockEvents)
  const [sortBy, setSortBy] = useState<"date" | "price" | "popularity">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [favorites, setFavorites] = useState<string[]>([])
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const { toast } = useToast()

  // Sort events
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    let comparison = 0

    switch (sortBy) {
      case "date":
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
        break
      case "price":
        comparison = a.price - b.price
        break
      case "popularity":
        comparison = b.attendees - a.attendees
        break
    }

    return sortOrder === "asc" ? comparison : -comparison
  })

  const handleSort = (newSortBy: typeof sortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(newSortBy)
      setSortOrder("asc")
    }
  }

  const handleFavorite = (eventId: string) => {
    setFavorites((prev) => (prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]))

    const action = favorites.includes(eventId) ? "removed from" : "added to"
    toast({
      title: `Event ${action} favorites`,
      description: `The event has been ${action} your favorites list.`,
    })
  }

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event)
    setIsDetailsModalOpen(true)
  }

  const handleBook = (event: Event) => {
    setSelectedEvent(event)
    setIsBookingModalOpen(true)
  }

  const handleBookingComplete = (eventId: string, bookingData: any) => {
    toast({
      title: "Booking Confirmed!",
      description: `Your booking for ${selectedEvent?.title} has been confirmed. Booking ID: ${bookingData.bookingId}`,
    })
    setIsBookingModalOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Discover Events</h1>
          <p className="text-lg text-muted-foreground">Find amazing events happening near you and around the world</p>
        </div>

        <ErrorBoundary>
          <EventFilters filters={filters} onFiltersChange={setFilters} resultsCount={filteredEvents.length} />
        </ErrorBoundary>

        {/* Sort and View Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Button
              variant={sortBy === "date" ? "default" : "outline"}
              size="sm"
              onClick={() => handleSort("date")}
              className="gap-1"
            >
              Date
              {sortBy === "date" && <ArrowUpDown className="h-3 w-3" />}
            </Button>
            <Button
              variant={sortBy === "price" ? "default" : "outline"}
              size="sm"
              onClick={() => handleSort("price")}
              className="gap-1"
            >
              Price
              {sortBy === "price" && <ArrowUpDown className="h-3 w-3" />}
            </Button>
            <Button
              variant={sortBy === "popularity" ? "default" : "outline"}
              size="sm"
              onClick={() => handleSort("popularity")}
              className="gap-1"
            >
              Popularity
              {sortBy === "popularity" && <ArrowUpDown className="h-3 w-3" />}
            </Button>
            {sortBy && (
              <Badge variant="secondary" className="text-xs">
                {sortOrder === "asc" ? "↑" : "↓"} {sortBy}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">View:</span>
            <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <ErrorBoundary>
          <Suspense fallback={<EventCardSkeletonGrid count={6} />}>
            {/* Events Grid/List */}
            {sortedEvents.length > 0 ? (
              <div
                className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}
              >
                {sortedEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onFavorite={handleFavorite}
                    onViewDetails={handleViewDetails}
                    onBook={handleBook}
                    isFavorited={favorites.includes(event.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No events found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search terms to find more events.
                </p>
                <Button
                  onClick={() =>
                    setFilters({
                      search: "",
                      category: "All Categories",
                      location: "All Locations",
                      priceRange: "all",
                      dateRange: "all",
                    })
                  }
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </Suspense>
        </ErrorBoundary>

        {/* Load More Button (for pagination simulation) */}
        {sortedEvents.length > 0 && sortedEvents.length >= 6 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Events
            </Button>
          </div>
        )}
      </div>

      <ErrorBoundary>
        <EventDetailsModal
          event={selectedEvent}
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          onFavorite={handleFavorite}
          onBook={handleBook}
          isFavorited={selectedEvent ? favorites.includes(selectedEvent.id) : false}
        />
      </ErrorBoundary>

      <ErrorBoundary>
        <BookingModal
          event={selectedEvent}
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          onBookingComplete={handleBookingComplete}
        />
      </ErrorBoundary>
    </div>
  )
}
