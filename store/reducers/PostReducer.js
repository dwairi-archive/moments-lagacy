import { FETCH_POSTS, PUBLISH_POST } from "../ACTIONS";

const initialState = {
    posts: []
};

const PostReducer = (state = initialState, action) => {
    switch (action.type) {
        case PUBLISH_POST:
            return {
                ...state,
                posts: state.posts.concat(action.payload)
            };
        case FETCH_POSTS:
            return {
                ...state,
                posts: action.payload
            };
        default:
            return state;
    }
};

export default PostReducer;