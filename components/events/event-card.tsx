"use client"

import type React from "react"
import { memo } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MapPin, Users, Heart, Clock } from "lucide-react"
import type { Event } from "@/lib/mock-data"
import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { LazyImage } from "@/components/optimized/lazy-image"

interface EventCardProps {
  event: Event
  onFavorite?: (eventId: string) => void
  onViewDetails?: (event: Event) => void
  onBook?: (event: Event) => void
  isFavorited?: boolean
}

export const EventCard = memo(function EventCard({
  event,
  onFavorite,
  onViewDetails,
  onBook,
  isFavorited = false,
}: EventCardProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const { isAuthenticated } = useAuth()

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(":")
    const date = new Date()
    date.setHours(Number.parseInt(hours), Number.parseInt(minutes))
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isAuthenticated && onFavorite) {
      onFavorite(event.id)
    }
  }

  const handleCardClick = () => {
    if (onViewDetails) {
      onViewDetails(event)
    }
  }

  const handleBookClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onBook) {
      onBook(event)
    }
  }

  return (
    <Card
      className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={handleCardClick}
    >
      {/* Event Image */}
      <div className="relative h-48 bg-muted overflow-hidden">
        <LazyImage
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
          fallback="/placeholder.svg?height=192&width=400&text=Event+Image"
        />

        {/* Favorite Button */}
        {isAuthenticated && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 h-8 w-8 p-0 bg-background/80 hover:bg-background"
            onClick={handleFavoriteClick}
          >
            <Heart className={`h-4 w-4 ${isFavorited ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
          </Button>
        )}

        {/* Featured Badge */}
        {event.featured && <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">Featured</Badge>}
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {event.category}
          </Badge>
          <div className="text-right">
            <div className="text-sm font-medium text-foreground">{formatDate(event.date)}</div>
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(event.time)}
            </div>
          </div>
        </div>

        <h3 className="font-semibold text-lg text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {event.title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">
              {event.venue}, {event.location}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4 flex-shrink-0" />
            <span>
              {event.attendees} / {event.maxAttendees} attending
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">{event.organizer.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground truncate">{event.organizer}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {event.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {event.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{event.tags.length - 3}
            </Badge>
          )}
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold text-primary">{event.price === 0 ? "Free" : `$${event.price}`}</div>
          <Button
            size="sm"
            className="group-hover:bg-primary group-hover:text-primary-foreground"
            onClick={handleBookClick}
            disabled={event.attendees >= event.maxAttendees}
          >
            {event.attendees >= event.maxAttendees ? "Sold Out" : "Book Now"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
})
