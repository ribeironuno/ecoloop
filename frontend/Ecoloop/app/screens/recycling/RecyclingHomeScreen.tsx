import React, {useEffect, useState} from "react";
import {SafeAreaView, StyleSheet, View} from "react-native";
import {Button, Card, Modal, Text, useTheme} from "@ui-kitten/components";
import {useNavigation} from "@react-navigation/native";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {faQrcode} from "@fortawesome/free-solid-svg-icons";
import NetInfo from "@react-native-community/netinfo"; // Import NetInfo for internet connectivity check
import config from "../../../config";
import BackgroundContainer from "../../common/BackgroundContainer";

// Constants for API Endpoints
const USER_ID = "67250887c2e60728c955dbcb"; // TODO: Replace with actual user ID
const API_ENDPOINT = config.API_ENDPOINT;
const USER_API = `${API_ENDPOINT}/user/${USER_ID}`;
const QR_TOKEN = "hash=123;expiresAt=1919797793000;token=ABFZ123"; // TODO: Replace with actual QR code token
const RECYCLE_API = `${API_ENDPOINT}/user/${USER_ID}/recycle?qr=${QR_TOKEN}`;

// Custom Icon Component
const QRIcon = ({color}) => (
  <FontAwesomeIcon icon={faQrcode} size={32} color={color}/>
);

function RecyclingHomeScreen() {
  const navigation = useNavigation();
  const theme = useTheme();

  const [userData, setUserData] = useState(null);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch User Data with status check
  const fetchUserData = async () => {
    try {
      const isConnected = await NetInfo.fetch().then(state => state.isConnected);
      if (!isConnected) {
        setErrorMessage("Sem internet! Verifique a sua conexão.");
        setErrorVisible(true);
        return;
      }

      const response = await fetch(USER_API);
      if (response.status === 200) {
        const data = await response.json();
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

  // Call Recycle Operation with status check
  const callRecycleOperation = async () => {
    try {
      const isConnected = await NetInfo.fetch().then(state => state.isConnected);
      if (!isConnected) {
        setErrorMessage("Sem internet! Verifique a sua conexão.");
        setErrorVisible(true);
        return null;
      }

      const response = await fetch(RECYCLE_API);
      if (response.status === 200) {
        return await response.json();
      } else {
        setErrorMessage("Houve um pequeno erro, tente novamente.");
        setErrorVisible(true);
        return null;
      }
    } catch (error) {
      console.error("Error in recycle operation:", error);
      setErrorMessage("Houve um pequeno erro, tente novamente.");
      setErrorVisible(true);
      return null;
    }
  };

  // Handle Recycle Button Press
  const handleRecyclePress = async () => {
    const data = await callRecycleOperation();
    if (data) {
      navigation.navigate("SuccessQRScreen", {data});
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <BackgroundContainer>
      <SafeAreaView style={styles.safeArea}>
        {/* Title Section */}
        <View style={styles.titleContainer}>
          <Text status="primary" category="h1">
            Vamos reciclar?
          </Text>
        </View>

        {/* User Data Section */}
        {userData && (
          <View style={styles.userDataContainer}>
            <Text category="h5" style={{marginBottom: 20}}>
              Informação temporária do utilizador
            </Text>
            <Text category="h6">User: {userData.username}</Text>
            <Text category="h6">Total Eco XP: {userData.totalEcoXp}</Text>
            <Text category="h6">Monthly Eco XP: {userData.ecoMonthProgressDto.monthEcoXp}</Text>
          </View>
        )}

        {/* Button Section */}
        <View style={styles.buttonContainer}>
          <Button
            onPress={handleRecyclePress}
            accessoryLeft={() => <QRIcon color={theme["background-basic-color-1"]}/>}
          >
            Ler o QR code
          </Button>
        </View>

        {/* Error Modal */}
        <Modal
          visible={errorVisible}
          backdropStyle={styles.backdrop}
          onBackdropPress={() => setErrorVisible(false)}
        >
          <Card disabled={true}>
            <Text category="h6" style={{marginBottom: 10}}>Ocorreu algum erro</Text>
            <Text>{errorMessage}</Text>
            <Button style={{marginTop: 20}} onPress={() => setErrorVisible(false)}>
              OK
            </Button>
          </Card>
        </Modal>
      </SafeAreaView>
    </BackgroundContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 30,
  },
  safeArea: {
    flex: 1,
    justifyContent: "space-between",
    marginBottom: 60,
  },
  titleContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  userDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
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