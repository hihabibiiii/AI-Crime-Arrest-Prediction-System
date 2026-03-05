# 🚓 AI Crime Arrest Prediction System

A machine learning powered system that predicts the probability of arrest based on crime details such as crime type, location, time, and other contextual factors.

This project combines **Machine Learning, FastAPI, React, and Streamlit** to build a full-stack AI-powered crime analytics platform.

---

# 📊 Project Overview

This project analyzes crime data and predicts whether a crime incident is likely to result in an arrest.

The system includes:

* **Machine Learning Model** trained on crime data
* **FastAPI backend** serving ML predictions
* **React Frontend Dashboard**
* **Streamlit interactive demo application**

---

# 🧠 Machine Learning Model

The model predicts arrest probability using features like:

* Crime Type
* Description
* Location Description
* Domestic Incident
* Year
* Month
* Hour
* Day of Week
* Latitude
* Longitude

Model used:

* **XGBoost / RandomForest Classifier**
* ROC-AUC ≈ **0.90**

---

# ⚙️ Tech Stack

| Layer            | Technology                    |
| ---------------- | ----------------------------- |
| Machine Learning | Python, Scikit-Learn, XGBoost |
| Backend API      | FastAPI                       |
| Frontend         | React + Vite                  |
| Dashboard        | Streamlit                     |
| Data Processing  | Pandas, NumPy                 |
| Visualization    | SHAP, Matplotlib              |

---

# 📂 Project Structure

```
AI-Crime-Hotspot-Predictor

frontend/               # React Frontend
backend/                # FastAPI Backend
models/                 # Saved ML Models
notebooks/              # Training notebooks
streamlit_app.py        # Streamlit App
app.py                  # FastAPI API
README.md
requirements.txt
```

---

# 🚀 Running the Project

## 1️⃣ Clone Repository

```
git clone https://github.com/yourusername/AI-
```
