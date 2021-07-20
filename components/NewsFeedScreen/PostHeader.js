import React from 'react';
import { View } from 'react-native';
import AppText from '../shared/AppText';
import ProfilePictureRounded from '../shared/ProfilePictureRounded';

const PostHeader = props => {
    return (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ProfilePictureRounded width={40} height={40} />
            <AppText>{props.name}</AppText>
        </View>
    );
};

export default PostHeader;