import { Status } from "@/app";
import { COLORS, themeColors } from "@/constants";
import { Todo, useMainContext } from "@/providers/MainProvider";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const statusArr: Status[] = ["all", "active", "completed"];

export default function ListFooter({
  status,
  setStatus,
  todos,
}: {
  status: Status;
  setStatus: React.Dispatch<React.SetStateAction<Status>>;
  todos: Todo[];
}) {
  const { theme } = useMainContext();

  const iTheme = themeColors[theme];

  const leftTodos = todos.filter((todo) => todo.status === "active");
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        backgroundColor: iTheme.primaryBg,
        height: 52,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 5,
        borderBottomRightRadius: 5,
      }}
    >
      <Text style={[styles.footerText, { color: iTheme.text2 }]}>
        {leftTodos.length} items left
      </Text>
      {Platform.OS === "web" && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",

            height: "100%",
            columnGap: 18,
          }}
        >
          {statusArr.map((stat) => (
            <TouchableOpacity key={stat} onPress={() => setStatus(stat)}>
              <Text
                style={[
                  styles.footerText,
                  {
                    color: stat === status ? COLORS.accent : iTheme.text2,
                    textTransform: "capitalize",
                    fontFamily: "bold",
                  },
                ]}
              >
                {stat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
      <TouchableOpacity disabled={!todos.length}>
        <Text style={[styles.footerText, { color: iTheme.text2 }]}>
          Clear completed
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footerText: {
    fontFamily: "regular",
    fontSize: 14,
    letterSpacing: -0.17,
  },
});
