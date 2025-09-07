"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { geocodeAddress, type LocationData, generateMapUrl } from "@/lib/maps-api"

interface LocationMapProps {
  address: string
  className?: string
}

export function LocationMap({ address, className }: LocationMapProps) {
  const [location, setLocation] = useState<LocationData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchLocation() {
      try {
        setLoading(true)
        const locationData = await geocodeAddress(address)
        setLocation(locationData)
      } catch (error) {
        console.error("Error fetching location:", error)
      } finally {
        setLoading(false)
      }
    }

    if (address) {
      fetchLocation()
    }
  }, [address])

  if (loading) {
    return (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Loading location...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!location) {
    return (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{address}</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  const mapUrl = generateMapUrl(location.coordinates)
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${location.coordinates.lat},${location.coordinates.lng}`

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-2">
              <MapPin className="h-4 w-4 mt-0.5 text-primary" />
              <div>
                <div className="font-medium">{location.address}</div>
                <div className="text-sm text-muted-foreground">
                  {location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)}
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => window.open(directionsUrl, "_blank")}>
              <ExternalLink className="h-3 w-3 mr-1" />
              Directions
            </Button>
          </div>

          {/* Mock map preview */}
          <div className="w-full h-32 bg-muted rounded-md flex items-center justify-center border">
            <div className="text-center text-sm text-muted-foreground">
              <MapPin className="h-6 w-6 mx-auto mb-1" />
              <div>Interactive Map</div>
              <div className="text-xs">Click directions for full map</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
