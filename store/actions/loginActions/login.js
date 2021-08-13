import {LOAD_TOKENS, LOGIN_USER} from "../../ACTIONS";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const login = (email, password) => {
    return async dispatch => {
        const response = await fetch(`http://172.32.181.105:8080/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
            },
            body: 'username=' + email + '&' + 'password=' + password
        });

        const responseData = await response.json();

        if (!response.ok) {
            let error = new Error(responseData['error_message']);
            error.status = response.status;
            console.log(response.status);
            throw error;
        }

        await saveTokensToLocalStorage({
            accessToken: responseData['accessToken'],
            refreshToken: responseData['refreshToken'],
            expiresAt: responseData['expiresAt'],
            email: responseData['email']
        });

        dispatch({
            type: LOGIN_USER,
            payload: {
                email: responseData['email'],
                accessToken: responseData['accessToken'],
                refreshToken: responseData['refreshToken'],
                expiresAt: responseData['expiresAt'],
                isLoggedIn: true,
                isLoading: false
            }
        });
    };
};

const saveTokensToLocalStorage = async (tokens) => {
    try {
        const tokensJSON = JSON.stringify(tokens);
        await AsyncStorage.setItem('tokens', tokensJSON);
    } catch (e) {
        console.log(e);
    }
};