import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import { Animated, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export default function AnimatedBackground() {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animValue, {
          toValue: 1,
          duration: 8000,
          useNativeDriver: false,
        }),
        Animated.timing(animValue, {
          toValue: 0,
          duration: 8000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  // Interpolación de colores para Kasane Teto
  const backgroundColors = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [
      "rgba(255, 221, 225, 1)", // rosa claro
      "rgba(211, 47, 47, 1)",   // rojo Teto
    ],
  });

  return (
    <Animated.View
      style={{
        position: "absolute",
        width,
        height,
        top: 0,
        left: 0,
      }}
    >
      <LinearGradient
        colors={["#FFDDEE", "#D32F2F", "#FFB6C1"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ width, height }}
      />
    </Animated.View>
  );
}