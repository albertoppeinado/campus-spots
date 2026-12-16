import { useState, useRef } from "react";
import { FlatList, StyleSheet, Text, TextInput, View, ScrollView, Pressable, Switch } from "react-native";
import { SpotCard } from "@/components/spot-card";
import { SPOTS, CATEGORY_EMOJI } from "@/data/spots";
import type { Category } from "@/data/spots";
import { useSpotsWeather } from "@/hooks/use-weather";

export default function Index() {
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [sortAscending, setSortAscending] = useState(true);
  const listRef = useRef<FlatList<(typeof SPOTS)[number]>>(null);
  const temperatures = useSpotsWeather();
  const categories: Category[] = ["sight", "food", "park", "museum", "campus", "supermarket"];

  const visibleSpots = SPOTS.filter((spot) =>
    spot.name.toLowerCase().includes(search.toLowerCase()) &&
    (selectedCategory === null || spot.category === selectedCategory) &&
    (!onlyFavourites || favourites.includes(spot.id))
  );

  const sortedSpots = [...visibleSpots].sort((a, b) =>
  sortAscending
    ? a.name.localeCompare(b.name, "pl")
    : b.name.localeCompare(a.name, "pl")
);

  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );
  }

  const surpriseMe = () => {
    if (sortedSpots.length === 0) return;

    const randomIndex = Math.floor(Math.random() * sortedSpots.length);

    listRef.current?.scrollToIndex({
      index: randomIndex,
      animated: true,
      viewPosition: 0.5,
    });
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.subtitle}>{visibleSpots.length} places worth visiting</Text>
      <TextInput style={styles.search} placeholder="Search spots..." value={search} onChangeText={setSearch} autoCorrect={false} />

      <View style={styles.switchRow}>
        <Text>Only favourites</Text>
        <Switch
          value={onlyFavourites}
          onValueChange={setOnlyFavourites}
        />
      </View>

      <Pressable
        style={styles.sortButton}
        onPress={() => setSortAscending(!sortAscending)}
      >
        <Text style={styles.sortButtonText}>
          Order: {sortAscending ? "A to Z" : "Z to A"}
        </Text>
      </Pressable>

      <Pressable style={styles.sortButton} onPress={surpriseMe}>
        <Text style={styles.sortButtonText}>Surprise me!</Text>
      </Pressable>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories} contentContainerStyle={styles.categoryRow}>
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <Pressable key={category} onPress={() => setSelectedCategory(active ? null : category)}
              style={[styles.chip, active && styles.activeChip]}>
              <Text style={[styles.chipText, active && styles.activeChipText]}>
                {CATEGORY_EMOJI[category]} {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList ref={listRef} data={sortedSpots} keyExtractor={(spot) => spot.id} contentContainerStyle={styles.list} renderItem={({ item }) => (
          <SpotCard
            spot={item}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={() => toggleFavourite(item.id)}
            temperature={temperatures[item.id] ?? null}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {onlyFavourites
              ? favourites.length === 0
                ? "No favourites yet"
                : "No favourite spots match your search or category."
              : "No spots match your search or category."}
          </Text>
        }
        onScrollToIndexFailed={({ index, averageItemLength }) => {
          listRef.current?.scrollToOffset({
            offset: index * averageItemLength,
            animated: true,
          });
        }}
      />

      <Text style={styles.subtitle}>{favourites.length} favourites</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  search: {
    margin: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "white",
    fontSize: 16,
  },
  subtitle: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    color: "#666",
  },
  categories: {
    flexGrow: 0,
    marginBottom: 8,
  },
  chip: {
    marginLeft: 16,
    marginBottom: 16,
    paddingVertical: 20,
    paddingHorizontal: 27,
    borderRadius: 20,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  activeChip: {
    backgroundColor: "#333",
  },
  chipText: {
    color: "#333",
    fontSize: 14,
  },
  activeChipText: {
    color: "white",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  empty: {
    marginTop: 32,
    textAlign: "center",
    color: "#666",
  },
  favourites: {
    margin: 16,
    color: "#666",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 10,
  },
  sortButton: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#333",
    alignItems: "center",
  },
  sortButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});


/*

// +++++++++++++++
// + HOMEWORK #1 +
// +++++++++++++++

import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/images/icon.png")} style={styles.logo} />
      <Text style={styles.title}>Campus Spots</Text>
      <Text style={styles.subtitle}>App developed by Alberto Perez</Text>
      <View style={styles.card}>
        <Text style={styles.name}>Alberto Pérez Peinado</Text>
        <Text style={styles.extra}>Alicante, Spain</Text>
        <Text style={styles.extra}>The San Juan's Beach is my favourite!</Text>
      </View>
      <View style={styles.squares}>
        <View style={styles.blue}></View>
        <View style={styles.red}></View>
        <View style={styles.yellow}></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f6f6f4",
  },
  logo: {
    width: 96,
    height: 96,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 16,
    color: "#666",
  },
  card: {
    backgroundColor: "#1082ed",
    borderRadius: 50,
    padding: 15,
    marginTop: 25,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
  },
  extra: {
    fontSize: 10,
  },
  squares: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 20,
    width: "20%",
  },
  blue: {
    backgroundColor: "#1082ed",
    width: 25,
    height: 25,
  },
  red: {
    backgroundColor: "#ed1010",
    width: 25,
    height: 25,
    flex: 1,
  },
  yellow: {
    backgroundColor: "#edda10",
    width: 25,
    height: 25,
  },
});

*/