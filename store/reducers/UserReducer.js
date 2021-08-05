import {LOGIN_USER} from "../ACTIONS";

const initialState = {
    user: null
}

const UserReducer = (state = initialState, action) => {
    switch (action.type) {
        // case LOGIN_USER:
        //     console.log(action.user);
        //     return {user: action.user};
        default:
            return state;
    }
}

export default UserReducer;