import { NativeBaseProvider } from "native-base";
import BottomTabNavigation from "./app/navigation/BottomTabNavigation";
import { AppRegistry } from "react-native";

function HeadlessCheck({ isHeadless }: { isHeadless: boolean }) {
  return isHeadless ? null : <App />;
}

function App() {
  return (
    <NativeBaseProvider>
      <BottomTabNavigation />
    </NativeBaseProvider>
  );
}

AppRegistry.registerComponent('app', () => HeadlessCheck);

export default App;