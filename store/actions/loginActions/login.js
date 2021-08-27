import {ERR_MSG, HOST_IP, URL_ENCODED} from "../../../constants/constants";
import {getLoginAction, saveAuthDataToLocalStorage} from "./common";
import {loadUserInfo} from "../userActions/loadUserInfo";

export const login = (email, password) => {
    return async dispatch => {
        const response = await fetch(`${HOST_IP}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': URL_ENCODED
            },
            body: `username=${email}&password=${password}`
        });

        const responseData = await response.json();

        if (!response.ok) {
            const errMsg = responseData[ERR_MSG];
            throw new Error(errMsg);
        }

        const {email: responseEmail, accessToken, refreshToken, accessTokenExpiresAt} = responseData;

        await saveAuthDataToLocalStorage(responseEmail, accessToken, refreshToken, accessTokenExpiresAt);

        const loginAction = getLoginAction(responseEmail, accessToken, refreshToken, accessTokenExpiresAt);
        await dispatch(loadUserInfo(email));
        dispatch(loginAction);

    };
};