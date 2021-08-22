import AsyncStorage from "@react-native-async-storage/async-storage";
import {AUTH_DATA} from "../../../constants/constants";
import {LOGIN_USER} from "../../ACTIONS";

export const saveAuthDataToLocalStorage = async (email, accessToken, refreshToken, accessTokenExpiresAt) => {
    try {
        const authDataString = JSON.stringify({
            email: email,
            accessToken: accessToken,
            refreshToken: refreshToken,
            accessTokenExpiresAt: accessTokenExpiresAt,
        });
        await AsyncStorage.setItem(AUTH_DATA, authDataString);
    } catch (e) {
        console.log(e);
    }
};

export const getLoginAction = (email, accessToken, refreshToken, accessTokenExpiresAt) => {
    return {
        type: LOGIN_USER,
        payload: {
            email: email,
            accessToken: accessToken,
            refreshToken: refreshToken,
            accessTokenExpiresAt: accessTokenExpiresAt,
            isLoggedIn: true,
            isLoading: false
        }
    };
};