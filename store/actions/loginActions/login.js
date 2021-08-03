import {LOGIN_USER} from "../../ACTIONS";

export const login = (email, password) => {
    return async dispatch => {
        const response = await fetch(`http://172.17.0.1:8080/login`, {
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

        dispatch({
            type: LOGIN_USER,
            payload: {
                accessToken: responseData['accessToken'],
                refreshToken: responseData['refreshToken'],
                isLoggedIn: true,
                isLoading: false
            }
        });
    };
};