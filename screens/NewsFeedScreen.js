import React from 'react';
import { View, Text } from 'react-native';


const HomeScreen = ({navigation, route}) => {
    return (
        <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
            <Text>Home Screen</Text>
        </View>
    );
};

export default HomeScreen;