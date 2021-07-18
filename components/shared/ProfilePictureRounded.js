import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const getStyles = (width, height) => StyleSheet.create({
    container: {
        width: width,
        height: height,
        borderRadius: width/2,
        margin: 5
    }
});

const ProfilePictureRounded = props => {

    const { width, height } = props;
    const styles = getStyles(width, height);

    return (
        <Image source={require('../../assets/person.jpeg')} style={styles.container}/>
    );
};




export default ProfilePictureRounded;