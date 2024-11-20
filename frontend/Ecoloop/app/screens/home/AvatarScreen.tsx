import React, {useEffect, useState} from "react";
import {Button, Image, Spinner, Text, View} from "native-base";
import BackgroundContainer from "../../common/BackgroundContainer";
import {getAvatarIdFromDatabase} from "../../database/database";
import {fetchAvatarFullBodyImage} from "../../services/rpmService";
import {StyleSheet} from "react-native";
import Share from "react-native-share"; // Import Share library

function AvatarScreen() {
    const [avatarId, setAvatarId] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        const loadAvatar = async () => {
            try {
                const fetchedAvatarId = await getAvatarIdFromDatabase();
                setAvatarId(fetchedAvatarId);

                if (fetchedAvatarId) {
                    const imageUrl = fetchAvatarFullBodyImage(fetchedAvatarId);
                    setImageUrl(imageUrl);
                }
            } catch (err) {
                console.error("Error loading avatar:", err.message);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadAvatar();
    }, []);

    const handleEditAvatar = () => {
        console.log("Edit Avatar button clicked");
    };

    const handleShareWithFriends = async () => {
        if (!imageUrl) {
            console.error("No image to share!");
            return;
        }

        try {
            await Share.open({
                title: "Share Avatar",
                message: "Check out my avatar!",
                url: imageUrl,
                type: "image/png",
            });
        } catch (error) {
            if (error.message !== 'User did not share') {
                console.error("Error sharing image:", error.message);
            }
        }
    };

    return (
        <BackgroundContainer>
            {loading ? (
                <View style={styles.loadingContainer}>
                    <Spinner size="large" status="basic" style={styles.greenSpinner}/>
                </View>
            ) : error ? (
                <Text>Error: {error}</Text>
            ) : (
                <>
                    <Text style={styles.headerText}>
                        O teu Avatar!
                    </Text>
                    {imageUrl && (
                        <View style={styles.imageWrapper}>
                            {!imageLoaded && (
                                <View style={styles.loadingContainer}>
                                    <Spinner size="large" status="basic" style={styles.greenSpinner}/>
                                </View>
                            )}
                            <Image
                                src={imageUrl}
                                alt="Avatar"
                                style={styles.avatarImage}
                                onLoad={() => setImageLoaded(true)}
                            />
                        </View>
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
    imageWrapper: {
        justifyContent: "center",
        alignItems: "center",
        width: 300,
        height: 525,
        position: "relative",
    },
    avatarImage: {
        width: 300,
        height: 525,
        marginBottom: 20,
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
    greenSpinner: {
        borderColor: 'green',
    },
});

export default AvatarScreen;