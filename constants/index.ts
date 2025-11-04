import { Dimensions } from "react-native";

const { height, width } = Dimensions.get("window");

export const themeColors = {
  light: {
    primaryBg: "#FFFFFF",
    secondaryBg: "#fafafa",
    text1: "#494c6b",
    text2: "#9495a5",
    text3: "#d1d2da",
    text4: "#393a4b",
    stroke: "#e3e4f1",
  },

  dark: {
    primaryBg: "#25273d",
    secondaryBg: "#181824",
    text1: "#c8cbe7",
    text2: "#5b5e7e",
    text3: "#4d5067",
    text4: "#c8cbe7",
    stroke: "#393a4b",
  },
};

export const COLORS = { accent: "#3a7cfd" };

export const SIZES = { height, width };
