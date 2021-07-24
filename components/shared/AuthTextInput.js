import { useTheme } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
import AppText from './AppText';

const AuthTextInput = props => {

    const { label, onChangeText, value } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <AppText style={styles.label}>{label}</AppText>
            <TextInput
                style={styles.input}
                onChangeText={onChangeText}
                value={value}
            />
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        marginVertical: 10
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        left: 5
    },
    input: {
        backgroundColor: colors.card,
        color: colors.text,
        fontSize: 16,
        width: '100%',
        height: 47,
        padding: 5,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 10,
        shadowOpacity: 0.08,
        shadowRadius: 1,
        shadowOffset: { width: 0, height: 2 },
        elevation: 1
    },
});

export default AuthTextInput;