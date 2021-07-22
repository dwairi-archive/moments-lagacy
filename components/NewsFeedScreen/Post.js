import { useTheme } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import AppText from '../shared/AppText';
import PostHeader from './PostHeader';
import ReactionButton from './ReactionButton';

const Post = props => {

    const { body, createdAt } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <PostHeader name='Laura Kane' createdAt={createdAt} />
            <AppText outerViewStyle={{ padding: 10 }}>{body}</AppText>
            {/* <Image source={require('../../assets/p1.jpg')} style={{ width: '100%', height: 250}} /> */}
            <View style={styles.reactionsBar}>
                <ReactionButton iconName='heart-o' label='Like' />
                <ReactionButton iconName='comment-o' label='Comment' />
                <ReactionButton iconName='share-square-o' label='Share' />
            </View>
        </View>
    );
};

const getStyles = (colors) => StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: colors.card,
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
        borderColor: colors.border,
        height: 40
    }
});


export default Post;