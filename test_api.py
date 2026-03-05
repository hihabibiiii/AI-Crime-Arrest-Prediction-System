import requests

url = "http://127.0.0.1:8000/predict-risk"

payload = {
    "lat": 41.88,
    "lon": -87.63,
    "hour": 22,
    "day_of_week": 5,
    "month": 3
}

response = requests.post(url, json=payload)

print(response.json())