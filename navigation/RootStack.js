import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import NewsFeedScreen from '../screens/NewsFeedScreen';
import NewPostScreen from '../screens/NewPostScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ConfirmEmailScreen from "../screens/ConfirmEmailScreen";
import LoginScreen from '../screens/LoginScreen';
import {useSelector} from "react-redux";
import {View} from "react-native";
import AppText from "../components/shared/AppText";


const Stack = createStackNavigator();
const HomeStack = () => {
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
    const isLoading = useSelector(state => state.auth.isLoading);

    if (isLoading) {
        return (
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <AppText>Loading...</AppText>
            </View>
        );
    }

    return (
        <Stack.Navigator>
            {
                !isLoggedIn ?
                    <>
                        <Stack.Screen name='LoginScreen' component={LoginScreen} options={{headerShown: false}}/>
                        <Stack.Screen name="SignUpScreen" component={SignUpScreen} options={{headerShown: false}}/>
                        <Stack.Screen name="ConfirmEmailScreen" component={ConfirmEmailScreen}
                                      options={{headerShown: false, gestureEnabled: false}}/>
                    </>
                    :
                    <>
                        <Stack.Screen name="NewsFeedScreen" component={NewsFeedScreen}
                                      options={{title: 'Moments', gestureEnabled: false, headerLeft: () => null}}/>
                        <Stack.Screen name="NewPostScreen" component={NewPostScreen} options={{title: 'Create Post'}}/>
                    </>
            }
        </Stack.Navigator>
    );
};

export default HomeStack;