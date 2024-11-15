import React, {useEffect, useState} from "react";
import {ActivityIndicator, SafeAreaView, StyleSheet, View} from "react-native";
import {Button, Text, useTheme} from "@ui-kitten/components";
import {useNavigation, useRoute} from "@react-navigation/native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faThumbsDown, faThumbsUp} from "@fortawesome/free-solid-svg-icons";
import {Canvas} from "@react-three/fiber/native";
import useControls from "r3f-native-orbitcontrols";
import DefaultCharacter from "../../components/Model";
import BackgroundContainer from "../../common/BackgroundContainer";

const SuccessQRScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const {data} = route.params || {};

  return (
    <BackgroundContainer>
      <SafeAreaView style={styles.safeArea}>
        <Header/>
        <CanvasLoader/>
        <PrizeSection data={data} navigation={navigation} theme={theme}/>
      </SafeAreaView>
    </BackgroundContainer>
  );
};

// Header Component
const Header = () => (
  <View style={styles.headerContainer}>
    <Text status="primary" category="h1">
      Muitos parabéns!
    </Text>
  </View>
);

// 3D Canvas Loader with Spinner
const CanvasLoader = () => {
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [OrbitControls] = useControls();

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsCanvasReady(true), 2000); // Delay for loading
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
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            rotateSpeed={1.5}
          />
          <ambientLight intensity={1.5}/>
          <DefaultCharacter scale={[1, 1, 1]}/>
        </Canvas>
      ) : (
        <ActivityIndicator size="large" color={"#bab86c"}/>
      )}
    </View>
  );
};

// Prize Section with Buttons
const PrizeSection = ({data, navigation, theme}) => (
  <View style={styles.prizeContainer}>
    <Text category="h3">
      Ganhou {data.xpEarned} ecoXP!
    </Text>
    <Text category="h6" style={styles.description}>
      Quer aumentar o seu prémio ao mesmo tempo que melhora o seu conhecimento?
    </Text>

    <View style={styles.buttonContainer}>
      <Button
        onPress={() => navigation.navigate("QuizQuestionsScreen", {data})}
        accessoryLeft={() => <ThumbsUpIcon theme={theme}/>}
      >
        Sim quero!
      </Button>
      <Button
        onPress={() => navigation.navigate("RecyclingHomeScreen")}
        accessoryLeft={() => <ThumbsDownIcon theme={theme}/>}
        status="danger"
      >
        Não quero!
      </Button>
    </View>
  </View>
);

// Custom Icons
const ThumbsUpIcon = ({theme}) => (
  <FontAwesomeIcon icon={faThumbsUp} size={32} color={theme["background-basic-color-1"]}/>
);

const ThumbsDownIcon = ({theme}) => (
  <FontAwesomeIcon icon={faThumbsDown} size={32} color={theme["background-basic-color-1"]}/>
);

// Styles
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    justifyContent: "space-between",
    marginBottom: 60,
  },
  headerContainer: {
    alignItems: "center",
    paddingVertical: 10,
  },
  canvasContainer: {
    flex: 1,
    marginTop: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  prizeContainer: {
    alignItems: "center",
    paddingBottom: 60,
  },
  description: {
    textAlign: "center",
    marginVertical: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "80%",
    marginTop: 20,
  },
});

export default SuccessQRScreen;