function calculateBMI() {
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);

    // Validate input
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        document.getElementById("result").innerHTML =
            "Please enter valid weight and height.";
        return;
    }

    // Convert height from centimeters to meters
    let heightInMeters = height / 100;

    // Calculate BMI
    let bmi = weight / (heightInMeters * heightInMeters);

    // Determine BMI category
    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "Normal Weight";
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    // Display result
    document.getElementById("result").innerHTML =
        "Your BMI is: " + bmi.toFixed(2) +
        "<br>Category: " + category;
}