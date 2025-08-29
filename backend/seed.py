from app import create_app, db
from app.models import Patient, Vitals
import random
from datetime import datetime, timedelta

app = create_app()

with app.app_context():
    # Clear existing data
    db.drop_all()
    db.create_all()

    # Create a sample patient
    patient1 = Patient(name='John Doe', age=45, email='john.doe@example.com')
    db.session.add(patient1)
    db.session.commit()

    # Generate some sample vitals for the patient
    for i in range(20):
        new_vitals = Vitals(
            patient_id=patient1.id,
            heart_rate=random.uniform(60, 110),
            spo2=random.uniform(94, 100),
            temperature=random.uniform(36.5, 38.0),
            blood_pressure=f"{random.randint(110, 130)}/{random.randint(70, 90)}",
            glucose=random.uniform(80, 140),
            timestamp=datetime.utcnow() - timedelta(hours=i)
        )
        db.session.add(new_vitals)
    
    db.session.commit()
    print("Database seeded with sample data.")
