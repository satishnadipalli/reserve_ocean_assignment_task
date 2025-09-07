"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Calendar,
  MapPin,
  Users,
  Heart,
  Clock,
  Share2,
  Star,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react"
import type { Event } from "@/lib/mock-data"
import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { WeatherWidget } from "@/components/weather/weather-widget"
import { LocationMap } from "@/components/maps/location-map"

interface EventDetailsModalProps {
  event: Event | null
  isOpen: boolean
  onClose: () => void
  onFavorite?: (eventId: string) => void
  onBook?: (eventId: string) => void
  isFavorited?: boolean
}

export function EventDetailsModal({
  event,
  isOpen,
  onClose,
  onFavorite,
  onBook,
  isFavorited = false,
}: EventDetailsModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { isAuthenticated } = useAuth()

  if (!event) return null

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    if (!timeString) return "Time TBD"
    const [hours, minutes] = timeString.split(":")
    const date = new Date()
    date.setHours(Number.parseInt(hours), Number.parseInt(minutes))
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const handleFavoriteClick = () => {
    if (isAuthenticated && onFavorite) {
      onFavorite(event.id)
    }
  }

  const handleBookClick = () => {
    if (onBook) {
      onBook(event.id)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: event.description,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  // Mock additional images for carousel
  const images = [
    event.image,
    "/placeholder.svg?height=400&width=600&text=Event+Gallery+1",
    "/placeholder.svg?height=400&width=600&text=Event+Gallery+2",
  ]

  const mockReviews = [
    {
      id: "1",
      author: "Sarah Johnson",
      rating: 5,
      comment: "Amazing event! Great speakers and excellent networking opportunities.",
      date: "2024-11-15",
    },
    {
      id: "2",
      author: "Mike Chen",
      rating: 4,
      comment: "Very informative sessions. The venue was perfect and well-organized.",
      date: "2024-11-10",
    },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6">
            <DialogHeader className="mb-6">
              <DialogTitle className="sr-only">{event.title}</DialogTitle>
            </DialogHeader>

            {/* Image Carousel */}
            <div className="relative mb-6">
              <div className="relative h-64 md:h-80 bg-muted rounded-lg overflow-hidden">
                <img
                  src={images[currentImageIndex] || "/placeholder.svg"}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />

                {/* Image Navigation */}
                {images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
                      onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>

                    {/* Image Indicators */}
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          className={`w-2 h-2 rounded-full ${index === currentImageIndex ? "bg-white" : "bg-white/50"}`}
                          onClick={() => setCurrentImageIndex(index)}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Action Buttons */}
                <div className="absolute top-2 right-2 flex gap-2">
                  {isAuthenticated && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 bg-background/80 hover:bg-background"
                      onClick={handleFavoriteClick}
                    >
                      <Heart
                        className={`h-4 w-4 ${isFavorited ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
                      />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 bg-background/80 hover:bg-background"
                    onClick={handleShare}
                  >
                    <Share2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>

                {/* Featured Badge */}
                {event.featured && (
                  <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">Featured</Badge>
                )}
              </div>
            </div>

            {/* Event Header */}
            <div className="mb-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{event.category}</Badge>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm text-muted-foreground ml-1">(4.8)</span>
                    </div>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{event.title}</h1>
                  <div className="flex items-center gap-2 mb-4">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-sm">{event.organizer?.charAt(0) || "?"}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">{event.organizer || "Unknown Organizer"}</p>
                      <p className="text-xs text-muted-foreground">Event Organizer</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {event.price === 0 ? "Free" : `$${event.price}`}
                  </div>
                  <p className="text-sm text-muted-foreground">per ticket</p>
                </div>
              </div>
            </div>

            {/* Event Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">{formatDate(event.date)}</p>
                    <p className="text-sm text-muted-foreground">Date</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">{formatTime(event.time)}</p>
                    <p className="text-sm text-muted-foreground">Start Time</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">{event.venue}</p>
                    <p className="text-sm text-muted-foreground">{event.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">
                      {event.attendees} / {event.maxAttendees} attending
                    </p>
                    <p className="text-sm text-muted-foreground">Attendees</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <WeatherWidget location={event.location} date={event.date} className="w-full" />
              <LocationMap address={`${event.venue}, ${event.location}`} className="w-full" />
            </div>

            <Separator className="my-6" />

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">About This Event</h3>
              <p className="text-muted-foreground leading-relaxed">{event.description}</p>
            </div>

            {/* Tags */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Reviews Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Reviews</h3>
              <div className="space-y-4">
                {mockReviews.map((review) => (
                  <div key={review.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-sm">{review.author?.charAt(0) || "?"}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{review.author || "Anonymous"}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
              <Button
                className="flex-1"
                size="lg"
                onClick={handleBookClick}
                disabled={event.attendees >= event.maxAttendees}
              >
                {event.attendees >= event.maxAttendees ? "Sold Out" : "Book Now"}
              </Button>
              <Button variant="outline" size="lg">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Venue
              </Button>
              {isAuthenticated && (
                <Button variant="outline" size="lg" onClick={handleFavoriteClick}>
                  <Heart className={`h-4 w-4 mr-2 ${isFavorited ? "fill-red-500 text-red-500" : ""}`} />
                  {isFavorited ? "Favorited" : "Add to Favorites"}
                </Button>
              )}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
