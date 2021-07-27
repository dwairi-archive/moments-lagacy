import {LOGIN_USER} from "../ACTIONS";

const initialState = {
    accessToken: null,
    refreshToken: null
};

const TokensReducer = (state = initialState, action) => {
        switch (action.type) {
            case LOGIN_USER:
                console.log('FROM REDUCER', action)
                return {...action.payload};
            default:
                return state;
        }
};

export default TokensReducer;