import {HOST_IP} from "../../../constants/constants";

export const registerUser = user => {
    return async () => {
        const response = await fetch(`${HOST_IP}/registration`, {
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