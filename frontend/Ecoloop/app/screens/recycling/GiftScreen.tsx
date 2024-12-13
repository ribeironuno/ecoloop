import React from "react";
import {StyleSheet, Text, View,} from "react-native";
import BackgroundContainer from "../../common/BackgroundContainer";
import CommonTitle from "../../common/CommonTitle";


export default function GiftScreen() {

  return (
    <BackgroundContainer>
      <View style={styles.container}>

        <CommonTitle text="Gift"/>

        <Text style={{ fontSize: 24 }}>Em progresso...</Text>

      </View>
    </BackgroundContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    height: "100%",
    marginBottom: 200,
  }
});
