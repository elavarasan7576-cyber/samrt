import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PatientDashboard = ({ patient }) => {
    const [vitals, setVitals] = useState([]);
    const [formState, setFormState] = useState({ heart_rate: '', spo2: '', temperature: '', blood_pressure: '', glucose: '' });

    // Mock vitals data for frontend development
    const generateMockVitals = (patientId) => {
        const baseVitals = {
            1: { heart_rate: 75, spo2: 98, temperature: 36.8, blood_pressure: '120/80', glucose: 90 },
            2: { heart_rate: 80, spo2: 97, temperature: 37.0, blood_pressure: '122/82', glucose: 95 },
            3: { heart_rate: 70, spo2: 99, temperature: 36.5, blood_pressure: '118/78', glucose: 88 },
            4: { heart_rate: 85, spo2: 96, temperature: 37.2, blood_pressure: '130/85', glucose: 105 },
            5: { heart_rate: 78, spo2: 98, temperature: 36.9, blood_pressure: '125/81', glucose: 92 },
        };
        const data = [];
        for (let i = 0; i < 10; i++) {
            const base = baseVitals[patientId] || baseVitals[1];
            data.push({
                id: i,
                timestamp: new Date(Date.now() - i * 60000).toISOString(),
                heart_rate: base.heart_rate + (Math.random() * 10 - 5),
                spo2: base.spo2 + (Math.random() - 0.5),
                temperature: base.temperature + (Math.random() * 0.5 - 0.25),
                blood_pressure: base.blood_pressure,
                glucose: base.glucose + (Math.random() * 10 - 5),
                is_anomaly: Math.random() > 0.9
            });
        }
        return data;
    };

    useEffect(() => {
        if (patient) {
            setVitals(generateMockVitals(patient.id));
        }
    }, [patient]);

    const handleInputChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newVital = {
            id: vitals.length + 1,
            patient_id: patient.id,
            heart_rate: parseFloat(formState.heart_rate),
            spo2: parseFloat(formState.spo2),
            temperature: parseFloat(formState.temperature),
            blood_pressure: formState.blood_pressure,
            glucose: parseFloat(formState.glucose),
            timestamp: new Date().toISOString(),
            is_anomaly: Math.random() > 0.9 // Simplified anomaly check for mock
        };
        setVitals([newVital, ...vitals]); // Add new vitals to the top of the list
        alert('Vitals submitted successfully!');
        // Reset form
        setFormState({ heart_rate: '', spo2: '', temperature: '', blood_pressure: '', glucose: '' });
    };

    if (!patient) return <div style={{textAlign: 'center', fontSize: '1.2em', color: '#6c757d'}}>Please select a patient.</div>;

    return (
        <div style={{
            backgroundColor: '#f8f9fa',
            borderRadius: '12px',
            padding: '25px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
            <h3 style={{
                color: '#2c3e50',
                fontSize: '1.8em',
                marginBottom: '25px',
                textAlign: 'center',
                backgroundColor: '#e3f2fd',
                padding: '15px',
                borderRadius: '8px',
                border: '2px solid #2196f3'
            }}>👤 Patient: {patient.name} (Age: {patient.age})</h3>

            <h4 style={{
                color: '#495057',
                fontSize: '1.4em',
                marginBottom: '20px',
                borderBottom: '2px solid #007bff',
                paddingBottom: '10px'
            }}>📝 Add New Vitals</h4>
            <form onSubmit={handleSubmit} style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '15px',
                marginBottom: '25px',
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '10px',
                border: '1px solid #dee2e6'
            }}>
                <input name="heart_rate" value={formState.heart_rate} onChange={handleInputChange} placeholder="❤️ Heart Rate" required style={{
                    padding: '12px 15px',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1em',
                    transition: 'border-color 0.3s ease'
                }} />
                <input name="spo2" value={formState.spo2} onChange={handleInputChange} placeholder="🫁 SpO2 (%)" required style={{
                    padding: '12px 15px',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1em',
                    transition: 'border-color 0.3s ease'
                }} />
                <input name="temperature" value={formState.temperature} onChange={handleInputChange} placeholder="🌡️ Temperature (°C)" required style={{
                    padding: '12px 15px',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1em',
                    transition: 'border-color 0.3s ease'
                }} />
                <input name="blood_pressure" value={formState.blood_pressure} onChange={handleInputChange} placeholder="🩸 Blood Pressure (120/80)" required style={{
                    padding: '12px 15px',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1em',
                    transition: 'border-color 0.3s ease'
                }} />
                <input name="glucose" value={formState.glucose} onChange={handleInputChange} placeholder="🍬 Glucose (mg/dL)" required style={{
                    padding: '12px 15px',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1em',
                    transition: 'border-color 0.3s ease'
                }} />
                <button type="submit" style={{
                    gridColumn: 'span 2',
                    padding: '15px 30px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1.1em',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 8px rgba(40, 167, 69, 0.3)'
                }}>✅ Submit Vitals</button>
            </form>

            <h4 style={{
                color: '#495057',
                fontSize: '1.4em',
                marginBottom: '20px',
                marginTop: '30px',
                borderBottom: '2px solid #17a2b8',
                paddingBottom: '10px'
            }}>📊 Vitals History</h4>
            <div style={{
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '10px',
                marginBottom: '25px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={vitals.slice().reverse()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" tickFormatter={(time) => new Date(time).toLocaleTimeString()} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="heart_rate" stroke="#8884d8" name="Heart Rate" />
                    <Line type="monotone" dataKey="spo2" stroke="#82ca9d" name="SpO2" />
                    <Line type="monotone" dataKey="temperature" stroke="#ffc658" name="Temperature" />
                </LineChart>
            </ResponsiveContainer>
            </div>

            <h4 style={{
                color: '#495057',
                fontSize: '1.4em',
                marginBottom: '20px',
                borderBottom: '2px solid #ffc107',
                paddingBottom: '10px'
            }}>📋 Recent Readings</h4>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
            <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.9em'
            }}>
                <thead>
                    <tr style={{
                        backgroundColor: '#007bff',
                        color: 'white'
                    }}>
                        <th style={{padding: '15px 10px', textAlign: 'left', fontWeight: 'bold'}}>🕐 Timestamp</th>
                        <th style={{padding: '15px 10px', textAlign: 'left', fontWeight: 'bold'}}>❤️ Heart Rate</th>
                        <th style={{padding: '15px 10px', textAlign: 'left', fontWeight: 'bold'}}>🫁 SpO2</th>
                        <th style={{padding: '15px 10px', textAlign: 'left', fontWeight: 'bold'}}>🌡️ Temp</th>
                        <th style={{padding: '15px 10px', textAlign: 'left', fontWeight: 'bold'}}>🩸 BP</th>
                        <th style={{padding: '15px 10px', textAlign: 'left', fontWeight: 'bold'}}>🍬 Glucose</th>
                        <th style={{padding: '15px 10px', textAlign: 'left', fontWeight: 'bold'}}>⚡ Status</th>
                    </tr>
                </thead>
                <tbody>
                    {vitals.map((v, index) => (
                        <tr key={v.id} style={{
                            backgroundColor: v.is_anomaly ? '#ffebee' : (index % 2 === 0 ? '#f8f9fa' : 'white'),
                            borderBottom: '1px solid #dee2e6',
                            transition: 'background-color 0.3s ease'
                        }}>
                            <td style={{padding: '12px 10px', borderRight: '1px solid #dee2e6'}}>{new Date(v.timestamp).toLocaleString()}</td>
                            <td style={{padding: '12px 10px', borderRight: '1px solid #dee2e6', fontWeight: 'bold', color: '#e74c3c'}}>{Math.round(v.heart_rate)}</td>
                            <td style={{padding: '12px 10px', borderRight: '1px solid #dee2e6', fontWeight: 'bold', color: '#3498db'}}>{Math.round(v.spo2)}%</td>
                            <td style={{padding: '12px 10px', borderRight: '1px solid #dee2e6', fontWeight: 'bold', color: '#f39c12'}}>{v.temperature.toFixed(1)}°C</td>
                            <td style={{padding: '12px 10px', borderRight: '1px solid #dee2e6', fontWeight: 'bold', color: '#9b59b6'}}>{v.blood_pressure}</td>
                            <td style={{padding: '12px 10px', borderRight: '1px solid #dee2e6', fontWeight: 'bold', color: '#27ae60'}}>{Math.round(v.glucose)}</td>
                            <td style={{
                                padding: '12px 10px',
                                fontWeight: 'bold',
                                color: v.is_anomaly ? '#e74c3c' : '#27ae60'
                            }}>{v.is_anomaly ? '⚠️ Anomaly' : '✅ Normal'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    );
};

export default PatientDashboard;
