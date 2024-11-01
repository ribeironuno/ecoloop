import { faQrcode } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { useNavigation } from "@react-navigation/native";
import { Button, Layout, Text, useTheme } from "@ui-kitten/components";
import React from "react";
import { SafeAreaView, View } from "react-native";

function RecyclingHomeScreen() {
  const navigation = useNavigation();
  const theme = useTheme();

  const QRIcon = () => (
    <FontAwesomeIcon
      icon={faQrcode}
      size={32}
      color={theme["background-basic-color-1"]}
    />
  );

  return (
    <Layout style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ alignItems: "center", paddingTop: 40 }}>
          <Text status="primary" category="h1">
            Vamos reciclar?
          </Text>
        </View>

        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Button
            onPress={() => navigation.navigate("SuccessQRScreen")}
            accessoryLeft={QRIcon}
          >
            Ler o QR code
          </Button>
        </View>
      </SafeAreaView>
    </Layout>
  );
}

export default RecyclingHomeScreen;
