export const validateUsername = (userName) => {
    userName = userName.trim();

    if (userName.length < 2 || userName.length > 25) {
        return false;
    }
    else if (userName === '') {
        return false;
    }
    else if (/^\d+$/.test(userName)) {
        return false;
    }
    else if (userName.match(/^\d/)) {
        return false;
    }
    else if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(userName)) {
        return false;
    }
    return true;
};