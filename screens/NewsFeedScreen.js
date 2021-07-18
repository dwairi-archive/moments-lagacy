import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import NewPostInput from '../components/NewsFeedScreen/NewPostInput';


const NewsFeedScreen = ({navigation, route}) => {
    return (
        <ScrollView>
            <NewPostInput />
        </ScrollView>
    );
};

export default NewsFeedScreen;