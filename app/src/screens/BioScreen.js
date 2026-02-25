import { Image, ScrollView, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import AnimatedBackground from "../../../components/AnimatedBackground";
import { COLORS } from "../../../constants/colors";

export default function BioScreen() {
  return (
    <>
    <AnimatedBackground />
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="Kasane Teto" />
        <Card.Content>
          <View style={{ alignItems: "center", marginBottom: 15 }}>
            <Image
              source={{ uri: "https://th.bing.com/th/id/OIP.zH6kkwnau25xQ_OB6ckdOgHaGg?w=204&h=186&c=7&r=0&o=7&pid=1.7&rm=3" }}
              style={styles.avatar}
            />
          </View>
          <Text variant="bodyMedium">
            Kasane Teto es un personaje de voz sintética creado en 2008.
            Originalmente fue una broma de April Fools como "fake Vocaloid",
            pero se volvió extremadamente popular dentro de la comunidad UTAU.
          </Text>

          <Text variant="bodyMedium" style={{ marginTop: 10 }}>
            Es conocida por su cabello rojo en twintails, personalidad
            energética y canciones como Fukkireta y Teto Territory.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 15 },
  card: { marginBottom: 15, borderRadius: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
});