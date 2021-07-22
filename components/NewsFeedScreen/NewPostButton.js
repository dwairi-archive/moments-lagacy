import { useNavigation, useTheme } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from '../shared/AppText';
import ProfilePictureRounded from '../shared/ProfilePictureRounded';

const NewPostButton = props => {

    const navigation = useNavigation();
    const { colors } = useTheme();
    const styles = getStyles(colors);
    return (
        <View style={styles.container}>
            <ProfilePictureRounded width={40} height={40} />
            <TouchableOpacity onPress={() => navigation.navigate('NewPostScreen')} style={styles.input}>
                <AppText>What's on your mind?</AppText>
            </TouchableOpacity>
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        backgroundColor: colors.card,
        width: '100%',
        paddingVertical: 8,
        alignSelf: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        // borderColor: colors.border,
        flexDirection: 'row',
        marginBottom: 15
    },
    input: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        padding: 5,
    }
});

export default NewPostButton;