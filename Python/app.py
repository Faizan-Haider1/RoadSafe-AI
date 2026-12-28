
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
import os

app = Flask(__name__)
CORS(app)

# Load trained ML model
model_path = os.path.join(
    os.path.dirname(__file__),
    "..",
    "model",
    "roadsafe_severity_model_compressed.joblib"
)

model = joblib.load(model_path)

# Model input features
features = [
    "Weather_Condition",
    "Temperature(F)",
    "Visibility(mi)",
    "Humidity(%)",
    "Wind_Speed(mph)",
    "Amenity",
    "Crossing",
    "Junction",
    "Traffic_Signal",
    "Sunrise_Sunset"
]


@app.route("/")
def home():
    return "RoadSafe AI Model API is running!"


@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        # Check input fields
        if not data:
            return jsonify({"error": "No input data provided"}), 400

        for feature in features:
            if feature not in data:
                return jsonify({
                    "error": feature + " is missing"
                }), 400

        # Prepare input data
        input_data = pd.DataFrame(
            [[data[feature] for feature in features]],
            columns=features
        )

        # Make prediction
        prediction = model.predict(input_data)

        result = int(prediction[0])

        return jsonify({
            "success": True,
            "predicted_severity": result,
            "message": "Prediction completed successfully"
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
