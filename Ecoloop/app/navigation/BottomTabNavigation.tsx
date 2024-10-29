import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AvatarScreen, MaterialRecognizerScreen, RecyclingScreen, SettingsScreen } from '../screens/index';
import Icon from 'react-native-vector-icons/FontAwesome';


const tabList = [
  { route: 'AvatarScreen', label: 'Avatar', activeIcon: 'user', inactiveIcon: 'user', component: AvatarScreen },
  { route: 'RecyclingScreen', label: 'Recycle', activeIcon: 'recycle', inactiveIcon: 'recycle', component: RecyclingScreen },
  { route: 'MaterialRecognizerScreen', label: 'Material Recognizer', activeIcon: 'camera', inactiveIcon: 'camera', component: MaterialRecognizerScreen },
  { route: 'SettingsScreen', label: 'Settings', activeIcon: 'gears', inactiveIcon: 'gears', component: SettingsScreen },
]

const Tab = createBottomTabNavigator();

function BottomTabNavigation() {
  return (
    <NavigationContainer independent={true}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            height: 60,
            position: 'absolute',
            bottom: 16,
            right: 16,
            left: 16,
            borderRadius: 10,
          }
        }}>
        {tabList.map((tab, index) => (
          <Tab.Screen
            key={index}
            name={tab.route}
            component={tab.component}
            options={{
              tabBarShowLabel: false,
              tabBarIcon: ({ focused }) => (
                <Icon
                  name={focused ? tab.activeIcon : tab.inactiveIcon}
                  size={30}
                  color={focused ? 'blue' : 'gray'}
                />
              ),
            }}
          />))}
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default BottomTabNavigation;
