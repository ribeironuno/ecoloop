import React, {useEffect, useState} from "react";
import {SafeAreaView, View, StyleSheet, ActivityIndicator} from "react-native";
import {useNavigation, useRoute} from "@react-navigation/native";
import {Button, Text, useTheme} from "@ui-kitten/components";
import {faHome} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {Canvas} from "@react-three/fiber/native";
import useControls from "r3f-native-orbitcontrols";

import Model from "../../components/Model";
import BackgroundContainer from "../../common/BackgroundContainer";

// Canvas Loader with Spinner for 3D Model
const CanvasLoader = () => {
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [OrbitControls] = useControls();

  useEffect(() => {
    const timer = setTimeout(() => setIsCanvasReady(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.canvasContainer}>
      {isCanvasReady ? (
        <Canvas
          style={{width: "100%", height: "100%"}}
          onCreated={(state) => {
            state.camera.position.set(0, 1.5, 3);
            state.camera.lookAt(0, 1, 0);
          }}
        >
          <OrbitControls enablePan enableZoom enableRotate rotateSpeed={1.5}/>
          <ambientLight intensity={1.5}/>
          <Model scale={[1, 1, 1]}/>
        </Canvas>
      ) : (
        <ActivityIndicator size="large" color="#bab86c"/>
      )}
    </View>
  );
};

const SuccessQuizScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const theme = useTheme();
  const {data} = route.params || {};

  // Home Icon for Button
  const HomeIcon = () => (
    <FontAwesomeIcon icon={faHome} size={32} color={theme["background-basic-color-1"]}/>
  );

  // Navigation Handler
  const handleNavigateToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{name: "RecyclingHomeScreen"}],
    });
  };

  return (
    <BackgroundContainer>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text status="primary" category="h1">Pontos bónus!</Text>
        </View>

        {/* Main Content */}
        <CanvasLoader/>
        <View style={styles.contentContainer}>
          <Text category="h3" style={styles.pointsText}>
            + {data?.ecoXP || 2} ecoXP
          </Text>

          <Button
            onPress={handleNavigateToHome}
            accessoryLeft={HomeIcon}
            style={styles.homeButton}
          >
            Voltar à página inicial
          </Button>
        </View>
      </SafeAreaView>
    </BackgroundContainer>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    marginBottom: 45,
  },
  headerContainer: {
    alignItems: "center",
    paddingVertical: 10,
  },
  canvasContainer: {
    flex: 1,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  contentContainer: {
    alignItems: "center",
    paddingBottom: 60,
  },
  pointsText: {
    marginBottom: 30,
    textAlign: "center",
  },
  homeButton: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "80%",
    marginBottom: 10,
  },
});

export default SuccessQuizScreen;