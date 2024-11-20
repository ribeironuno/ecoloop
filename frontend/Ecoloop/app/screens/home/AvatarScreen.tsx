import React, {useEffect, useState} from "react";
import {Button, HStack, Image, Spinner, Text, View} from "native-base";
import BackgroundContainer from "../../common/BackgroundContainer";
import {getAvatarIdFromDatabase} from "../../database/database";
import {fetchAvatarFullBodyImage} from "../../services/rpmService";
import {StyleSheet} from "react-native";

function AvatarScreen() {
    const [avatarId, setAvatarId] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadAvatar = async () => {
            try {
                const fetchedAvatarId = await getAvatarIdFromDatabase();
                setAvatarId(fetchedAvatarId);

                if (fetchedAvatarId) {
                    const imageUrl = await fetchAvatarFullBodyImage(fetchedAvatarId);
                    setImageUrl(imageUrl);
                }
            } catch (err) {
                console.error("Error loading avatar:", err.message);
                setError(err.message);
            } finally {
                setLoading(false); // Hide the spinner once loading is complete
            }
        };

        loadAvatar();
    }, []);

    const handleEditAvatar = () => {
        console.log("Edit Avatar button clicked");
        // Add your logic for editing the avatar
    };

    const handleShareWithFriends = () => {
        console.log("Share with Friends button clicked");
        // Add your logic for sharing the avatar
    };

    return (
        <BackgroundContainer>
            {loading ? (
                <View style={styles.loadingContainer}>
                    <Spinner size="large" color="green"/>
                </View>
            ) : error ? (
                <Text>Error: {error}</Text>
            ) : (
                <>
                    <Text style={styles.headerText}>
                        O teu Avatar!
                    </Text>
                    {imageUrl && (
                        <Image
                            src={imageUrl}
                            alt="Avatar"
                            style={styles.avatarImage}
                        />
                    )}
                    <View style={styles.buttonContainer}>
                        <Button
                            onPress={handleEditAvatar}
                            colorScheme="gray"
                            style={styles.roundedButton}
                        >
                            Editar avatar
                        </Button>
                        <Button
                            onPress={handleShareWithFriends}
                            colorScheme="green"
                            style={styles.roundedButton}
                        >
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
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "transparent",
    },
    headerText: {
        marginTop: 20,
        fontFamily: "sans-serif",
        fontSize: 22,
        fontWeight: "bold",
    },
    buttonContainer: {
        width: "90%",
        marginTop: 20,
    },
    roundedButton: {
        width: "100%",
        borderRadius: 30,
        marginBottom: 10,
    },
    avatarImage: {
        width: 300,
        height: 525,
        marginBottom: 20}
});

export default AvatarScreen;
