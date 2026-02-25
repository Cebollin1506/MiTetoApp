import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { COLORS } from "../../../constants/colors";
import SongDetailScreen from "../screens/SongDetailScreen";
import SongsScreen from "../screens/SongsScreen";

const Stack = createNativeStackNavigator();

export default function SongStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: "white",
      }}
    >
      <Stack.Screen
        name="Lista de Canciones"
        component={SongsScreen}
      />
      <Stack.Screen
        name="Detalle"
        component={SongDetailScreen}
      />
    </Stack.Navigator>
  );
}