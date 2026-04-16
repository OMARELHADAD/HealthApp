
import sys
import os
print("Starting debug script...", flush=True)

try:
    print("Importing torch...", flush=True)
    import torch
    print("Torch imported.", flush=True)
except Exception as e:
    print(f"Torch failed: {e}", flush=True)

try:
    print("Importing tensorflow...", flush=True)
    import tensorflow
    print("Tensorflow imported.", flush=True)
except Exception as e:
    print(f"Tensorflow failed: {e}", flush=True)

try:
    print("Importing backend modules...", flush=True)
    sys.path.append('backend')
    from backend.covid_model import load_or_create
    print("Backend modules imported.", flush=True)
except Exception as e:
    print(f"Backend modules failed: {e}", flush=True)

print("Debug complete.", flush=True)
