import {createStackNavigator} from "@react-navigation/stack";
import * as React from "react";
import {AvatarSelectionScreen,LoginScreen, RegisterScreen} from "../../screens/auth";
import BottomTabNavigation from "../BottomTabNavigation";

const AuthStack = () => {
    const Stack = createStackNavigator();

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="RegisterScreen"
                component={RegisterScreen}
                options={{headerShown: false}}
            />
            <Stack.Screen
                name="LoginScreen"
                component={LoginScreen}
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
