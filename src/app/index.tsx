import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SpotCard } from "@/components/spot-card";
import { SPOTS } from "@/data/spots";

export default function Index() {
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState<string[]>([]);

  const visibleSpots = SPOTS.filter((spot) => spot.name.toLowerCase().includes(search.toLowerCase()));

  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );
  }

  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.search}
        placeholder="Search spots…"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <Text style={styles.subtitle}>
        {visibleSpots.length} spots · {favourites.length} favourites
      </Text>
      <FlatList
        data={visibleSpots}
        keyExtractor={(spot) => spot.id}
        renderItem={({ item }) => (
          <SpotCard
            spot={item}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={() => toggleFavourite(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No spots match “{search}”.</Text>}
        contentContainerStyle={styles.list}
      />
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
    marginBottom: 8,
    color: "#666",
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
});

/*

// +++++++++++++++
// + HOMEWORK #2 +
// +++++++++++++++

import { ScrollView, StyleSheet, Text } from "react-native";
import { SpotCard } from "@/components/spot-card";
                // ADDED
import { SPOTS, Category, CATEGORY_EMOJI } from "@/data/spots";

export default function Index() {
  // ADDED
  const categories: Category[] = [
    "sight",
    "food",
    "park",
    "museum",
    "campus",
    "supermarket",
  ];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>
        {SPOTS.length} places worth visiting
      </Text>


      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((category) => (
          <Text key={category} style={{ marginRight: 12 }}>
            {CATEGORY_EMOJI[category]} {category}
          </Text>
        ))}
      </ScrollView>

      <Text style={styles.subtitle}>
        {categories
          .map((category) => {
            const count = SPOTS.filter(
              (spot) => spot.category === category
            ).length;

            return count > 0 ? `${count} ${category}s` : null;
          })
          .filter(Boolean)
          .join(" · ")}
      </Text>

      {SPOTS.map((spot) => (
        <SpotCard key={spot.id} spot={spot} />
      ))}
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  content: {
    padding: 16,
  },
  subtitle: {
    marginBottom: 16,
    color: "#666",
  },
});
*/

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