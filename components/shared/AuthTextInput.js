import { useTheme } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
import AppText from './AppText';
import Validation from './Validation';

const AuthTextInput = props => {

    const { label, onChangeText, value, secure, validationMsg, validationTest, keyboardType } = props;
    const { colors } = useTheme();
    const styles = getStyles(colors);

    const [blurred, setBlurred] = useState(false);

    return (
        <View style={styles.container}>
            <AppText style={styles.label}>{label}</AppText>
            <TextInput
                style={styles.input}
                onChangeText={onChangeText}
                value={value}
                secureTextEntry={secure}
                onBlur={() => setBlurred(true)}
                keyboardType={keyboardType}
                autoCapitalize='none'
            />
            {(blurred || (secure && value.length !== 0)) && <Validation message={validationMsg} validationTest={validationTest} value={value} />}
        </View>
    );
};


const getStyles = colors => StyleSheet.create({
    container: {
        marginVertical: 5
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
        elevation: 1,
        marginTop: 4
    },
});

export default AuthTextInput;