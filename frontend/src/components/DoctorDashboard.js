import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PatientDashboard from './PatientDashboard';

const DoctorDashboard = () => {
    // Static patient data to allow frontend development without a running backend.
    const staticPatients = [
        { id: 1, name: 'Elavarasan', age: 24, email: 'elavarasan@example.com' },
        { id: 2, name: 'santhosh', age:25, email: 'santhosh@example.com' },
        { id: 3, name: 'Tamil', age: 24, email: 'tamil@example.com' },
        { id: 4, name: 'Kasi', age: 28, email: 'kasi@example.com' },
        { id: 5, name: 'Venkatesh', age: 90, email: 'venkatesh@example.com' }
    ];

    const [patients, setPatients] = useState(staticPatients);
    const [selectedPatient, setSelectedPatient] = useState(staticPatients[0]);

    if (selectedPatient === null) {
        return <div>Loading patients or no patients found...</div>;
    }

    return (
        <div style={{
            fontFamily: 'Arial, sans-serif',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            minHeight: '100vh',
            padding: '20px'
        }}>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '15px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                padding: '30px',
                margin: '0 auto',
                maxWidth: '1200px'
            }}>
                <h2 style={{
                    color: '#2c3e50',
                    textAlign: 'center',
                    marginBottom: '30px',
                    fontSize: '2.5em',
                    fontWeight: 'bold',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
                }}>🏥 Doctor's Dashboard</h2>
                
                <div style={{
                    backgroundColor: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '10px',
                    marginBottom: '30px',
                    border: '2px solid #e9ecef'
                }}>
                    <label style={{
                        fontSize: '1.2em',
                        fontWeight: 'bold',
                        color: '#495057',
                        marginRight: '15px'
                    }}>👤 Select Patient: </label>
                    <select 
                        onChange={(e) => setSelectedPatient(patients.find(p => p.id === parseInt(e.target.value)))} 
                        value={selectedPatient.id}
                        style={{
                            padding: '12px 20px',
                            fontSize: '1.1em',
                            border: '2px solid #007bff',
                            borderRadius: '8px',
                            backgroundColor: 'white',
                            color: '#495057',
                            cursor: 'pointer',
                            outline: 'none',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        {patients.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </select>
                </div>
                
                <div style={{
                    borderTop: '3px solid #007bff',
                    paddingTop: '20px'
                }}>
                    <PatientDashboard patient={selectedPatient} />
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
