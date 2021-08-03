import {useTheme} from '@react-navigation/native';
import React, {useState} from 'react';
import {Alert, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import AppButton from '../components/shared/AppButton';
import AppText from '../components/shared/AppText';
import AuthTextInput from '../components/shared/AuthTextInput';
import OAuthOptions from '../components/SignUpScreen/OAuthOptions';
import {validateEmail} from '../validation/EmailValidation';
import {useDispatch} from "react-redux";
import {login} from "../store/actions/loginActions/login";


const LoginScreen = ({navigation, route}) => {

    const {colors} = useTheme();
    const styles = getStyles(colors);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const dispatch = useDispatch();

    const tryLogin = () => {
        dispatch(login(email, password))
            .catch((e) => {
                if (e.status === 'Your email has not been authenticated') {
                    Alert.alert(e.message, null, [
                        {
                            text: 'Resend Confirmation Email'
                        },
                        {text: 'Cancel'}
                    ]);
                } else {
                    Alert.alert(e.message);
                }
            });
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollView} keyboardShouldPersistTaps='handled'>
                <AppText b style={styles.header}>Login</AppText>
                <OAuthOptions
                    icon1='facebook'
                    icon2='google'
                    title='Login with one of the following options'
                />
                <AuthTextInput
                    label='Email'
                    keyboardType='email-address'
                    onChangeText={setEmail}
                    value={email}
                    validationMsg='Please Enter a valid email address'
                    validationTest={validateEmail}
                />
                <AuthTextInput
                    secure
                    label='Password'
                    onChangeText={setPassword}
                    value={password}
                />
                <AppButton
                    onPress={tryLogin}
                    disabled={!validateEmail(email) || password.length === 0}
                    title='Login'
                    style={{marginVertical: 20}}
                />
                <TouchableOpacity style={{marginTop: 30}} onPress={() => navigation.navigate('SignUpScreen')}>
                    <AppText c>Don't have an account?
                        <Text style={{fontWeight: 'bold', color: colors.primary}}> Sign up</Text>
                    </AppText>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        padding: 20,
        flexGrow: 1,
    },
    header: {
        fontSize: 28
    }
});

export default LoginScreen;