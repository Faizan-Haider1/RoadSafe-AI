
let form = document.getElementById("predictionForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    let result = document.getElementById("result");

    result.innerText = "Please wait... Making prediction.";

    // Collect form data
    let data = {
        Weather_Condition: document.getElementById("weather").value,
        "Temperature(F)": Number(document.getElementById("temperature").value),
        "Visibility(mi)": Number(document.getElementById("visibility").value),
        "Humidity(%)": Number(document.getElementById("humidity").value),
        "Wind_Speed(mph)": Number(document.getElementById("windSpeed").value),
        Amenity: document.getElementById("amenity").value === "true",
        Crossing: document.getElementById("crossing").value === "true",
        Junction: document.getElementById("junction").value === "true",
        Traffic_Signal: document.getElementById("trafficSignal").value === "true",
        Sunrise_Sunset: document.getElementById("sunriseSunset").value
    };

    try {

        let response = await fetch("https://roadsafe-ai-ml-api.vercel.app/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        let output = await response.json();

        if (!response.ok) {
            throw new Error(output.error || "Prediction failed");
        }

// Save Road Conditions in PostgreSQL
let conditionData = {
    user_id: null,
    weather_condition: data.Weather_Condition,
    temperature: data["Temperature(F)"],
    visibility: data["Visibility(mi)"],
    humidity: data["Humidity(%)"],
    wind_speed: data["Wind_Speed(mph)"],
    amenity: data.Amenity,
    crossing: data.Crossing,
    junction: data.Junction,
    traffic_signal: data.Traffic_Signal,
    sunrise_sunset: data.Sunrise_Sunset
};

let conditionResponse = await fetch(
    "https://roadsafe-ai-backend.vercel.app/road_conditions",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(conditionData)
    }
);

let conditionResult = await conditionResponse.json();

if (!conditionResponse.ok) {
    throw new Error("Could not save road conditions");
}

// Save Prediction in PostgreSQL
let predictionResponse = await fetch(
    "https://roadsafe-ai-backend.vercel.app/predictions",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            condition_id: conditionResult.condition_id,
            predicted_severity: output.predicted_severity
        })
    }
);

if (!predictionResponse.ok) {
    throw new Error("Could not save prediction");
}


        result.innerText =
            "Predicted Accident Severity: " + output.predicted_severity;

    } catch (error) {

        result.innerText = "Error: " + error.message;

    }

});
