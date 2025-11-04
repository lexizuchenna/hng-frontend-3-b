import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

const Loader = ({ visible }: { visible: boolean }) => {
  const scaleValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const growAnimation = Animated.timing(scaleValue, {
      toValue: 1.5,
      duration: 500,
      useNativeDriver: true,
    });

    const shrinkAnimation = Animated.timing(scaleValue, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    });

    const loopAnimation = Animated.sequence([growAnimation, shrinkAnimation]);
    const loop = Animated.loop(loopAnimation);

    if (visible) {
      loop.start();
    } else {
      loop.stop();
    }

    return () => {
      loop.stop();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <Animated.Image
        source={require("../assets/images/logo.png")}
        style={{
          width: "auto",
          height: 80,
          // aspectRatio: 1,
          transform: [{ scale: scaleValue }],
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
});

export default Loader;
