import {LOGIN_FAILED, LOGIN_USER} from "../../ACTIONS";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const autoLogin = () => {
    return async dispatch => {
        try {
            const tokens = JSON.parse(await AsyncStorage.getItem('tokens'));
            if (validateTokens(tokens)) {
                const {accessToken, refreshToken, expiresAt, email} = tokens;
                if (isTokenExpired(expiresAt)) {
                    console.log("ACCESS TOKEN EXPIRED");
                    const refreshedTokens = await refreshExpiredToken(refreshToken);
                    await saveItemToLocalStorage(refreshedTokens);
                    const loginAction = getLoginAction(email, refreshedTokens.accessToken, refreshToken, refreshedTokens.expiresAt);
                    dispatch(loginAction);
                } else {
                    const loginAction = getLoginAction(email, accessToken, refreshToken, expiresAt);
                    dispatch(loginAction);
                }
            }
            else {
                dispatch({type: LOGIN_FAILED});
            }
        } catch (e) {
            console.log(e);
            dispatch({type: LOGIN_FAILED});
        }
    }
};

const validateTokens = tokens => {
    // return false if the tokens are not valid.
    if (!tokens) {
        return false;
    }
    const {accessToken, refreshToken, expiresAt} = tokens;
    return !!(accessToken && refreshToken && expiresAt);
};

const isTokenExpired = expiresAt => {
    // returns true if the token is expired
    return expiresAt <= +new Date();
};

const refreshExpiredToken = async (refreshToken) => {
    const response = await fetch(`http://172.32.181.105:8080/token/refresh`, {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer ' + refreshToken
        }
    });

    if (!response.ok) {
        const error = await response.json();
        console.log(error);
        throw new Error("Something went wrong while trying to refresh...");
    }

    return await response.json();
};

const saveItemToLocalStorage = async item => {
    try {
        const itemJSON = JSON.stringify(item);
        await AsyncStorage.setItem('tokens', itemJSON);
    } catch (e) {
        console.log(e);
        throw new Error("Async Storage Error!");
    }
};

const getLoginAction = (email, accessToken, refreshToken, expiresAt) => {
    return {
        type: LOGIN_USER,
        payload: {
            email: email,
            accessToken: accessToken,
            refreshToken: refreshToken,
            expiresAt: expiresAt,
            isLoggedIn: true,
            isLoading: false
        }
    };
};










