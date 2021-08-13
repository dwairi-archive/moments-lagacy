import {LOAD_TOKENS, LOGIN_FAILED, LOGIN_USER} from "../ACTIONS";

const initialState = {
    email: '',
    accessToken: null,
    refreshToken: null,
    expiresAt: null,
    isLoggedIn: false,
    isLoading: true
};

const AuthReducer = (state = initialState, action) => {
    switch (action.type) {
        case LOGIN_USER:
            return {...action.payload};
        case LOGIN_FAILED:
            return {
                accessToken: null,
                refreshToken: null,
                isLoggedIn: false,
                isLoading: false
            };
        default:
            return state;
    }
};

export default AuthReducer;