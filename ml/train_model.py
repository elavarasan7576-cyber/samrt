import pandas as pd
from sklearn.ensemble import IsolationForest
import joblib

# Load the dataset
data = pd.read_csv('vitals_data.csv')

# We are using an unsupervised model, so no labels are needed.
# The model will learn the distribution of 'normal' data.
X = data[['heart_rate', 'spo2', 'temperature']]

# Initialize and train the Isolation Forest model
# Contamination is the expected proportion of anomalies in the data
model = IsolationForest(n_estimators=100, contamination=0.1, random_state=42)
model.fit(X)

# Save the trained model to the backend's app directory
joblib.dump(model, '../backend/app/anomaly_model.pkl')

print("Model trained and saved to backend/app/anomaly_model.pkl")
