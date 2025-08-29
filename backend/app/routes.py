from flask import Blueprint, jsonify, request
from .models import db, Patient, Vitals
from .services import analyze_vitals

main = Blueprint('main', __name__)

@main.route('/api/patients', methods=['GET'])
def get_patients():
    patients = Patient.query.all()
    return jsonify([{'id': p.id, 'name': p.name, 'age': p.age, 'email': p.email} for p in patients])

@main.route('/api/patients', methods=['POST'])
def add_patient():
    data = request.get_json()
    new_patient = Patient(name=data['name'], age=data['age'], email=data['email'])
    db.session.add(new_patient)
    db.session.commit()
    return jsonify({'id': new_patient.id}), 201

@main.route('/api/vitals/<int:patient_id>', methods=['GET'])
def get_vitals(patient_id):
    vitals = Vitals.query.filter_by(patient_id=patient_id).order_by(Vitals.timestamp.desc()).all()
    return jsonify([{
        'id': v.id,
        'heart_rate': v.heart_rate,
        'spo2': v.spo2,
        'temperature': v.temperature,
        'blood_pressure': v.blood_pressure,
        'glucose': v.glucose,
        'timestamp': v.timestamp.isoformat(),
        'is_anomaly': v.is_anomaly
    } for v in vitals])

@main.route('/api/vitals', methods=['POST'])
def add_vitals():
    data = request.get_json()
    patient_id = data['patient_id']
    
    # Basic Anomaly Detection
    is_anomaly, _ = analyze_vitals(data)

    new_vitals = Vitals(
        patient_id=patient_id,
        heart_rate=data['heart_rate'],
        spo2=data['spo2'],
        temperature=data['temperature'],
        blood_pressure=data['blood_pressure'],
        glucose=data['glucose'],
        is_anomaly=is_anomaly
    )
    db.session.add(new_vitals)
    db.session.commit()
    return jsonify({'id': new_vitals.id, 'is_anomaly': is_anomaly}), 201
