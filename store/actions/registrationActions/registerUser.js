export const registerUser = user => {
    return async dispatch => {
        await fetch(`http://172.17.0.1:8080/registration`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });
    };
};