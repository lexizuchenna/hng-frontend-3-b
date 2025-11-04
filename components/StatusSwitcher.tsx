import { Status } from "@/app";
import { COLORS, themeColors } from "@/constants";
import { useMainContext } from "@/providers/MainProvider";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const statusArr: Status[] = ["all", "active", "completed"];

export default function StatusSwitcher({
  status,
  setStatus,
}: {
  status: Status;
  setStatus: React.Dispatch<React.SetStateAction<Status>>;
}) {
  const { theme } = useMainContext();
  const iTheme = themeColors[theme];

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        backgroundColor: iTheme.primaryBg,
        height: 48,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 5,
        borderBottomRightRadius: 5,
        columnGap: 18,
        marginTop: 16,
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
  );
}

const styles = StyleSheet.create({
  footerText: {
    fontFamily: "regular",
    fontSize: 14,
    letterSpacing: -0.17,
  },
});
