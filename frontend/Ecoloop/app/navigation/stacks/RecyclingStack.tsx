import {createStackNavigator} from "@react-navigation/stack";
import * as React from "react";
import {
  QuizQuestionsScreen,
  RecyclingHomeScreen,
  SuccessQRScreen,
  SuccessQuizScreen
} from "../../screens/recycling/index";

const RecyclingStack = () => {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="RecyclingHomeScreen"
        component={RecyclingHomeScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SuccessQRScreen"
        component={SuccessQRScreen}
        options={{title: ""}}
      />
      <Stack.Screen
        name="SuccessQuizScreen"
        component={SuccessQuizScreen}
        options={{title: ""}}
      />
      <Stack.Screen
        name="QuizQuestionsScreen"
        component={QuizQuestionsScreen}
        options={{title: ""}}
      />
    </Stack.Navigator>
  );
};

export default RecyclingStack;
