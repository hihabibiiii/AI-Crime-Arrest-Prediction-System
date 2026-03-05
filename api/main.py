from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd

app = FastAPI(title="Chicago Crime Prediction API")

# CORS (for React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load ML model
model = joblib.load("../models/chicago_crime_model.pkl")
features = joblib.load("../models/model_features.pkl")


@app.get("/")
def home():
    return {"message": "Chicago Crime Arrest Prediction API running"}


@app.post("/predict")
def predict(data: dict):

    try:
        df = pd.DataFrame([data])

        # Ensure correct feature order
        df = df[features]

        prediction = model.predict(df)[0]
        probability = model.predict_proba(df)[0][1]

        return {
            "prediction": int(prediction),
            "arrest_probability": float(probability)
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/top-hotspots")
def get_hotspots():

    hotspots = [
        {"lat": 41.88, "lon": -87.63, "risk": 0.82},
        {"lat": 41.90, "lon": -87.65, "risk": 0.74},
        {"lat": 41.86, "lon": -87.62, "risk": 0.91}
    ]

    return {"hotspots": hotspots}