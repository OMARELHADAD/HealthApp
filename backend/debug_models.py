import os
import sys
import pickle
import torch
import tensorflow as tf
import zipfile
import h5py

MODEL_DIR = "d:/bdeir/project/CombinedHealthApp/backend/models"
IMG_MODEL_PATH = os.path.join(MODEL_DIR, "covid_cnn_model.pth")
IMG_INDICES_PATH = os.path.join(MODEL_DIR, "class_indices.pkl")
DISEASE_MODEL_PATH = os.path.join(MODEL_DIR, "disease_prediction_model.h5")

print(f"Checking: {MODEL_DIR}")

# 1. PyTorch & Pickle
print("\n--- PyTorch Config ---")
if os.path.exists(IMG_INDICES_PATH):
    try:
        with open(IMG_INDICES_PATH, 'rb') as f:
            indices = pickle.load(f)
        print(f"Indices Load: SUCCESS ({indices})")
    except Exception as e:
        print(f"Indices Load: FAIL ({e})")
else:
    print("Indices File: MISSING")

if os.path.exists(IMG_MODEL_PATH):
    try:
        torch.load(IMG_MODEL_PATH, map_location='cpu', weights_only=True)
        print("Model Load: SUCCESS")
    except Exception as e:
        print(f"Model Load: FAIL ({e})")
else:
    print("Model File: MISSING")


# 2. Keras
print("\n--- Keras Config ---")
if os.path.exists(DISEASE_MODEL_PATH):
    print(f"File Size: {os.path.getsize(DISEASE_MODEL_PATH)}")
    try:
        model = tf.keras.models.load_model(DISEASE_MODEL_PATH)
        print("Keras Load: SUCCESS")
    except Exception as e:
        print(f"Keras Load: FAIL ({e})")
else:
    print(f"Keras File MISSING: {DISEASE_MODEL_PATH}")
