
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { CATEGORY_EMOJI } from "@/data/spots";

export default function Categories() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categories</Text>

      {Object.keys(CATEGORY_EMOJI).map((category) => (
        <Pressable
          key={category}
          style={styles.row}
          onPress={() =>
            router.push(`/category/${category}`)
          }
        >
          <Text>
            {CATEGORY_EMOJI[category as keyof typeof CATEGORY_EMOJI]} {category}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  row: {
    padding: 15,
    backgroundColor: "#eee",
    marginBottom: 10,
    borderRadius: 8,
  },
});
