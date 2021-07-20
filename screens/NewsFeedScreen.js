import React from 'react';
import { View, FlatList } from 'react-native';
import NewPostButton from '../components/NewsFeedScreen/NewPostButton';
import Post from '../components/NewsFeedScreen/Post';


const renderPosts = (item) => <Post body={item.item.body} />;

const NewsFeedScreen = ({ navigation, route }) => {

    const posts = [
        { id: "1", body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
        { id: "2", body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }
    ];

    return (
        <FlatList
            data={posts}
            renderItem={renderPosts}
            ListHeaderComponent={NewPostButton}
            ListHeaderComponentStyle={{ flex: 1, marginBottom: 5 }}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            showsVerticalScrollIndicator={false}
        />
    );
};

export default NewsFeedScreen;