import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import NewsFeedScreen from '../screens/NewsFeedScreen';
import NewPostScreen from '../screens/NewPostScreen';


const Stack = createStackNavigator();
const HomeStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="NewsFeedScreen" component={NewsFeedScreen} options={{title: 'Moments'}}/>
            <Stack.Screen name="NewPostScreen" component={NewPostScreen} options={{title: 'Create Post'}}/>
        </Stack.Navigator>
    );
};

export default HomeStack;