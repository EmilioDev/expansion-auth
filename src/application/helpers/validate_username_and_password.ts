export function ValidateUsernameAndPassword(username: string, password: string): boolean {
    // usernames must start with a letter, have only letters and digits, 
    // and must be between 5 and 25 characters
    if(!/^[A-Za-z][A-Za-z0-9]{4,24}$/.test(username)) {
        return false;
    }

    // password must have lowercases, uppercases, digits, special characters, 
    // and must have 10 or more characters
    if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{10,}$/.test(password)) {
        return false;
    }

    return true;
}