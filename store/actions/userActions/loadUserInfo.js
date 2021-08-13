import AsyncStorage from "@react-native-async-storage/async-storage";
import {LOAD_USER} from "../../ACTIONS";

export const loadUserInfo = (email) => {
    return async (dispatch, getState) => {
        const accessToken = getState().auth.accessToken;
        console.log(email);
        const response = await fetch(`http://172.32.181.105:8080/users?email=${email}`, {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer ' + accessToken
            }
        });

        if (!response.ok) {
            console.log("ERROR: ", response.status);
            return;
        }

        const responseData = await response.json();
        console.log(responseData);
        dispatch({type: LOAD_USER, payload: responseData});
    };
};