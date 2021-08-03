import React, {useEffect} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import AppText from "../components/shared/AppText";
import {MaterialCommunityIcons} from "@expo/vector-icons";
import AppButton from "../components/shared/AppButton";
import {useTheme} from '@react-navigation/native';
import {useSelector} from "react-redux";

const ConfirmEmailScreen = ({navigation, route}) => {

    const {colors} = useTheme();
    const styles = getStyles(colors);

    const {email} = route.params;

    console.log(route);
    // useEffect(() => {
    //     navigation.addListener('beforeRemove', e => {
    //        // e.preventDefault();
    //     })
    // }, [navigation]);

    return (
        <View style={styles.container}>
            <MaterialCommunityIcons name="email-check-outline" size={120} color={colors.primary}
                                    style={{position: 'absolute', top: 50}}/>
            <View style={styles.card}>
                <AppText b c outerViewStyle={styles.text} style={styles.header}>Confirm Your Email</AppText>
                <AppText c outerViewStyle={styles.text}>We have sent a confirmation email to:</AppText>
                <AppText b c outerViewStyle={styles.text} style={styles.email}>{email}</AppText>
                <AppText c outerViewStyle={styles.text}>
                    Check your email and click on the confirmation link to continue.{'\n\n'}
                    Confirmation email expires in 15 minutes.
                </AppText>
                <AppButton
                    onPress={() => navigation.navigate('LoginScreen')}
                    title='Continue to Login'
                    style={styles.btn}/>
            </View>
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        marginVertical: 10
    },
    header: {
        fontSize: 25
    },
    email: {
        fontSize: 20,
        color: colors.primary
    },
    btn: {
        marginTop: 30,
        width: '100%'
    },
    card: {
        width: '100%',
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 10,
        shadowOpacity: 0.2,
        shadowOffset: {width: 0, height: 1},
        elevation: 3
    }
});

export default ConfirmEmailScreen;