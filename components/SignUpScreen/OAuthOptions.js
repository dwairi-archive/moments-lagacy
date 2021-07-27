import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../shared/AppText';
import OAuthOption from './OAuthOption';


const OAuthOptions = props => {

    const {icon1, icon2, title} = props;
    return (
        <View>
            <AppText>{title}</AppText>
            <View style={styles.row}>
                <OAuthOption iconName={icon1} />
                <OAuthOption iconName={icon2} />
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