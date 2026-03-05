import streamlit as st
import pandas as pd
import joblib

# ==============================
# Crime Category Mappings
# ==============================

PRIMARY_TYPE = {
    "THEFT": 0,
    "BATTERY": 1,
    "CRIMINAL DAMAGE": 2,
    "NARCOTICS": 3,
    "ASSAULT": 4,
    "BURGLARY": 5
}

DESCRIPTION = {
    "OVER $500": 0,
    "SIMPLE": 1,
    "DOMESTIC BATTERY": 2,
    "POSSESSION": 3
}

LOCATION = {
    "STREET": 0,
    "RESIDENCE": 1,
    "APARTMENT": 2,
    "SIDEWALK": 3
}

DAY_MAP = {
    "Monday": 0,
    "Tuesday": 1,
    "Wednesday": 2,
    "Thursday": 3,
    "Friday": 4,
    "Saturday": 5,
    "Sunday": 6
}

# ==============================
# Load ML Model
# ==============================

model = joblib.load("../models/chicago_crime_model.pkl")
features = joblib.load("../models/model_features.pkl")

# ==============================
# Streamlit UI
# ==============================

st.set_page_config(page_title="AI Crime Predictor", layout="wide")

st.title("🚓 AI Crime Arrest Predictor")
st.write("Predict probability of arrest based on crime details")

st.divider()

# ==============================
# Input Form
# ==============================

col1, col2 = st.columns(2)

with col1:

    primary_type = st.selectbox(
        "Crime Type",
        list(PRIMARY_TYPE.keys())
    )

    description = st.selectbox(
        "Description",
        list(DESCRIPTION.keys())
    )

    location_description = st.selectbox(
        "Location",
        list(LOCATION.keys())
    )

    domestic = st.selectbox(
        "Domestic Case",
        ["No", "Yes"]
    )

with col2:

    year = st.slider("Year", 2010, 2030, 2019)

    month = st.slider("Month", 1, 12, 7)

    hour = st.slider("Hour", 0, 23, 12)

    day = st.selectbox(
        "Day of Week",
        list(DAY_MAP.keys())
    )

latitude = st.number_input(
    "Latitude",
    value=41.88
)

longitude = st.number_input(
    "Longitude",
    value=-87.63
)

# ==============================
# Convert Inputs to Model Format
# ==============================

domestic_val = 1 if domestic == "Yes" else 0

data = {
    "primary_type": PRIMARY_TYPE[primary_type],
    "description": DESCRIPTION[description],
    "location_description": LOCATION[location_description],
    "domestic": domestic_val,
    "year": year,
    "month": month,
    "hour": hour,
    "dayofweek": DAY_MAP[day],
    "latitude": latitude,
    "longitude": longitude
}

# ==============================
# Prediction Button
# ==============================

if st.button("🔍 Predict Arrest Risk"):

    df = pd.DataFrame([data])

    # Ensure correct feature order
    df = df[features]

    prediction = model.predict(df)[0]
    probability = model.predict_proba(df)[0][1]

    st.divider()

    st.subheader("Prediction Result")

    if prediction == 1:
        st.error(f"🚨 Arrest Likely")
    else:
        st.success("✅ No Arrest Likely")

    st.write(f"Probability of Arrest: **{probability:.2f}**")

    # Risk Level
    if probability > 0.7:
        st.error("Risk Level: HIGH")
    elif probability > 0.4:
        st.warning("Risk Level: MEDIUM")
    else:
        st.success("Risk Level: LOW")