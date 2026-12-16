import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CATEGORY_EMOJI, Spot } from "@/data/spots";

interface Props {
  spot: Spot;
  isFavourite: boolean;
  onToggleFavourite: () => void;
  temperature?: number | null;
}

export function SpotCard({ spot, isFavourite, onToggleFavourite, temperature }: Props) {
  return (
    <View style={styles.card}>
      <Link href={{ pathname: "/spot/[id]", params: { id: spot.id } }} asChild>
        <Pressable style={styles.main}>
          <Text style={styles.emoji}>{CATEGORY_EMOJI[spot.category]}</Text>
          <View style={styles.text}>
            <Text style={styles.name}>{spot.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {spot.description}
            </Text>
            {temperature !== null && temperature !== undefined && (
              <Text style={styles.temperature}>{Math.round(temperature)}°C</Text>
            )}
          </View>
        </Pressable>
      </Link>
      <Pressable onPress={onToggleFavourite} hitSlop={12} accessibilityLabel="Toggle favourite">
        <Text style={styles.heart}>{isFavourite ? "♥" : "♡"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "white",
  },
  main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  emoji: {
    fontSize: 32,
  },
  text: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
  },
  description: {
    marginTop: 2,
    color: "#666",
  },
  temperature: {
    marginTop: 4,
    fontWeight: "600",
    color: "#555",
  },
  heart: {
    fontSize: 26,
    color: "#d0342c",
  },
});