export const validatePassword = (password) => /^(?=.*[0-9])(?=.*[A-Z])(?=.{5,})/.test(password);
