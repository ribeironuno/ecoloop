import {Text, View, Pressable} from "native-base";
import {Camera, useCameraDevice, useCameraPermission} from "react-native-vision-camera";
import React, {useRef, useEffect, useState} from "react";
import {ImageBackground, StyleSheet, Image, Linking} from "react-native";
import {faCamera, faRepeat, faUpload} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-native-fontawesome";
import {Button, useTheme} from "@ui-kitten/components";
import {useNavigation} from "@react-navigation/native";
import RNFS from 'react-native-fs';
// @ts-ignore
import { MR_API_KEY } from '@env';


function MaterialRecognizerHomeScreen() {
    const navigation = useNavigation();

    const device = useCameraDevice('back');
    const {hasPermission, requestPermission} = useCameraPermission();
    const [photoUri, setPhotoUri] = useState(null);
    const camera = useRef(null);

    const [currentTipIndex, setCurrentTipIndex] = useState(0);
    const tips = [
        "Certifique-se de que há boa iluminação.",
        "O material deve ser o único objeto na câmara.",
        "Mantenha o objeto estável e centralizado."
    ];

    const theme = useTheme();

    //Icons

    const cameraIcon = () => (
        <FontAwesomeIcon
            icon={faCamera}
            size={32}
            color={theme["background-basic-color-1"]}
        />
    );

    const repeatIcon = () => (
        <FontAwesomeIcon
            icon={faRepeat}
            size={32}
            color={theme["color-danger-500"]}
        />
    );

    const submitIcon = () => (
        <FontAwesomeIcon
            icon={faUpload}
            size={32}
            color={theme["color-success-600"]}
        />
    );

    // Funtions

    const takePhoto = async () => {
        try {
            const photo = await camera.current?.takePhoto();
            setPhotoUri(photo.path);
            console.log('Photo taken:', photo);
        } catch (error) {
            console.error('Error taking photo:', error);
        }
    };

    const repeatTakePhoto = async () => {
        setPhotoUri(null);
    };

    const submitPhoto = async () => {
        try {
            const image = await RNFS.readFile(photoUri, 'base64');

            const response = await fetch(`https://detect.roboflow.com/plastic-segregation-od/5?api_key=${MR_API_KEY}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: image,
            });

            const data = await response.json();
            const material = data.predictions?.[0]?.class ?? "undefined";

            setPhotoUri(null);
            navigation.navigate("MaterialRecognizerResultScreen", {material: material});
        } catch (error) {
            console.error("Error:", error.message);
        }
    };

    const openCameraSettings = () => {
        Linking.openSettings();
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTipIndex((prevIndex) => (prevIndex + 1) % tips.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // Validate permission

    useEffect(() => {
        if (!hasPermission) {
            requestPermission();
        }
    }, [hasPermission]);

    if (hasPermission) {
        return (
            <ImageBackground
                source={require("../../images/recycling_bg.png")}
                style={styles.container}
            >
                <Text style={styles.instructionText1}>
                    Aponte a câmara {''}
                    <FontAwesomeIcon
                        icon={faCamera}
                        size={20}
                        color={"#000000"}
                    />
                </Text>
                <Text style={styles.instructionText2}>
                    para o material que pretende reconhecer!
                </Text>
                <Text style={styles.tipText}>{tips[currentTipIndex]}</Text>
                <View style={styles.container}>
                    <View style={styles.cameraWrapper}>
                        {!photoUri ? (
                            <Camera
                                ref={camera}
                                style={StyleSheet.absoluteFill}
                                device={device}
                                isActive={true}
                                photo={true}
                                photoQualityPrioritization="speed"
                            />
                        ) : (
                            <Image source={{uri: 'file://' + photoUri}} style={styles.photoPreview}/>
                        )}
                    </View>
                </View>
                <View
                    style={{flex: 0.8, justifyContent: "center", alignItems: "center"}}
                >
                    {!photoUri ? (
                        <Button
                            accessoryLeft={cameraIcon}
                            onPress={takePhoto}
                        >
                            Analisar
                        </Button>
                    ) : (
                        <View style={{flexDirection: "row", justifyContent: "space-between", width: '80%'}}>
                            <Button
                                accessoryLeft={repeatIcon}
                                onPress={repeatTakePhoto}
                                status={"danger"}
                                appearance="outline"
                            >
                                Repetir
                            </Button>
                            <Button
                                accessoryLeft={submitIcon}
                                onPress={submitPhoto}
                                appearance="outline"
                            >
                                Analisar
                            </Button>
                        </View>
                    )}
                </View>
            </ImageBackground>
        );
    }

    return (
        <ImageBackground
            source={require("../../images/recycling_bg.png")}
            style={styles.container}
        >
            <View style={styles.noPermissionContainer}>
                <Text style={styles.noPermissionText}>Não tem permissão para usar a câmara!</Text>
                <Pressable onPress={openCameraSettings}>
                    <Text style={styles.permissionLinkText}>Altere as permissões nas Definições</Text>
                </Pressable>
                <Image
                    source={require("../../images/camera_permission_denied.png")}
                    resizeMode="cover"
                />
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingTop: 30,
    },
    noPermissionContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    noPermissionText: {
        fontSize: 21,
        color: "#333333",
        marginBottom: 10,
    },
    permissionLinkText: {
        fontSize: 16,
        color: "#1E90FF",
        textDecorationLine: "underline",
    },
    cameraWrapper: {
        width: 350,
        height: 450,
        borderRadius: 20,
        overflow: 'hidden',
    },
    instructionText1: {
        fontSize: 21,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 20,
        color: "#000000"
    },
    instructionText2: {
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 10,
        color: "#000000"
    },
    tipText: {
        fontSize: 16,
        fontFamily: 'Arial',
        fontStyle: 'italic',
        textAlign: 'center',
        marginTop: 15,
        color: "#666666"
    },
    photoPreview: {
        width: '100%',
        height: '100%',
    },
});

export default MaterialRecognizerHomeScreen;
