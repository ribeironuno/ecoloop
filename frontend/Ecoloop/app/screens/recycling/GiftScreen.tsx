import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import { useFocusEffect } from '@react-navigation/native';
import CommonTitle from "../../common/CommonTitle";

export default function GiftScreen() {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (open) {
      const timeout = setTimeout(() => {
        setOpened(true);
      }, 1000);

      return () => clearTimeout(timeout);
    }
  }, [open]);

  // Reset state when the screen is focused
  useFocusEffect(
    React.useCallback(() => {
      setOpen(false);
      setOpened(false);
    }, [])
  );

  return (
    <View style={styles.backgroundWrapper}>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <CommonTitle text="Parabéns!" />
          <CommonTitle text="Ganhaste um Presente" />
        </View>

        {!open && (
          <Pressable
            onPress={() => {
              setOpen(true);
            }}
          >
            <Image
              source={require("../../../assets/gifs/present-shaking.gif")}
              style={styles.image}
            />
          </Pressable>
        )}

        {open && !opened && (
          <Image
            source={require("../../../assets/gifs/present-opening.gif")}
            style={styles.image}
          />
        )}

        {opened && (
          <Image
            source={require("../../../assets/gifs/last-frame.gif")}
            style={styles.image}
          />
        )}

        <Text style={{ fontSize: 20 }}>clica no presente para abrir</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundWrapper: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#DBF3D2",
  },
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    height: "100%",
    marginBottom: 200,
  },
  image: {
    height: 250,
    resizeMode: "contain",
  },
  textContainer: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: 30,
  },
});
