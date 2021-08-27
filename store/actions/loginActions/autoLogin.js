import {LOGIN_FAILED} from "../../ACTIONS";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {AUTH_DATA, BEARER, ERR_MSG, HOST_IP} from "../../../constants/constants";
import {getLoginAction, saveAuthDataToLocalStorage} from "./common";
import {loadUserInfo} from "../userActions/loadUserInfo";

export const autoLogin = () => {
    return async dispatch => {
        const authData = JSON.parse(await AsyncStorage.getItem(AUTH_DATA));
        if (validateAuthData(authData)) {
            const {accessToken, refreshToken, accessTokenExpiresAt, email} = authData;
            await checkUser(email);
            if (isTokenExpired(accessTokenExpiresAt)) {
                console.log("ACCESS TOKEN EXPIRED");
                const refreshedAuthData = await refreshExpiredToken(refreshToken);
                await saveAuthDataToLocalStorage(email, accessToken, refreshToken, accessTokenExpiresAt);
                const loginAction = getLoginAction(email, refreshedAuthData.accessToken, refreshToken, refreshedAuthData.accessTokenExpiresAt);
                dispatch(loadUserInfo(email));
                dispatch(loginAction);
            } else {
                const loginAction = getLoginAction(email, accessToken, refreshToken, accessTokenExpiresAt);
                await dispatch(loadUserInfo(email));
                dispatch(loginAction);
            }
        } else {
            await AsyncStorage.removeItem(AUTH_DATA);
            dispatch({type: LOGIN_FAILED});
        }
    }
};

const validateAuthData = authData => {
    // returns false if the tokens are not valid.
    if (!authData) {
        return false;
    }
    const {accessToken, refreshToken, accessTokenExpiresAt, email} = authData;
    return !!(accessToken && refreshToken && accessTokenExpiresAt && email);
};

const isTokenExpired = expiresAt => {
    // returns true if the token is expired
    return expiresAt <= +new Date();
};

const refreshExpiredToken = async (refreshToken) => {
    const response = await fetch(`${HOST_IP}/token/refresh`, {
        method: 'POST',
        headers: {
            'Authorization': BEARER + refreshToken
        }
    });

    if (!response.ok) {
        throw new Error("Something went wrong while trying to refresh...");
    }

    return await response.json();
};

const checkUser = async (email) => {
    //check user state ..
    const response = await fetch(`${HOST_IP}/users/${email}`);

    if (!response.ok) {
        const err = await response.json();
        await AsyncStorage.removeItem(AUTH_DATA);
        throw new Error(err[ERR_MSG]);
    }
};

