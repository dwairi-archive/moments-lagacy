import {REGISTER_USER} from "../../ACTIONS";

export const registerUser = user => {
    return async dispatch => {
        const response = await fetch(`http://172.32.181.105:8080/registration`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw new Error(responseData['error_message'])
        }

        dispatch({type: REGISTER_USER, user: responseData});
    };
};