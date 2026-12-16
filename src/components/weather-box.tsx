import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { describeWeather } from "@/hooks/use-weather";
import type { Weather } from "@/hooks/use-weather";

interface Props {
  latitude: number;
  longitude: number;
  weather: Weather | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export function WeatherBox({ latitude, longitude, weather, loading, error, reload, }: Props) {
  //const { weather, loading, error, reload } = useWeather(latitude, longitude);

  return (
    <View style={styles.box}>
      <Text style={styles.label}>Weather right now</Text>
      {loading && <ActivityIndicator />}
      {error && (
        <>
          <Text style={styles.error}>{error}</Text>
          <Pressable onPress={reload}>
            <Text style={styles.retry}>Try again</Text>
          </Pressable>
        </>
      )}
      {weather && !loading && (
        <>
          <Text style={styles.temperature}>{Math.round(weather.temperature)}°C</Text>
          <Text>{describeWeather(weather.code)}</Text>
          <Text>Feels like: {Math.round(weather.apparentTemperature)}°C</Text>
          <Text>Humidity: {weather.relativeHumidity === null ? "Unavailable" : `${weather.relativeHumidity}%`} </Text>
          <Text style={styles.wind}>Wind {Math.round(weather.windSpeed)} km/h</Text>

          <View style={styles.forecast}>
            <Text style={styles.forecastTitle}>Next 3 days</Text>
            {weather.forecast.map((day) => (
              <View key={day.date} style={styles.forecastRow}>
                <Text style={styles.forecastDay}>{day.day}</Text>
                <Text style={styles.forecastEmoji}>{day.emoji}</Text>
                <Text style={styles.forecastTemperature}>
                  {Math.round(day.minTemperature)}° / {Math.round(day.maxTemperature)}°C
                </Text>
              </View>
            ))}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "white",
    gap: 4,
  },
  label: {
    color: "#666",
    fontWeight: "600",
  },
  temperature: {
    fontSize: 36,
    fontWeight: "700",
  },
  wind: {
    color: "#666",
  },
  error: {
    color: "#b00020",
  },
  retry: {
    color: "#0a4a96",
    fontWeight: "600",
  },
  forecast: {
    width: "100%",
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ccc",
  },
  forecastTitle: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  forecastRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  forecastDay: {
    width: 55,
  },
  forecastEmoji: {
    fontSize: 18,
  },
  forecastTemperature: {
    fontWeight: "500",
  },
});