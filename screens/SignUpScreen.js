import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import KeyboardSpacer from 'react-native-keyboard-spacer';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../components/shared/AppButton';
import AppText from '../components/shared/AppText';
import AuthTextInput from '../components/shared/AuthTextInput';
import AlreadyHaveAccount from '../components/SignUpScreen/AlreadyHaveAccount';
import OAuthOptions from '../components/SignUpScreen/OAuthOptions';
import { useDispatch } from "react-redux";
import { registerUser } from "../store/actions/registrationActions/registerUser";
import TextButton from '../components/shared/TextButton';

const SignUpScreen = ({ navigation, route }) => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();

    return (
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
            <SafeAreaView style={styles.content}>
                <AppText b style={styles.header}>Sign Up</AppText>
                <OAuthOptions
                    icon1='facebook'
                    icon2='google'
                    title='Sign up with one of the following options'
                />
                <AuthTextInput label='First Name' onChangeText={setFirstName} value={firstName} />
                <AuthTextInput label='Last Name' onChangeText={setLastName} value={lastName} />
                <AuthTextInput label='Email' onChangeText={setEmail} value={email} />
                <AuthTextInput secure label='Password' onChangeText={setPassword} value={password} />
                <AppButton
                    title='Create Account'
                    titleSize={16}
                    onPress={() => navigation.navigate("ConfirmEmailScreen")}
                />
                <TextButton c title='Already have an account? Login' onPress={() => navigation.navigate('LoginScreen')}/>
                {Platform.OS === 'ios' ? <KeyboardSpacer /> : <KeyboardAvoidingView />}
            </SafeAreaView>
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
        padding: 20,
    },
    header: {
        fontSize: 28
    }
});

export default SignUpScreen;