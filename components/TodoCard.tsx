import { themeColors } from "@/constants";
import { Todo, useMainContext } from "@/providers/MainProvider";
import React from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface TodoCardType extends Todo {
  style?: ViewStyle;
  onUpdate: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoCard({
  title,
  status,
  style,
  _id,
  onUpdate,
  onDelete,
}: TodoCardType) {
  const { theme } = useMainContext();

  const iTheme = themeColors[theme];
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        backgroundColor: iTheme.primaryBg,
        height: Platform.OS === "web" ? 63 : 52,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: iTheme.stroke,
        cursor: "pointer",
        ...style,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          columnGap: 12,
          flex: 1,
        }}
      >
        <TouchableOpacity onPress={() => onUpdate(_id)}>
          <Image
            style={styles.icon}
            source={
              status === "active"
                ? theme === "light"
                  ? require("../assets/images/uncheck-light.png")
                  : require("../assets/images/uncheck-dark.png")
                : require("../assets/images/check.png")
            }
          />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: Platform.OS === "web" ? 18 : 12,
            color: iTheme.text1,
            fontFamily: "regular",
          }}
        >
          {title}
        </Text>
      </View>
      <TouchableOpacity
        style={{
          height: Platform.OS === "web" ? 18 : 12,
          width: Platform.OS === "web" ? 18 : 12,
        }}
        onPress={() => onDelete(_id)}
      >
        <Image
          style={{
            height: Platform.OS === "web" ? 18 : 12,
            width: Platform.OS === "web" ? 18 : 12,
          }}
          source={require("../assets/images/delete.png")}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 20,
    height: 20,
  },
});
