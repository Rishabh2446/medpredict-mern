function calculateRisk(data) {

    let score = 0;

    if (data.age > 45) score += 2;

    if (data.glucose > 140) score += 3;

    if (data.bmi > 30) score += 2;

    if (data.systolicBP > 140) score += 2;

    if (data.smoking) score++;

    if (data.familyHistory) score++;

    if (score <= 3)
        return "Low";

    if (score <= 6)
        return "Medium";

    return "High";

}
export default calculateRisk;