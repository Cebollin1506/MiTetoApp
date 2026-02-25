import { useRouter } from "expo-router";
import { FlatList, Platform, StyleSheet, Text } from "react-native";
import { Card } from "react-native-paper";
import { COLORS } from "../../../constants/colors";
import { SONGS } from "../../../constants/data";

export default function SongsScreen() {
  const router = useRouter();

  const handlePress = (song) => {
    if (Platform.OS === "web") {
      // Redirige con query params en web
      router.push(
        `src/screens/SongDetailScreen?title=${encodeURIComponent(song.title)}&year=${encodeURIComponent(
          song.year
        )}&description=${encodeURIComponent(song.description)}&youtube=${encodeURIComponent(song.youtube)}`
      );
    } else {
      // Pasa parámetros para móvil
      router.push({
        pathname: "src/screens/SongDetailScreen",
        params: song,
      });
    }
  };

  return (
    <FlatList
      style={styles.container}
      data={SONGS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Card style={styles.card} onPress={() => handlePress(item)}>
          <Card.Content>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.year}>{item.year}</Text>
          </Card.Content>
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: COLORS.background },
  card: {
    margin: 10,
    borderRadius: 15,
    backgroundColor: "#FFDDEE",
    // Sombra móvil
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
    // Sombra web
    boxShadow: "0px 2px 5px rgba(0,0,0,0.3)",
  },
  title: { fontSize: 18, fontWeight: "bold", color: COLORS.primary },
  year: { fontSize: 14, color: COLORS.dark, marginTop: 4 },
});