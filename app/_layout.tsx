import { Convex } from "@/providers/Convex";
import MainProvider from "@/providers/MainProvider";
import storage from "@/utils/storage";
import {
  JosefinSans_400Regular,
  JosefinSans_500Medium,
  JosefinSans_600SemiBold,
  JosefinSans_700Bold,
  useFonts,
} from "@expo-google-fonts/josefin-sans";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";
import "react-native-gesture-handler";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Keep the splash screen visible while fonts load
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [ready, setReady] = useState(false);

  const [fontsLoaded] = useFonts({
    regular: JosefinSans_400Regular,
    medium: JosefinSans_500Medium,
    "semi-bold": JosefinSans_600SemiBold,
    bold: JosefinSans_700Bold,
  });

  const loadResources = useCallback(async () => {
    try {
      const savedTheme = await storage.getItem("theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      } else {
        await storage.saveItem("theme", "light"); // default value
      }
    } catch (e) {
      console.warn("Failed to load theme:", e);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  useEffect(() => {
    if (fontsLoaded && ready) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, ready]);

  if (!fontsLoaded || !ready) {
    return null; // Prevent rendering until fonts are ready
  }

  return (
    <GestureHandlerRootView>
      <Convex>
        <MainProvider theme={theme} setTheme={setTheme}>
          <Stack screenOptions={{ headerShown: false }} />
        </MainProvider>
      </Convex>
    </GestureHandlerRootView>
  );
}
