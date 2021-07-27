import { PUBLISH_POST } from "../../ACTIONS";

export const publishPost = postBody => {
    return async dispatch => {
        const response = await fetch(`http://172.32.181.105:8080/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id: null, body: postBody, createdAt: new Date() })
        });

        const responseData = await response.json();
        dispatch({ type: PUBLISH_POST, payload: responseData });
    };
};