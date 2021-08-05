import React, {useEffect} from "react";
import {ActivityIndicator, View} from 'react-native';
import {useTheme} from "@react-navigation/native";
import {useDispatch} from "react-redux";
import {autoLogin} from "../store/actions/loginActions/autoLogin";

const SplashScreen = () => {

    const {colors} = useTheme();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(autoLogin());
    }, [dispatch]);

    return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size='large' color={colors.primary}/>
        </View>
    );
};

export default SplashScreen;