import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import NewsFeedScreen from '../screens/NewsFeedScreen';
import NewPostScreen from '../screens/NewPostScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ConfirmEmailScreen from "../screens/ConfirmEmailScreen";
import LoginScreen from '../screens/LoginScreen';


const Stack = createStackNavigator();
const HomeStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name='LoginScreen' component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="SignUpScreen" component={SignUpScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ConfirmEmailScreen" component={ConfirmEmailScreen} options={{ headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="NewsFeedScreen" component={NewsFeedScreen} options={{ title: 'Moments' }} />
            <Stack.Screen name="NewPostScreen" component={NewPostScreen} options={{ title: 'Create Post' }} />
        </Stack.Navigator>
    );
};

export default HomeStack;