# RoadSafe AI --- Accident Severity Predictor

RoadSafe AI is a student web project that uses road and weather details
to predict an accident severity class (1--4). It also saves the entered
conditions and prediction in PostgreSQL.

> **Important:** The dataset contains accidents that already happened.
> The model predicts severity patterns in historical accident records.
> It does not predict the chance of an accident happening or guarantee
> road safety.

## 1. Project Flow

``` text
Kaggle US Accidents Dataset
        ↓
Data cleaning and feature selection
        ↓
Train and test Random Forest model
(with class-balancing preparation)
        ↓
Evaluate model performance
        ↓
Save trained model (.joblib)
        ↓
Load model in Python Flask API
        ↓
User enters road/weather details on website
        ↓
JavaScript sends data to Flask
        ↓
Model predicts severity (1–4)
        ↓
Website displays result
        ↓
JavaScript sends conditions and result to Express
        ↓
Express saves records in PostgreSQL
```

## 2. Website Pages

-   `index.html` --- Home page
-   `predict.html` --- Prediction form
-   `about.html` --- Project information
-   `contact.html` --- Contact form
-   `safety.html` --- Road safety tips and images

## 3. Technologies

-   HTML, CSS, JavaScript --- Frontend
-   Python, Flask, pandas, joblib --- ML prediction API
-   Random Forest --- Severity prediction model
-   Node.js, Express --- REST backend
-   PostgreSQL, pgAdmin --- Database
-   Kaggle Notebook --- Dataset preparation and model training
-   VS Code --- Project development

## 4. Dataset and Model

**Dataset:** US Accidents from Kaggle\
Link: https://www.kaggle.com/datasets/sobhanmoosavi/us-accidents

**Target:** `Severity` (1, 2, 3, 4)

**Input features:** `Weather_Condition`, `Temperature(F)`,
`Visibility(mi)`, `Humidity(%)`, `Wind_Speed(mph)`, `Amenity`,
`Crossing`, `Junction`, `Traffic_Signal`, `Sunrise_Sunset`

Training steps: 1. Load and clean the dataset. 2. Select the 10 input
features and Severity target. 3. Split data into training and testing
sets. 4. Apply the class-balancing method used in the final notebook. 5.
Train Random Forest and evaluate it using accuracy, macro F1, balanced
accuracy, and a classification report. 6. Save the trained model as
`roadsafe_severity_model.joblib` and place it in the `model/` folder.

Use the final Kaggle notebook for exact training code and reported
scores.

## 5. Database

**Database name:** `RoadSafeAI`

  Table               Stores
  ------------------- ---------------------------------------------------------
  `users`             User name, email, password hash field, and created date
  `road_conditions`   Weather and road values entered for prediction
  `predictions`       Predicted severity, condition ID, and date
  `safety_reports`    Report message linked to user/prediction

Primary keys identify each record. Foreign keys connect related records.
A prediction is linked to the road condition used for it. In the current
prediction flow, `user_id` may be `NULL` because a full login system is
not implemented.

## 6. How to Run

### Start Flask ML API

From the main project folder, activate the Python environment:

``` powershell
.\venv\Scripts\Activate.ps1
python python/app.py
```

Flask runs at `http://127.0.0.1:5000`. Keep this terminal open.

### Start Express Backend

Open a second terminal:

``` powershell
cd backend
npm install
npm start
```

Express runs at `http://localhost:3000`. Keep this terminal open.

### Open the website

Open `index.html` in a browser or use VS Code Live Server. Go to
Prediction, enter values, and submit the form. The model result should
appear, and the conditions and prediction should be saved in PostgreSQL.

## 7. API Endpoints

### Flask --- `http://127.0.0.1:5000`

  Method   Endpoint     Purpose
  -------- ------------ ---------------------------
  GET      `/`          Check ML API status
  POST     `/predict`   Predict accident severity

Example request for `/predict`:

``` json
{
  "Weather_Condition": "Clear",
  "Temperature(F)": 75,
  "Visibility(mi)": 10,
  "Humidity(%)": 45,
  "Wind_Speed(mph)": 5,
  "Amenity": false,
  "Crossing": false,
  "Junction": false,
  "Traffic_Signal": true,
  "Sunrise_Sunset": "Day"
}
```

Example response:

``` json
{
  "success": true,
  "predicted_severity": 2,
  "message": "Prediction completed successfully"
}
```

### Express --- `http://localhost:3000`

  ------------------------------------------------------------------------
  Method                  Endpoint                 Purpose
  ----------------------- ------------------------ -----------------------
  GET                     `/welcome`               Check backend

  GET                     `/test-db`               Check database
                                                   connection

  GET / POST / PUT /      `/users` and             Users CRUD
  DELETE                  `/users/:id`             

  GET / POST / PUT /      `/road_conditions` and   Road conditions CRUD
  DELETE                  `/road_conditions/:id`   

  GET / POST / PUT /      `/predictions` and       Predictions CRUD
  DELETE                  `/predictions/:id`       
  ------------------------------------------------------------------------

For POST and PUT requests, send JSON with the
`Content-Type: application/json` header. Use Postman to test these
routes.

## 8. Gemini Prompts for Safety Images

Save generated images in the `Images/` folder using these names.

-   **helmet.jpg:** Realistic motorcycle rider wearing a properly
    fastened helmet, safe riding, daylight, landscape 4:3, no text or
    watermark.
-   **seatbelt.jpg:** Realistic car driver wearing a seat belt across
    the chest inside a modern vehicle, landscape 4:3, no text or
    watermark.
-   **weather.jpg:** Car driving carefully on a wet road during light
    rain, cloudy weather, landscape 4:3, no text or watermark.
-   **speed-limit.jpg:** Car travelling safely on a highway with a
    visible speed limit sign, daylight, landscape 4:3, no text or
    watermark.
-   **phone-safety.jpg:** View inside a car showing driver focused on
    road, both hands on steering wheel, phone placed away, landscape
    4:3, no text or watermark.

## 9. Teacher Requirements Checklist

  -----------------------------------------------------------------------
  Requirement                         Status
  ----------------------------------- -----------------------------------
  HTML, CSS, JavaScript frontend      Completed

  5 frontend pages                    Completed

  Node.js and Express REST backend    Completed

  PostgreSQL with 4 related tables    Completed
  and PKs                             

  CRUD for at least 3 tables          Completed

  SRS (about 3--4 pages)              Created

  ERD                                 Created

  Dataset link                        Included

  Kaggle model training               Completed; keep final notebook

  Separate ML integration file        `python/app.py`

  Model integrated in VS Code         Completed locally

  Bootstrap                           Check/add if strictly required;
                                      current pages may use plain
                                      HTML/CSS

  GitHub upload                       To do / verify

  Vercel deployment                   To do / verify
  -----------------------------------------------------------------------

**Deployment note:** Vercel can host the frontend, but Flask, Express,
and PostgreSQL also need hosting for online predictions and database
saving. Do not upload passwords or private credentials to GitHub.
Exclude `venv/` and `node_modules/`.

## 10. Project Details

-   **Project:** RoadSafe AI --- Accident Severity Predictor
-   **Student:** Syed Faizan Haider Abdi
-   **Program:** BS Software Engineering
-   **Institute:** Kohat University of Science & Technology (KUST)
