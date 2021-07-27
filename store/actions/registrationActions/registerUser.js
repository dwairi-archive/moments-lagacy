import {REGISTER_USER} from "../../ACTIONS";

export const registerUser = user => {
    return async dispatch => {
        const response = await fetch(`http://172.20.10.15:8080/registration`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });

        const userData = await response.json();
        dispatch({type: REGISTER_USER, user: userData});
    };
};