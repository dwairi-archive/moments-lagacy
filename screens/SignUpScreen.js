import React, {useState} from 'react';
import {Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet} from 'react-native';
import KeyboardSpacer from 'react-native-keyboard-spacer';
import {SafeAreaView} from 'react-native-safe-area-context';
import AppButton from '../components/shared/AppButton';
import AppText from '../components/shared/AppText';
import AuthTextInput from '../components/shared/AuthTextInput';
import OAuthOptions from '../components/SignUpScreen/OAuthOptions';
import {useDispatch} from "react-redux";
import TextButton from '../components/shared/TextButton';
import {validateUsername} from "../validation/NameValidation";
import {validateEmail} from "../validation/EmailValidation";
import {validatePassword} from "../validation/PasswordValidation";
import {registerUser} from "../store/actions/registrationActions/registerUser";

const SignUpScreen = ({navigation, route}) => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();

    const trySignUp = () => {
        let err = false;
        if (validateUsername(firstName) && validateUsername(lastName) &&
            validateEmail(email) && validatePassword(password)) {
            dispatch(registerUser({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            })).catch((e) => {
                err = true;
                console.log(e);
                Alert.alert(e.message);
            }).then(() => {
                if (!err) {
                    navigation.navigate('ConfirmEmailScreen', {email: email});
                }
            });
        }
    }

    return (
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps='handled'>
            <SafeAreaView style={styles.content}>
                <AppText b style={styles.header}>Sign Up</AppText>
                <OAuthOptions
                    icon1='facebook'
                    icon2='google'
                    title='Sign up with one of the following options'
                />
                <AuthTextInput
                    label='First Name'
                    onChangeText={setFirstName}
                    value={firstName}
                    validationMsg='Invalid name'
                    validationTest={validateUsername}
                />
                <AuthTextInput
                    label='Last Name'
                    onChangeText={setLastName}
                    value={lastName}
                    validationMsg='Invalid name'
                    validationTest={validateUsername}
                />
                <AuthTextInput
                    label='Email'
                    onChangeText={setEmail}
                    value={email}
                    validationMsg='Invalid Email'
                    validationTest={validateEmail}
                />
                <AuthTextInput
                    secure
                    label='Password'
                    onChangeText={setPassword}
                    value={password}
                    validationMsg='Password must be at least 5 characters including capital letters and numbers'
                    validationTest={validatePassword}
                />
                <AppButton
                    title='Create Account'
                    titleSize={16}
                    onPress={() => trySignUp()}
                />
                <TextButton c title='Already have an account? Login'
                            onPress={() => navigation.navigate('LoginScreen')}/>
                {Platform.OS === 'ios' ? <KeyboardSpacer/> : <KeyboardAvoidingView/>}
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