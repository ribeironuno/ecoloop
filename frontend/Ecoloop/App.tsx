import {AppRegistry} from "react-native";
import {NativeBaseProvider} from "native-base";
import BottomTabNavigation from "./app/navigation/BottomTabNavigation";
import * as eva from "@eva-design/eva";
import {ApplicationProvider, Layout} from "@ui-kitten/components";
import light_theme from "./themes/light_theme.json";
import messaging from "@react-native-firebase/messaging";
import {useEffect} from "react";
import {PermissionsAndroid} from "react-native";
import PushNotification, {Importance} from "react-native-push-notification";
import config from "./config"
import {DarkTheme} from "@react-navigation/native";
import {useEffect} from "react"
import {useCameraPermission} from 'react-native-vision-camera';

function HeadlessCheck({isHeadless}: { isHeadless: boolean }) {
    return isHeadless ? null : <App/>;
}

PushNotification.createChannel({
    channelId: "ecoloop",
    channelName: "ecoloop",
    channelDescription: "",
    playSound: true,
    soundName: "notification.mp3",
    importance: Importance.HIGH,
    vibrate: true,
});

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    PushNotification.localNotification({
        message: remoteMessage.notification.body,
        title: remoteMessage.notification.title,
        channelId: "ecoloop",
    });
});

async function registerDeviceToken(token: string) {
    return fetch(config.API_ENDPOINT + "/notifications/device-token", {
        method: "post",
        body: JSON.stringify({token: token}),
        headers: {"Content-Type": "application/json"},
    });
}

function App() {

    const {hasPermission, requestPermission} = useCameraPermission();

    useEffect(() => {
        const checkCameraPermission = async () => {
            // If the permission has not been granted yet, request it
            if (!hasPermission) {
                await requestPermission();
            }
        };

        checkCameraPermission();
    }, [hasPermission, requestPermission]);

    async function requestUserPermission() {
        PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );
        const authStatus = await messaging().requestPermission();
        const enabled =
            authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
            authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (enabled) {
            console.log("Authorization status:", authStatus);
        }
    }

    async function getToken() {
        try {
            await messaging().registerDeviceForRemoteMessages();
            const token = await messaging().getToken();
            registerDeviceToken(token);
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        requestUserPermission();
        getToken();
    }, []);

    useEffect(() => {
        const unsubscribe = messaging().onMessage(async (remoteMessage) => {
            PushNotification.localNotification({
                message: remoteMessage.notification.body,
                title: remoteMessage.notification.title,
                channelId: "ecoloop",
            });
        });

        return unsubscribe;
    }, []);

    return (
        <ApplicationProvider {...eva} theme={{...eva.light, ...light_theme}}>
            <NativeBaseProvider>
                <Layout style={{flex: 1}}>
                    <BottomTabNavigation/>
                </Layout>
            </NativeBaseProvider>
        </ApplicationProvider>
    );
}

AppRegistry.registerComponent("app", () => HeadlessCheck);

export default App;
