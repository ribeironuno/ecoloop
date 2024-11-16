import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import BottomTabNavigation from './BottomTabNavigation';
import {NavigationContainer} from "@react-navigation/native";
import {AuthStack} from "./stacks";


function RootNavigation() {
    const Stack = createStackNavigator();

    return (
        <NavigationContainer independent={true}>
            <Stack.Navigator
                screenOptions={{headerShown: false}}
                initialRouteName={"BottomTabNavigation"}
            >
                <Stack.Screen
                    name="BottomTabNavigation"
                    component={BottomTabNavigation}
                />
                <Stack.Screen name="AuthStack" component={AuthStack}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default RootNavigation;