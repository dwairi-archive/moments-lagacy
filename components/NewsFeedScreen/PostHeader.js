import { SimpleLineIcons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../shared/AppText';
import ProfilePictureRounded from '../shared/ProfilePictureRounded';

const PostHeader = props => {
    const { colors } = useTheme();

    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingRight: 15 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <ProfilePictureRounded width={40} height={40} />
                <View>
                    <AppText b>{props.name}</AppText>
                    <AppText style={styles.time}>{props.createdAt.toString()}</AppText>
                </View>
            </View>
            <SimpleLineIcons name='options' size={16} color={colors.text} />
        </View>
    );
};

const styles = StyleSheet.create({
    time: {
        fontSize: 11,
        fontWeight: '300'
    }
});

export default PostHeader;