function totalFine(fare) {
    // check input validation
    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";
    }

    // fine calculation
    let fine = fare + (fare * 0.20) + 30;

    return fine;
}
console.log(totalFine(200));   