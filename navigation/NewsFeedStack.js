import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import NewsFeedScreen from '../screens/NewsFeedScreen';


const Stack = createStackNavigator();
const HomeStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="NewsFeedScreen" component={NewsFeedScreen}/>
        </Stack.Navigator>
    );
};

export default HomeStack;