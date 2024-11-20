import {createStackNavigator} from "@react-navigation/stack";
import * as React from "react";
import {AvatarSelectionScreen, RegisterScreen} from "../../screens/auth";
import BottomTabNavigation from "../BottomTabNavigation";

const AuthStack = () => {
    const Stack = createStackNavigator();

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="RegisterScreen"
                component={BottomTabNavigation}
                options={{headerShown: false}}
            />
            <Stack.Screen
                name="AvatarSelectionScreen"
                component={AvatarSelectionScreen}
                options={{headerShown: false}}
            />
        </Stack.Navigator>
    );
};

export default AuthStack;
