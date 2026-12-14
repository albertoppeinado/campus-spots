
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";

export default function About() {
  const appVersion = Constants.expoConfig?.version ?? "Unknown";

  function openGitHub() {
    Linking.openURL("https://github.com/albertoppeinado/campus-spots");
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>About Campus Spots</Text>

      <Text style={styles.text}>
        My name is Alberto and I'm an Erasmus student here in Kraków.
        And this app is made to discover new places in this beautiful city.
      </Text>
      <Text style={styles.text}>Made by: Alberto Pérez.</Text>
      <Text style={styles.text}>App version: {appVersion}</Text>
      <Pressable style={styles.button} onPress={openGitHub}>
        <Text style={styles.buttonText}>
          Visit my GitHub repository
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f6f6f4",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  button: {
    marginTop: 12,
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
});
