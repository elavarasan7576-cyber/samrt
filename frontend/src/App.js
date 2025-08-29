import React from 'react';
import DoctorDashboard from './components/DoctorDashboard';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Health Monitoring System</h1>
      </header>
      <main>
        <DoctorDashboard />
      </main>
    </div>
  );
}

export default App;
