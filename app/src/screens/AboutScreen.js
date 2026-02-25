import { Image, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import AnimatedBackground from "../../../components/AnimatedBackground";
import { COLORS } from "../../../constants/colors";

export default function AboutScreen() {
  return (
    <>
    <AnimatedBackground />
    <View style={styles.container}>
      <Card style={styles.card}>
        <View style={{ alignItems: "center", padding: 20 }}>
          <Image
            source={{ uri: "https://th.bing.com/th/id/OIP.k8Tn1vTB7_q2Vwye8LeKlwHaHa?w=200&h=200&c=7&r=0&o=7&pid=1.7&rm=3" }} // Avatar Teto
            style={styles.avatar}
          />
          <Text style={styles.text}>Nombre: Cedrik BK</Text>
          <Text style={styles.text}>Carrera: TSU en Tecnologías de la Información, Área Desarrollo de Software Multiplataforma </Text>
          <Text style={styles.text}>Materia: Desarrollo de aplicaciones moviles</Text>
        </View>
      </Card>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, justifyContent: "center", padding: 15 },
  card: { padding: 10, borderRadius: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  text: { color: COLORS.dark, marginVertical: 4, fontWeight: "bold" },
});