import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import NewPostButton from '../components/NewsFeedScreen/NewPostButton';


const NewsFeedScreen = ({navigation, route}) => {
    return (
        <ScrollView>
            <NewPostButton />
        </ScrollView>
    );
};

export default NewsFeedScreen;