<<<<<<< HEAD
import React, {useEffect} from "react";
=======
import React from "react";
>>>>>>> 8d9166c (#11 Add quiz, user base domain on backend; UI base logic for quiz)
import {AppRegistry} from "react-native";
import {NativeBaseProvider} from "native-base";
import BottomTabNavigation from "./app/navigation/BottomTabNavigation";
import * as eva from "@eva-design/eva";
import {ApplicationProvider, Layout} from "@ui-kitten/components";
import light_theme from "./themes/light_theme.json";
import dark_theme from "./themes/dark_theme.json";
import {DarkTheme} from "@react-navigation/native";
<<<<<<< HEAD
import {useCameraPermission} from 'react-native-vision-camera';

function HeadlessCheck({isHeadless}: { isHeadless: boolean }) {
    return isHeadless ? null : <App/>;
}

function App() {

    const { hasPermission, requestPermission } = useCameraPermission();

    useEffect(() => {
        const checkCameraPermission = async () => {
            // If the permission has not been granted yet, request it
            if (!hasPermission) {
                await requestPermission();
            }
        };

        checkCameraPermission();
    }, [hasPermission, requestPermission]);

    return (
        <ApplicationProvider {...eva} theme={{...eva.light, ...light_theme}}>
            <NativeBaseProvider>
                <Layout style={{flex: 1}}>
                    <BottomTabNavigation/>
                </Layout>
            </NativeBaseProvider>
        </ApplicationProvider>
    );
=======

function HeadlessCheck({isHeadless}: { isHeadless: boolean }) {
  return isHeadless ? null : <App/>;
}

function App() {
  return (
    <ApplicationProvider {...eva} theme={{...eva.light, ...light_theme}}>
      <NativeBaseProvider>
        <Layout style={{flex: 1}}>
          <BottomTabNavigation/>
        </Layout>
      </NativeBaseProvider>
    </ApplicationProvider>
  );
>>>>>>> 8d9166c (#11 Add quiz, user base domain on backend; UI base logic for quiz)
}

AppRegistry.registerComponent("app", () => HeadlessCheck);

export default App;
