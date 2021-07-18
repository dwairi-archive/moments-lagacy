import React from 'react';
import {View, Text, StyleSheet, TextInput, TouchableOpacity} from 'react-native';
import AppText from '../shared/AppText';
import ProfilePictureRounded from '../shared/ProfilePictureRounded';

const NewPostInput = props => {
    return (
        <View style={styles.container}>
            <ProfilePictureRounded width={40} height={40}/>
            <TouchableOpacity onPress={console.log('press')} style={styles.input}>
                <AppText>What's on your mind?</AppText>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        minHeight: 55,
        maxHeight: 200,
        height: '20%',
        width: '100%',
        alignSelf: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#ddd',
        flexDirection: 'row'
    },
    input: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        padding: 5,
    }
});

export default NewPostInput;