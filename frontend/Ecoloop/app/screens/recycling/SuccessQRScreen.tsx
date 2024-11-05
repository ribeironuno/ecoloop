import React, {useState} from "react";
import {View, SafeAreaView} from "react-native";
import {Text, Button, useTheme} from "@ui-kitten/components";
import {useNavigation, useRoute} from "@react-navigation/native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faThumbsUp, faThumbsDown} from "@fortawesome/free-solid-svg-icons";
import Model from "../../components/Model";
import {Canvas} from "@react-three/fiber/native";
import useControls from "r3f-native-orbitcontrols";

const SuccessQRScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const theme = useTheme();
  const {data} = route.params || {};

  const ThumbsUp = () => (
    <FontAwesomeIcon
      icon={faThumbsUp}
      size={32}
      color={theme["background-basic-color-1"]}
    />
  );

  const ThumbsDown = () => (
    <FontAwesomeIcon
      icon={faThumbsDown}
      size={32}
      color={theme["background-basic-color-1"]}
    />
  );

  const Character3DScreen = () => {
    const [OrbitControls] = useControls();

    return (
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
        <Model scale={[1, 1, 1]}/>
      </Canvas>
    );
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme["background-basic-color-1"],
        marginBottom: 60,
      }}
    >
      <View style={{alignItems: "center", paddingVertical: 10}}>
        <Text status="primary" category="h1">
          Muitos parabéns!
        </Text>
      </View>

      <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
        <Character3DScreen/>
      </View>

      <View
        style={{alignItems: "center", paddingVertical: 20, paddingBottom: 40}}
      >
        <Text status="primary" category="h4">
          Ganhou {data.xpEarned} ecoXP!
        </Text>
        <Text category="h6" style={{textAlign: "center", marginVertical: 10}}>
          Quer aumentar o seu prémio ao mesmo tempo que melhora o seu
          conhecimento?
        </Text>

        {/* Buttons container */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            width: "80%",
            marginTop: 20,
          }}
        >
          <Button
            onPress={() => navigation.navigate("QuizQuestionsScreen", {data})}
            accessoryLeft={ThumbsUp}
          >
            Sim quero!
          </Button>
          <Button
            onPress={() => navigation.navigate("RecyclingHomeScreen")}
            accessoryLeft={ThumbsDown}
            status="danger"
          >
            Não quero!
          </Button>
        </View>
      </View>
    </SafeAreaView>
  )
    ;
};

export default SuccessQRScreen;
