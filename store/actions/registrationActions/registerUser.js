export const registerUser = user => {
    return async () => {
        const response = await fetch(`http://172.32.181.105:8080/registration`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            const errorResponse = await response.json();
            console.log(errorResponse);
            throw new Error(errorResponse['message']);
        }
    };
};