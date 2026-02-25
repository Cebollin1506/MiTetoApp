import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";
import AnimatedBackground from "../../../components/AnimatedBackground";
import { COLORS } from "../../../constants/colors";

export default function SongDetailScreen({ searchParams }) {
  // Obtener datos de la canción según plataforma
  let song = {};
  if (Platform.OS === "web") {
    const params = new URLSearchParams(window.location.search);
    song = {
      title: params.get("title"),
      year: params.get("year"),
      description: params.get("description"),
      youtube: params.get("youtube"), // solo ID de YouTube
    };
  } else {
    song = searchParams || {};
  }

  /*if (!song) {
    // Mientras cargan los parámetros, mostramos un placeholder
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando canción...</Text>
      </View>
    );
  } */
  return (
    <View style={styles.container}>
      {/* Fondo animado */}
      <AnimatedBackground />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>{song.title}</Text>
          <Text style={styles.year}>Año: {song.year}</Text>
          <Text style={styles.description}>{song.description}</Text>

          {/* Video de YouTube */}
          {song.youtube && (
            <View style={styles.videoContainer}>
              {Platform.OS === "web" ? (
                <iframe
                  width="100%"
                  height="220"
                  src={`https://www.youtube.com/embed/${song.youtube}`}
                  title={song.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ borderRadius: 15 }}
                />
              ) : (
                <WebView
                  source={{ uri: `https://www.youtube.com/embed/${song.youtube}` }}
                  style={{ flex: 1, borderRadius: 15 }}
                />
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 15 },
  card: {
    borderRadius: 20,
    padding: 20,
    backgroundColor: "#FFDDEE", // rosa kawaii
    // Sombra móvil
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    // Sombra web
    boxShadow: "0px 2px 5px rgba(0,0,0,0.3)",
  },
  title: { fontSize: 24, fontWeight: "bold", color: COLORS.primary },
  year: { fontSize: 16, marginTop: 5, color: COLORS.dark },
  description: { fontSize: 16, marginTop: 10, color: COLORS.dark },
  videoContainer: {
    height: 220,
    marginTop: 20,
    borderRadius: 15,
    overflow: "hidden",
  },
});