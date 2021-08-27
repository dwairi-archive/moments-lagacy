import {APPLICATION_JSON, BEARER, HOST_IP} from "../../../constants/constants";
import {loadUserInfo} from "./loadUserInfo";


export const addLivingPlace = livingPlace => {
    return async (dispatch, getState) => {

        const response = await fetch(`${HOST_IP}/details/living_place`, {
            method: 'POST',
            headers: {
                'Content-Type': APPLICATION_JSON,
                'Authorization': BEARER + getState().auth.accessToken
            },
            body: JSON.stringify({livesIn: livingPlace})
        });

        if (!response.ok) {
            const err = await response.text();
            console.log(err);
            return;
        }
        dispatch(loadUserInfo(getState().auth.email));
    };
};
