import { FETCH_POSTS } from "../../ACTIONS";

export const fetchPosts = () => {
    return async dispatch => {
        const response = await fetch(`http://172.32.181.105:8080/posts`);
        const responseResult = await response.json();
        dispatch({ type: FETCH_POSTS, payload: responseResult });
    };
};