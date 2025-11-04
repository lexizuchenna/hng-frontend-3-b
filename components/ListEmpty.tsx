import { themeColors } from "@/constants";
import { useMainContext } from "@/providers/MainProvider";
import React from "react";
import { Platform, Text, View } from "react-native";

export default function ListEmpty() {
  const { theme } = useMainContext();

  const iTheme = themeColors[theme];
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        width: "100%",
        backgroundColor: iTheme.primaryBg,
        height: Platform.OS === "web" ? 63 : 52,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: iTheme.stroke,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
      }}
    >
      <Text
        style={{
          fontSize: Platform.OS === "web" ? 18 : 12,
          color: iTheme.text1,
          fontFamily: "regular",
        }}
      >
        Create todos to see them here
      </Text>
    </View>
  );
}
