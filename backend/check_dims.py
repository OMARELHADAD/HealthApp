
import os
import pandas as pd
import tensorflow as tf
import numpy as np

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
DISEASE_MODEL_PATH = os.path.join(MODEL_DIR, "disease_prediction_model.h5")
TRAINING_DATA_PATH = os.path.join(MODEL_DIR, "training_data.csv")

def check():
    print("--- Dimension Check ---")
    if not os.path.exists(DISEASE_MODEL_PATH) or not os.path.exists(TRAINING_DATA_PATH):
        print("Files missing")
        return

    # 1. Load CSV and determine features
    df = pd.read_csv(TRAINING_DATA_PATH)
    # Replicate main.py logic exactly
    df = df.dropna(axis=1, how="all")
    feature_cols = [c for c in df.columns if c != "prognosis" and not c.lower().startswith("unnamed")]
    
    print(f"CSV Feature Count: {len(feature_cols)}")
    print(f"First 5 features: {feature_cols[:5]}")
    
    # 2. Load Model
    try:
        model = tf.keras.models.load_model(DISEASE_MODEL_PATH)
        print("Model loaded successfully.")
        
        # Check input shape
        # model.input_shape is usually (None, n_features)
        input_shape = model.input_shape
        print(f"Model Input Shape: {input_shape}")
        
        expected_features = input_shape[1]
        
        if len(feature_cols) != expected_features:
            print(f"CRITICAL MISMATCH: CSV has {len(feature_cols)} features, but Model expects {expected_features}")
        else:
            print("Dimensions Match! Model and Data are synced.")
            
    except Exception as e:
        print(f"Error loading model: {e}")

if __name__ == "__main__":
    check()
