import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet } from 'react-native';
import AppText from './AppText';

const Validation = props => {

    const { message, validationTest, value } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors);

    if (validationTest !== undefined && !validationTest(value)) {
        return (
            <AppText c style={styles.text}>{message}</AppText>
        );
    }
    return null;
};

const getStyles = colors => StyleSheet.create({
    text: {
        color: colors.notification
    }
});

export default Validation;