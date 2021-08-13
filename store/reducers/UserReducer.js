import {LOAD_USER, LOGIN_USER, UPDATE_USER_DETAILS} from "../ACTIONS";

const initialState = {
    user: null
}

const UserReducer = (state = initialState, action) => {
    switch (action.type) {
        case LOAD_USER:
            console.log("USER: ", action.payload)
            return {
                user: action.payload
            };
        case UPDATE_USER_DETAILS:
            return {
                ...state.user,
            };
        default:
            return state;
    }
}

export default UserReducer;