import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AnimatedBackground from "../../../components/AnimatedBackground";
import { COLORS } from "../../../constants/colors";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
        <AnimatedBackground />

      <Image
        source={{ uri: "https://th.bing.com/th/id/OIP.k8Tn1vTB7_q2Vwye8LeKlwHaHa?w=200&h=200&c=7&r=0&o=7&pid=1.7&rm=3" }} // Puedes cambiar por avatar real de Teto
        style={styles.avatar}
      />
      <Text style={styles.title}>🎤 Kasane Teto App</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: COLORS.primary }]}
        onPress={() => router.push("src/screens/SongsScreen")}
      >
        <Text style={styles.buttonText}>Canciones</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: COLORS.secondary }]}
        onPress={() => router.push("src/screens/AboutScreen")}
      >
        <Text style={styles.buttonText}>Acerca de mí</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: COLORS.primary }]}
        onPress={() => router.push("src/screens/BioScreen")}
      >
        <Text style={styles.buttonText}>Biografía</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    backgroundColor: COLORS.background,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 40,
    color: COLORS.primary,
  },
  button: {
    width: "80%",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});