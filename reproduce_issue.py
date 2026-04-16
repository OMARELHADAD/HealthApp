
import sys
import os

# Add backend directory to sys.path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

try:
    from backend.main import load_all_models, predict_disease_logic, generate_token
    print("Imports successful.")
except ImportError as e:
    print(f"Import failed: {e}")
    # Try alternate path if running from root
    sys.path.append(os.getcwd())
    try:
        from backend.main import load_all_models, predict_disease_logic
        print("Imports successful (retry).")
    except ImportError as e2:
        print(f"Import retry failed: {e2}")
        sys.exit(1)

def run():
    print("Loading models...")
    load_all_models()
    
    print("Testing predict_disease_logic...")
    try:
        # Test with some random symptoms
        symptoms = ["itching", "skin_rash", "nodal_skin_eruptions"]
        result = predict_disease_logic(symptoms)
        print(f"Prediction Result: {result}")
    except Exception as e:
        print(f"CRITICAL ERROR in predict_disease_logic: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    run()
