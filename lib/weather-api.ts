export interface WeatherData {
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  icon: string
}

export async function getWeatherForEvent(location: string, date: string): Promise<WeatherData | null> {
  try {
    const response = await fetch(
      `/api/weather?location=${encodeURIComponent(location)}&date=${encodeURIComponent(date)}`,
    )

    if (!response.ok) {
      throw new Error("Weather API request failed")
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching weather data:", error)
    return null
  }
}
