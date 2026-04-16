import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    try:
        resp = requests.get(f"{BASE_URL}/health")
        print(f"Health Check: {resp.status_code} - {resp.json()}")
    except Exception as e:
        print(f"Health Check FAILED: {e}")

def test_prediction():
    payload = {"symptoms": ["headache", "nausea", "vomiting"]}
    try:
        resp = requests.post(f"{BASE_URL}/predict", json=payload)
        print(f"Prediction: {resp.status_code}")
        print(resp.json())
    except Exception as e:
        print(f"Prediction FAILED: {e}")

if __name__ == "__main__":
    test_health()
    test_prediction()
