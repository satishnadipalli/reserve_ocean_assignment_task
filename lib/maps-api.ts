export interface LocationData {
  address: string
  coordinates: {
    lat: number
    lng: number
  }
  placeId?: string
}

export async function geocodeAddress(address: string): Promise<LocationData | null> {
  try {
    // For demo purposes, return mock coordinates for common cities
    const mockLocations: Record<string, LocationData> = {
      "San Francisco": {
        address: "San Francisco, CA, USA",
        coordinates: { lat: 37.7749, lng: -122.4194 },
      },
      "New York": {
        address: "New York, NY, USA",
        coordinates: { lat: 40.7128, lng: -74.006 },
      },
      London: {
        address: "London, UK",
        coordinates: { lat: 51.5074, lng: -0.1278 },
      },
      Tokyo: {
        address: "Tokyo, Japan",
        coordinates: { lat: 35.6762, lng: 139.6503 },
      },
      Berlin: {
        address: "Berlin, Germany",
        coordinates: { lat: 52.52, lng: 13.405 },
      },
    }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const location = mockLocations[address] || {
      address: address,
      coordinates: { lat: 37.7749, lng: -122.4194 }, // Default to SF
    }

    return location
  } catch (error) {
    console.error("Error geocoding address:", error)
    return null
  }
}

export function generateMapUrl(coordinates: { lat: number; lng: number }, zoom = 15): string {
  // Generate Google Maps embed URL
  return `https://www.google.com/maps/embed/v1/place?key=demo&q=${coordinates.lat},${coordinates.lng}&zoom=${zoom}`
}
