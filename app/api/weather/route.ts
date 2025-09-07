import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const location = searchParams.get("location")
  const date = searchParams.get("date")

  if (!location) {
    return NextResponse.json({ error: "Location is required" }, { status: 400 })
  }

  const apiKey = process.env.WEATHER_API_KEY
  if (!apiKey) {
    // Return mock data when API key is not configured
    return NextResponse.json({
      location,
      temperature: Math.floor(Math.random() * 30) + 10, // 10-40°C
      condition: ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"][Math.floor(Math.random() * 4)],
      humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
      windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
      icon: "☀️",
    })
  }

  try {
    // Use OpenWeatherMap API (free tier available)
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`,
    )

    if (!response.ok) {
      throw new Error("Weather API request failed")
    }

    const data = await response.json()

    return NextResponse.json({
      location: data.name,
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      icon: getWeatherIcon(data.weather[0].main),
    })
  } catch (error) {
    console.error("Weather API error:", error)

    // Return mock data as fallback
    return NextResponse.json({
      location,
      temperature: Math.floor(Math.random() * 30) + 10,
      condition: "Partly Cloudy",
      humidity: 65,
      windSpeed: 12,
      icon: "⛅",
    })
  }
}

function getWeatherIcon(condition: string): string {
  const iconMap: Record<string, string> = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
  }

  return iconMap[condition] || "⛅"
}
