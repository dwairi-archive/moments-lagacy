import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import AppText from '../shared/AppText';
import ProfilePictureRounded from '../shared/ProfilePictureRounded';

const NewPostButton = props => {

    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <ProfilePictureRounded width={40} height={40} />
            <TouchableOpacity onPress={() => navigation.navigate('NewPostScreen')} style={styles.input}>
                <AppText>What's on your mind?</AppText>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        //minHeight: 55,
        //maxHeight: 200,
        //height: 100,
        width: '100%',
        alignSelf: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#ddd',
        flexDirection: 'row',
    },
    input: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        padding: 5,
    }
});

export default NewPostButton;