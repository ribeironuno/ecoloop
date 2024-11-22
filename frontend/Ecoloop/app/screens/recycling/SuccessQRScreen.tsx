import React, {useEffect, useState} from "react";
import {ActivityIndicator, SafeAreaView, StyleSheet, View} from "react-native";
import {Button, Text, useTheme} from "@ui-kitten/components";
import {useIsFocused, useNavigation, useRoute} from "@react-navigation/native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faThumbsDown, faThumbsUp} from "@fortawesome/free-solid-svg-icons";
import useControls from "r3f-native-orbitcontrols";
import BackgroundContainer from "../../common/BackgroundContainer";
import {Image, Spinner} from "native-base";
import {fetchAvatarFullBodyImage, fetchAvatarHalfBodyImage} from "../../services/rpmService";
import CommonTitle from "../../common/CommonTitle";

const SuccessQRScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();

  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  const rpmData = route.params?.rpmData || {};

  useEffect(() => {
    if (!isFocused) return;

    const loadAvatar = async () => {
      try {
        setLoading(true);
        setImageLoaded(false);

        if (rpmData.avatarId) {
          const baseImageUrl = fetchAvatarHalfBodyImage(rpmData.avatarId);
          const updatedImageUrl = `${baseImageUrl}?t=${new Date().getTime()}`;
          setImageUrl(updatedImageUrl);
          console.log("Updated image URL:", updatedImageUrl);
        }
      } catch (err) {
        console.error("Error loading avatar:", err.message);
      } finally {
        setLoading(false);
      }
    };

    loadAvatar();
  }, [isFocused, rpmData.avatarId]);

  return (
    <BackgroundContainer>
      <SafeAreaView style={styles.safeArea}>
        <Header/>
        <CanvasLoader imageUrl={imageUrl} imageLoaded={imageLoaded} setImageLoaded={setImageLoaded}/>
        <PrizeSection data={route.params?.data || {}} navigation={navigation} theme={theme}/>
      </SafeAreaView>
    </BackgroundContainer>
  );
};

// Header Component
const Header = () => (
  <View style={styles.headerContainer}>
    <CommonTitle text="Muitos parabéns!" />
  </View>
);

// Canvas Loader with Spinner
const CanvasLoader = ({imageUrl, imageLoaded, setImageLoaded}) => {
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsCanvasReady(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.canvasContainer}>
      {isCanvasReady ? (
        <View style={styles.imageWrapper}>
          {!imageLoaded && (
            <View style={styles.loadingContainer}>
              <Spinner size="large" status="basic" style={styles.greenSpinner}/>
            </View>
          )}
          {imageUrl && (
            <Image
              src={imageUrl}
              alt="Avatar"
              style={styles.avatarImage}
              onLoad={() => setImageLoaded(true)}
            />
          )}
        </View>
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
      Ganhou {data.xpEarned || 0} ecoXP!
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
    marginTop: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  imageWrapper: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    width: 400,
    height: 800,
    position: "relative",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  loadingContainer: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  greenSpinner: {
    position: "absolute",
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