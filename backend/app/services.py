import joblib
import pandas as pd
import os

# Load the trained model
model_path = os.path.join(os.path.dirname(__file__), 'anomaly_model.pkl')
model = joblib.load(model_path)

def analyze_vitals(vitals_data):
    """Analyzes vitals to detect anomalies using a trained Isolation Forest model."""
    try:
        # Create a DataFrame from the incoming data
        input_data = pd.DataFrame([vitals_data])
        input_data = input_data[['heart_rate', 'spo2', 'temperature']]

        # Predict using the loaded model
        # The model returns 1 for inliers and -1 for outliers (anomalies)
        prediction = model.predict(input_data)

        is_anomaly = prediction[0] == -1
        anomalies = ['Anomaly detected by AI model'] if is_anomaly else []

        return is_anomaly, anomalies
    except Exception as e:
        # Fallback to a simple rule-based check if the model fails
        print(f"AI model prediction failed: {e}")
        is_anomaly = not (60 <= vitals_data.get('heart_rate', 80) <= 100)
        return is_anomaly, ['AI model error'] if is_anomaly else []

