import {LOAD_USER} from "../ACTIONS";

const initialState = {
    user: null
}

const UserReducer = (state = initialState, action) => {
    switch (action.type) {
        case LOAD_USER:
            return {
                user: action.payload
            };
        default:
            return state;
    }
}

export default UserReducer;