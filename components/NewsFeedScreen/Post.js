import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../shared/AppText';
import PostHeader from './PostHeader';
import ReactionButton from './ReactionButton';

const Post = props => {

    const { body } = props;

    return (
        <View style={styles.container}>
            <PostHeader name='Laura Kane' />
            <AppText outerViewStyle={{ padding: 10 }}>{body}</AppText>
            <View style={styles.reactionsBar}>
                <ReactionButton iconName='heart-o' label='Like' />
                <ReactionButton iconName='comment-o' label='Comment' />
                <ReactionButton iconName='share-square-o' label='Share' />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: '#ddd',
        justifyContent: 'space-between',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 1 },
        elevation: 6
    },
    reactionsBar: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopWidth: 1,
        padding: 7
    }
});


export default Post;