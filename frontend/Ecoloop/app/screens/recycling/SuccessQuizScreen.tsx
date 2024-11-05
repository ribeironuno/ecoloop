import {faHome} from "@fortawesome/free-solid-svg-icons";
import {useNavigation} from "@react-navigation/native";
import {Button, Text, useTheme} from "@ui-kitten/components";
import React from "react";
import {SafeAreaView, View} from "react-native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import useControls from "r3f-native-orbitcontrols";
import {Canvas} from "@react-three/fiber/native";
import Model from "../../components/Model";

const SuccessQuizScreen = () => {
  const navigation = useNavigation();
  const theme = useTheme();

  const HomeIcon = () => (
    <FontAwesomeIcon
      icon={faHome}
      size={32}
      color={theme["background-basic-color-1"]}
    />
  );

  const handleNavigateToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{name: "RecyclingScreen"}],
    });
  };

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
          Já cá canta!
        </Text>
      </View>

      <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
        <Character3DScreen/>

        <Text status="primary" category="h4">
          + 42 ecoXP
        </Text>

        <Button
          onPress={handleNavigateToHome}
          accessoryLeft={HomeIcon}
          style={{marginTop: 20, marginBottom: 20}}
        >
          Voltar à página inicial
        </Button>

      </View>
    </SafeAreaView>
  );
};

export default SuccessQuizScreen;
