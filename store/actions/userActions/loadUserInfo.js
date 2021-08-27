import {LOAD_USER} from "../../ACTIONS";
import {BEARER, ERR_MSG, HOST_IP} from "../../../constants/constants";

export const loadUserInfo = (email) => {
    return async (dispatch, getState) => {
        const accessToken = getState().auth.accessToken;
        const response = await fetch(`${HOST_IP}/users/${email}`, {
            method: 'GET',
            headers: {
                // 'Authorization': BEARER + accessToken
            }
        });

        if (!response.ok) {
            console.log("ERROR WHILE LOADING USER INFO!");
            const err = await response.json();
            throw new Error(err[ERR_MSG]);
        }

        const userInfo = await response.json();
        console.log("LOADED USER INFO: ", userInfo);

        dispatch({type: LOAD_USER, payload: userInfo});
    };
};