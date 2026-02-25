import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../constants/colors";

export default function SongCard({ song, onPress, onPlay }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{song.title}</Text>
      <Text style={styles.album}>{song.year}</Text>

      <View style={{ marginTop: 8 }}>
        <TouchableOpacity style={styles.playButton} onPress={onPlay}>
          <Text style={styles.playText}>▶️ Reproducir</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFDDE1",
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 10,
    borderRadius: 16,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold", color: COLORS.primary },
  album: { fontSize: 14, color: COLORS.dark, marginTop: 4 },
  playButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  playText: { color: "#fff", fontWeight: "bold" },
});