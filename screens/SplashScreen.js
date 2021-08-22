import React, {useEffect} from "react";
import {ActivityIndicator, Alert, View} from 'react-native';
import {useTheme} from "@react-navigation/native";
import {useDispatch} from "react-redux";
import {autoLogin} from "../store/actions/loginActions/autoLogin";
import {LOGIN_FAILED} from "../store/ACTIONS";

const SplashScreen = () => {

    const {colors} = useTheme();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(autoLogin()).catch(e => {
            Alert.alert(e.message);
            dispatch({type: LOGIN_FAILED})
        });
    }, [dispatch]);

    return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size='large' color={colors.primary}/>
        </View>
    );
};

export default SplashScreen;