import {APPLICATION_JSON, BEARER, HOST_IP} from "../../../constants/constants";
import {loadUserInfo} from "./loadUserInfo";


export const editWork = (prevWork, newWork) => {
    return async (dispatch, getState) => {

        const response = await fetch(`${HOST_IP}/details/work`, {
            method: 'PUT',
            headers: {
                'Content-Type': APPLICATION_JSON,
                'Authorization': BEARER + getState().auth.accessToken
            },
            body: JSON.stringify({old: prevWork, new: newWork})
        });

        if (!response.ok) {
            const err = await response.text();
            console.log(err);
            return;
        }
        dispatch(loadUserInfo(getState().auth.email));
    };
};
