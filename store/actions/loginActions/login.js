import {LOGIN_USER} from "../../ACTIONS";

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
            throw new Error(responseData['error_message'])
        }

        dispatch({
            type: LOGIN_USER,
            payload: {accessToken: responseData['access_token'], refreshToken: responseData['refresh_token']}
        });
    };
};