
import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SPOTS } from "@/data/spots";
import { SpotCard } from "@/components/spot-card";

export default function CategoryDetails() {
  const { name } = useLocalSearchParams<{ name: string }>();

  const spots = SPOTS.filter((spot) => spot.category === name);

  return (
    <ScrollView style={styles.screen}>
      <Stack.Screen options={{ title: name }} />

      <Text style={styles.title}>{name}</Text>

      {spots.length > 0 ? (
        spots.map((spot) => (
          <SpotCard
            key={spot.id}
            spot={spot}
            isFavourite={false}
            onToggleFavourite={() => {}}
          />
        ))
      ) : (
        <Text>No spots found for this category.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f6f6f4",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
