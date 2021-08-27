import {APPLICATION_JSON, BEARER, HOST_IP} from "../../../constants/constants";
import {loadUserInfo} from "./loadUserInfo";


export const addWork = work => {
    return async (dispatch, getState) => {

        work = work.trim();

        if (!work || work.length === 0) {
            return;
        }


        const response = await fetch(`${HOST_IP}/details/work`, {
            method: 'POST',
            headers: {
                'Content-Type': APPLICATION_JSON,
                'Authorization': BEARER + getState().auth.accessToken
            },
            body: JSON.stringify({work: work})
        });

        if (!response.ok) {
            const err = await response.text();
            console.log(err);
            return;
        }
        dispatch(loadUserInfo(getState().auth.email));
    };
};
