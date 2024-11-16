import React, {useEffect, useState} from "react";
import {Image, ImageBackground, SafeAreaView, StyleSheet, View} from "react-native";
import {Button, Card, Modal, Text, useTheme} from "@ui-kitten/components";
import {useNavigation} from "@react-navigation/native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faQrcode} from "@fortawesome/free-solid-svg-icons";
import NetInfo from "@react-native-community/netinfo";
import config from "../../../config";
import BackgroundContainer from "../../common/BackgroundContainer";

const USER_ID = "67250887c2e60728c955dbcb";
const API_ENDPOINT = config.API_ENDPOINT;
const USER_API = `${API_ENDPOINT}/user/${USER_ID}`;

const QRIcon = ({color = "#000"}) => (
  <FontAwesomeIcon icon={faQrcode} size={32} color={color}/>
);

function RecyclingHomeScreen() {
  const navigation = useNavigation();
  const theme = useTheme();

  const [userData, setUserData] = useState(null);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleQrCodePress = () => {
    if (userData) {
      navigation.navigate("ReadingQrCodeScreen", {userData});
    }
  };

  const fetchUserData = async () => {
    try {
      const isConnected = await NetInfo.fetch().then((state) => state.isConnected);
      if (!isConnected) {
        setErrorMessage("Sem internet! Verifique a sua conexão.");
        setErrorVisible(true);
        return;
      }

      const response = await fetch(USER_API);
      if (response.status === 200) {
        const data = await response.json();
        data.todayRecyclingCount = 2;
        setUserData(data);
      } else {
        setErrorMessage("Houve um pequeno erro, tente novamente.");
        setErrorVisible(true);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      setErrorMessage("Houve um pequeno erro, tente novamente.");
      setErrorVisible(true);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <BackgroundContainer>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.titleContainer}>
          <Text status="primary" category="h1">Vamos reciclar?</Text>
        </View>

        <View style={styles.imgContainer}>
          <Image style={styles.img} source={require("../../images/lets_recycle.png")}/>
        </View>

        {userData && (
          <>
            <View style={styles.userDataContainer}>
              <Text category="h6" style={{marginBottom: 0, textAlign: 'center'}}>
                {userData.ecoMonthProgressDto.monthEcoXp > 0
                  ? `Parabéns, ${userData.username}!`
                  : `Vamos começar, ${userData.username}?`
                }
              </Text>
              <Text category="h6" style={{marginTop: 10, textAlign: 'center'}}>
                {userData.ecoMonthProgressDto.monthEcoXp > 0
                  ? `Ganhou ${userData.ecoMonthProgressDto.monthEcoXp} Eco XP este mês!`
                  : `Comece a acumular Eco XP e ajude o meio ambiente!`
                }
              </Text>
            </View>

            {userData.todayRecyclingCount < 2 &&
                <View style={styles.buttonContainer}>
                    <Button
                        onPress={handleQrCodePress}
                        accessoryLeft={() => <QRIcon color={theme["background-basic-color-1"]}/>}
                    >
                        Ler o QR code
                    </Button>
                </View>
            }

            {/*Reached the limit*/}
            {userData.todayRecyclingCount >= 2 &&
                <View style={styles.blockedSection}>
                    <Image style={styles.imgWarning} source={require("../../images/confetti.png")}/>
                    <Text category="h6" style={{marginTop: 10, textAlign: 'center'}}>
                        Atingiu o seu limite diário
                    </Text>
                    <Text category="h6" style={{marginTop: 2, textAlign: 'center'}}>
                        de 2 reciclagens!
                    </Text>
                </View>
            }

          </>
        )}

        <Modal
          visible={errorVisible}
          backdropStyle={styles.backdrop}
          onBackdropPress={() => setErrorVisible(false)}
        >
          <Card disabled={true}>
            <Text category="h6" style={{marginBottom: 10}}>Ocorreu algum erro</Text>
            <Text>{errorMessage}</Text>
            <Button style={{marginTop: 20}} onPress={() => setErrorVisible(false)}>OK</Button>
          </Card>
        </Modal>
      </SafeAreaView>
    </BackgroundContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 30,
  },
  img: {
    width: 300,
    height: 300,
  },
  imgWarning: {
    width: 60,
    height: 60,
  },
  safeArea: {
    flex: 1,
    justifyContent: "space-between",
    marginBottom: 60,
  },
  cameraWrapper: {
    width: 400,
    height: 550,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
  },
  titleContainer: {
    alignItems: "center",
    paddingVertical: 35,
  },
  imgContainer: {
    alignItems: "center",
    paddingVertical: 25,
  },
  userDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  blockedSection: {
    alignItems: "center",
    marginTop: 40,
    paddingBottom: 70,
  },
  buttonContainer: {
    alignItems: "center",
    paddingBottom: 70,
  },
  backdrop: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
});

export default RecyclingHomeScreen;