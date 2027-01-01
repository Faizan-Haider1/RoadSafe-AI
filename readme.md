# RoadSafe AI: Accident Severity Predictor

RoadSafe AI is a web application that predicts an accident severity class (1 to 4) from road and weather details, and saves the entered conditions and result in PostgreSQL.

> **Note:** The model learns severity patterns from accidents that already happened. It does not predict whether an accident will happen or guarantee road safety.

## Live Links

- Website: https://road-safe-ai-beta.vercel.app/index.html
- Express API: https://roadsafe-ai-backend.vercel.app/welcome
- Flask ML API: https://roadsafe-ai-ml-api.vercel.app/

## Pages

- `index.html`: Home
- `predict.html`: Prediction form
- `about.html`: Project information
- `contact.html`: Contact form
- `safety.html`: Road safety tips

## Technologies

- Frontend: HTML, CSS, JavaScript, Bootstrap
- Backend: Node.js, Express
- ML API: Python, Flask, scikit-learn, imbalanced-learn (Random Forest)
- Database: PostgreSQL (hosted on Supabase)
- Deployment: Vercel

## How It Works

1. The user fills in the form on `predict.html`.
2. The Flask API returns the predicted severity.
3. The Express API saves the road conditions and then the prediction.
4. The page shows the result.

Dataset: [US Accidents (Kaggle)](https://www.kaggle.com/datasets/sobhanmoosavi/us-accidents)

## Dataset and Model Training

**Target:** `Severity` (1, 2, 3, 4)

**Input features:** `Weather_Condition`, `Temperature(F)`, `Visibility(mi)`, `Humidity(%)`, `Wind_Speed(mph)`, `Amenity`, `Crossing`, `Junction`, `Traffic_Signal`, `Sunrise_Sunset`

1. Load and clean the dataset.
2. Select the 10 input features and the Severity target.
3. Split the data into training and testing sets.
4. Apply the class-balancing method (SMOTE) to handle unequal severity classes.
5. Train a Random Forest model and evaluate it using accuracy, macro F1, balanced accuracy and a classification report.
6. Save the trained model with joblib in the `model/` folder. The deployed API uses `roadsafe_severity_model_compressed.joblib`.

Exact training code and scores are in the final Kaggle notebook.

## Database

| Table | Columns | Related to |
|---|---|---|
| `users` | `user_id` (PK), `full_name`, `email`, `password_hash`, `created_at` | |
| `road_conditions` | `condition_id` (PK), `user_id` (FK), `weather_condition`, `temperature`, `visibility`, `humidity`, `wind_speed`, `amenity`, `crossing`, `junction`, `traffic_signal`, `sunrise_sunset` | `users` |
| `predictions` | `prediction_id` (PK), `condition_id` (FK), `predicted_severity`, `created_at` | `road_conditions` |
| `safety_reports` | `report_id` (PK), `user_id` (FK), `prediction_id` (FK), `message`, `created_at` | `users`, `predictions` |

`user_id` in `road_conditions` is empty for website predictions because there is no login system.

## Setup

Requirements: Git, Node.js, Python 3.12 and PostgreSQL.

### 1. Download the project

```bash
git clone https://github.com/Faizan-Haider1/RoadSafe-AI.git
cd RoadSafe-AI
```

### 2. Create the database

Create a PostgreSQL database with the four tables listed above.

### 3. Start the Express API

Create a file named `.env` inside the `Backend` folder:

```
DB_USER=your_user
DB_HOST=localhost
DB_NAME=your_database
DB_PASSWORD=your_password
DB_PORT=5432
```

Then run:

```bash
cd Backend
npm install
npm start
```

It runs at `http://localhost:3000`.

### 4. Start the Flask API

In a second terminal, from the main project folder:

```bash
pip install -r requirements.txt
python Python/app.py
```

It runs at `http://127.0.0.1:5000`.

### 5. Open the website

Open `index.html` in a browser. `predict.js` uses the deployed APIs. To use your local APIs, change its three addresses to the local ones above.

## API Endpoints

### Flask API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check that the API is running |
| POST | `/predict` | Predict accident severity |

Example request body for `/predict`:

```json
{
  "Weather_Condition": "Rain",
  "Temperature(F)": 60,
  "Visibility(mi)": 2,
  "Humidity(%)": 80,
  "Wind_Speed(mph)": 10,
  "Amenity": false,
  "Crossing": false,
  "Junction": true,
  "Traffic_Signal": false,
  "Sunrise_Sunset": "Night"
}
```

### Express API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/welcome` | Check the backend |
| GET | `/test-db` | Check the database connection |
| GET | `/users` | List users |
| POST | `/users` | Add a user |
| PUT | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |
| GET | `/road_conditions` | List road conditions |
| POST | `/road_conditions` | Add road conditions |
| PUT | `/road_conditions/:id` | Update road conditions |
| DELETE | `/road_conditions/:id` | Delete road conditions |
| GET | `/predictions` | List predictions |
| POST | `/predictions` | Add a prediction |
| PUT | `/predictions/:id` | Update a prediction |
| DELETE | `/predictions/:id` | Delete a prediction |

## Student

- **Name:** Syed Faizan Haider Abdi
- **Program:** BS Software Engineering
- **Institute:** Kohat University of Science & Technology (KUST)
