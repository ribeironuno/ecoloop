import React from "react";
import {AppRegistry} from "react-native";
import {NativeBaseProvider} from "native-base";
import BottomTabNavigation from "./app/navigation/BottomTabNavigation";
import * as eva from "@eva-design/eva";
import {ApplicationProvider, Layout} from "@ui-kitten/components";
import light_theme from "./themes/light_theme.json";
import dark_theme from "./themes/dark_theme.json";
import {DarkTheme} from "@react-navigation/native";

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
}

AppRegistry.registerComponent("app", () => HeadlessCheck);

export default App;
