import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import AppButton from '../components/shared/AppButton';
import AppText from '../components/shared/AppText';
import AuthTextInput from '../components/shared/AuthTextInput';
import AlreadyHaveAccount from '../components/SignUpScreen/AlreadyHaveAccount';
import OAuthOptions from '../components/SignUpScreen/OAuthOptions';

const SignUpScreen = ({ navigation, route }) => {
    return (
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
            <View style={styles.content}>
                <AppText b style={styles.header}>Sign Up</AppText>
                <OAuthOptions />
                <AuthTextInput label='Name' />
                <AuthTextInput label='Email' />
                <AuthTextInput label='Password' />
                <AppButton title='Create Acount' titleSize={16} />
                <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })}>
                    <AlreadyHaveAccount />
                </KeyboardAvoidingView>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'space-evenly',
        padding: 25,
    },
    header: {
        fontSize: 28
    }
});

export default SignUpScreen;