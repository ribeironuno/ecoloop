import React, {useEffect} from "react";
import {AppRegistry} from "react-native";
import {NativeBaseProvider} from "native-base";
import BottomTabNavigation from "./app/navigation/BottomTabNavigation";
import * as eva from "@eva-design/eva";
import {ApplicationProvider, Layout} from "@ui-kitten/components";
import light_theme from "./themes/light_theme.json";
import {Camera} from "react-native-vision-camera"; // Corrected import for camera permission handling

function App() {
  // Define state for camera permission status
  const [hasPermission, setHasPermission] = React.useState(false);

  useEffect(() => {
    const checkCameraPermission = async () => {
      // Check if permission is already granted
      const permission = await Camera.getCameraPermissionStatus();
      if (permission === 'authorized') {
        setHasPermission(true);
      } else {
        // If not granted, request it
        const newPermission = await Camera.requestCameraPermission();
        setHasPermission(newPermission === 'authorized');
      }
    };

    checkCameraPermission();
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

function HeadlessCheck({isHeadless}: { isHeadless: boolean }) {
  return isHeadless ? null : <App/>;
}

AppRegistry.registerComponent("main", () => HeadlessCheck);

export default App;