function onlyCharacter(str) {
    // check if input is not string
    if (typeof str !== "string") {
        return "Invalid";
    }

    // remove all spaces
    let noSpace = str.replace(/\s+/g, "");

    // convert to uppercase
    let result = noSpace.toUpperCase();

    return result;
}
