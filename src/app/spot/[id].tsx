import { Stack, useLocalSearchParams, useRouter  } from "expo-router";
import { Linking, Pressable, ScrollView, StyleSheet, Text, Share, RefreshControl  } from "react-native";
import { WeatherBox } from "@/components/weather-box";
import { CATEGORY_EMOJI, getSpot, SPOTS } from "@/data/spots";
import { useWeather } from "@/hooks/use-weather";

export default function SpotDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const spot = getSpot(id);

  const { weather, loading, error, reload } = useWeather(
    spot?.latitude ?? 0,
    spot?.longitude ?? 0
  );

  if (!spot) {
    return <Text style={styles.missing}>This spot does not exist.</Text>;
  }

  function openMap() {
    if (!spot) return;
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${spot.latitude},${spot.longitude}`);
  }

  async function shareSpot() {
    if (!spot) { return; }
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${spot.latitude},${spot.longitude}`;
    const message = `Let's meet at ${spot.name}! ${mapsUrl}`;
    await Share.share({ message });
  }

  function nextSpot() {
    const currentIndex = SPOTS.findIndex((item) => item.id === spot.id);
    const nextIndex = (currentIndex + 1) % SPOTS.length;
    const nextSpot = SPOTS[nextIndex];

    router.replace({pathname: "/spot/[id]", params: { id: nextSpot.id }, });
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}
    >
      <Stack.Screen options={{ title: spot.name }} />
      <Text style={styles.emoji}>{CATEGORY_EMOJI[spot.category]}</Text>
      <Text style={styles.name}>{spot.name}</Text>
      <Text style={styles.category}>{spot.category}</Text>
      <Text style={styles.description}>{spot.description}</Text>
      <WeatherBox latitude={spot.latitude} longitude={spot.longitude} weather={weather} loading={loading} error={error} reload={reload}/>
      <Pressable style={styles.button} onPress={openMap}>
        <Text style={styles.buttonText}>Open in Maps</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={shareSpot}>
        <Text style={styles.buttonText}>Share</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={nextSpot}>
        <Text style={styles.buttonText}>Next spot</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  content: {
    padding: 24,
  },
  emoji: {
    fontSize: 64,
  },
  name: {
    marginTop: 8,
    fontSize: 26,
    fontWeight: "700",
  },
  category: {
    marginTop: 4,
    color: "#0a4a96",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  description: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    marginTop: 24,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#0a4a96",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  missing: {
    padding: 24,
    fontSize: 16,
  },
});