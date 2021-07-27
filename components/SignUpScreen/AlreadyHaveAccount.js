import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import AppText from '../shared/AppText';


const AlreadyHaveAccount = props => {

    const {onPress} = props;

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <AppText c>
                Already have an acconut? Log in
            </AppText>
        </TouchableOpacity>

    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 10
    }
});

export default AlreadyHaveAccount;