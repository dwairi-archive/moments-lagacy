import {LOGIN_USER} from "../ACTIONS";

const initialState = {
    accessToken: null,
    refreshToken: null,
    isLoggedIn: false,
    isLoading: false
};

const AuthReducer = (state = initialState, action) => {
        switch (action.type) {
            case LOGIN_USER:
                console.log('FROM REDUCER', action)
                return {...action.payload};
            default:
                return state;
        }
};

export default AuthReducer;