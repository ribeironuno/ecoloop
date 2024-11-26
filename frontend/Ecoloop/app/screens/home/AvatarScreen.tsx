import React, {useEffect, useState} from "react";
import {Button, Image, Spinner, Text, View} from "native-base";
import BackgroundContainer from "../../common/BackgroundContainer";
import {getImageUrlAndBase64} from "../../services/apiService";
import {StyleSheet} from "react-native";
import Share from "react-native-share";
import {useIsFocused, useNavigation} from "@react-navigation/native";
import CommonTitle from "../../common/CommonTitle";

function AvatarScreen() {
  const navigation = useNavigation();
  const [imageBase64, setImageBase64] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const isFocused = useIsFocused();

  const loadAvatar = async () => {
    try {
      const {url, base64} = await getImageUrlAndBase64("full_body");
      setImageBase64(base64);
      setImageUrl(url);
    } catch (err) {
      console.error("Error loading avatar:", err.message);
      setError("Erro ao carregar o avatar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      loadAvatar();
    }
  }, [isFocused]);

  const handleRetry = () => {
    loadAvatar();
  };

  const handleEditAvatar = () => {
    navigation.navigate("AvatarEditScreen");
  };

  const handleShareWithFriends = async () => {
    if (!imageUrl) {
      console.error("No image to share!");
      return;
    }

    try {
      await Share.open({
        title: "Partilhar Avatar",
        message: "Olha o meu avatar!",
        url: imageUrl,
        type: "image/png",
      });
    } catch (error) {
      if (error.message !== "User did not share") {
        console.error("Error sharing image:", error.message);
      }
    }
  };

  return (
    <BackgroundContainer>
      {loading ? (
        <View style={styles.loadingContainer}>
          <Spinner size="lg" color="green.500" accessibilityLabel="Loading avatar"/>
          <Text style={styles.loadingText}>A carregar avatar...</Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Button onPress={handleRetry} colorScheme="red" style={styles.retryButton}>
            Tentar novamente
          </Button>
        </View>
      ) : (
        <>
          <CommonTitle text="O teu avatar!"/>
          {imageBase64 && (
            <View style={styles.imageWrapper}>
              <Image
                source={{uri: `data:image/png;base64,${imageBase64}`}}
                alt="Avatar"
                style={styles.avatarImage}
              />
            </View>
          )}
          <View style={styles.buttonContainer}>
            <Button onPress={handleEditAvatar} colorScheme="gray" style={styles.roundedButton}>
              Editar avatar
            </Button>
            <Button onPress={handleShareWithFriends} colorScheme="green" style={styles.roundedButton}>
              Partilhar com amigos
            </Button>
          </View>
        </>
      )}
    </BackgroundContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    fontSize: 24,
    marginTop: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonContainer: {
    width: "90%",
    marginTop: 20,
  },
  loadingText: {
    fontSize: 20,
    fontWeight: '700',
    borderColor: '#151515',
    fontStyle: 'italic',
    color: '#151515',
    textAlign: 'center',
    marginTop: 4,
  },
  roundedButton: {
    width: "100%",
    borderRadius: 30,
    marginBottom: 10,
  },
  imageWrapper: {
    justifyContent: "center",
    alignItems: "center",
    width: 300,
    height: 575,
    position: "relative",
  },
  avatarImage: {
    width: 300,
    height: 575,
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "gray",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
  },
  retryButton: {
    marginTop: 10,
    borderRadius: 30,
    paddingHorizontal: 20,
  },
});

export default AvatarScreen;