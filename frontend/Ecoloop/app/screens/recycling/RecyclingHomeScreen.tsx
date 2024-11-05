import {faQrcode} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {useNavigation} from "@react-navigation/native";
import {Button, Layout, Text, useTheme} from "@ui-kitten/components";
import React, {useEffect, useState} from "react";
import {SafeAreaView, StyleSheet, View} from "react-native";
import config from "../../../config";

function RecyclingHomeScreen() {
  const navigation = useNavigation();
  const theme = useTheme();

  const [userData, setUserData] = useState(null);

  const QRIcon = () => (
    <FontAwesomeIcon
      icon={faQrcode}
      size={32}
      color={theme["background-basic-color-1"]}
    />
  );

  // Fetch user data
  const fetchUser = async () => {
    try {
      const response = await fetch(
        config.API_ENDPOINT + "/user/67250887c2e60728c955dbcb"
      );
      const data = await response.json();
      setUserData(data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  // Call the recycle endpoint
  const callRecycleOperation = async () => {
    try {
      const response = await fetch(
        config.API_ENDPOINT + "/user/67250887c2e60728c955dbcb/recycle?qr=hash=123;expiresAt=1919797793000;token=ABFZ123"
      );
      return await response.json();
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleRecyclePress = async () => {
    const data = await callRecycleOperation();
    if (data) {
      navigation.navigate("SuccessQRScreen", { data });
    }
  };


  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <Layout style={styles.container}>
      <SafeAreaView style={styles.safeArea}>

        {/* Title Section */}
        <View style={styles.titleContainer}>
          <Text status="primary" category="h1">
            Vamos reciclar?
          </Text>
        </View>

        {/* User Data Section */}
        {userData != null && (
          <View style={styles.userDataContainer}>
            <Text category="h5" status="info">
              User: {userData.username}
            </Text>
            <Text category="h5" status="info">
              Total Eco XP: {userData.totalEcoXp}
            </Text>
            <Text category="h5" status="info">
              Monthly Eco XP: {userData.ecoMonthProgressDto.monthEcoXp}
            </Text>
          </View>
        )}

        {/* Button Section */}
        <View style={styles.buttonContainer}>
          <Button
            onPress={handleRecyclePress}
            accessoryLeft={QRIcon}
          >
            Ler o QR code
          </Button>
        </View>
      </SafeAreaView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: "space-between",
    marginBottom: 60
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
    paddingBottom: 30,
  },
});

export default RecyclingHomeScreen;