import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import NewPostButton from '../components/NewsFeedScreen/NewPostButton';
import Post from '../components/NewsFeedScreen/Post';
import { fetchPosts } from '../store/actions/PostActions/fetchPosts';

const renderPosts = (item) => <Post body={item.item.body} createdAt={item.item.createdAt} />;

const NewsFeedScreen = ({ navigation, route }) => {

    const posts = useSelector(state => state.posts.posts);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchPosts());
    }, [navigation]);

    const refreshPosts = () => {
        setIsRefreshing(true);
        dispatch(fetchPosts());
        setIsRefreshing(false);
    };

    return (
        <FlatList
            data={posts}
            renderItem={renderPosts}
            ListHeaderComponent={NewPostButton}
            ListHeaderComponentStyle={{ flex: 1, marginBottom: 5 }}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            showsVerticalScrollIndicator={false}
            refreshing={isRefreshing}
            keyExtractor={(item, index) => item.id.toString()}
            onRefresh={refreshPosts}
        />
    );
};

export default NewsFeedScreen;