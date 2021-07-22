import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../shared/AppText';
import OAuthOption from './OAuthOption';


const OAuthOptions = props => {
    return (
        <View>
            <AppText>Sign up with one of the following options</AppText>
            <View style={styles.row}>
                <OAuthOption iconName='facebook' />
                <OAuthOption iconName='google' />
            </View>
        </View>

    );
};

const styles = StyleSheet.create({
    row: {
        justifyContent: 'space-between',
        flexDirection: 'row',
        marginVertical: 10
    }
});

export default OAuthOptions;