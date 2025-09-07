"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { getWeatherForEvent, type WeatherData } from "@/lib/weather-api"

interface WeatherWidgetProps {
  location: string
  date: string
  className?: string
}

export function WeatherWidget({ location, date, className }: WeatherWidgetProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true)
        setError(null)
        const weatherData = await getWeatherForEvent(location, date)
        setWeather(weatherData)
      } catch (err) {
        setError("Failed to load weather data")
        console.error("Weather fetch error:", err)
      } finally {
        setLoading(false)
      }
    }

    if (location && date) {
      fetchWeather()
    }
  }, [location, date])

  if (loading) {
    return (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="flex items-center justify-center space-x-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="text-sm text-muted-foreground">Loading weather...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error || !weather) {
    return (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="text-sm text-muted-foreground text-center">Weather data unavailable</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{weather.icon}</span>
            <div>
              <div className="font-medium">{weather.temperature}°C</div>
              <div className="text-sm text-muted-foreground">{weather.condition}</div>
            </div>
          </div>
          <div className="text-right text-sm text-muted-foreground">
            <div>Humidity: {weather.humidity}%</div>
            <div>Wind: {weather.windSpeed} km/h</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
