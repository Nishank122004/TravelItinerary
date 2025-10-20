import React from 'react';

const FlightSection = ({ flights, onUpdate }) => {
  const addFlight = () => {
    const newFlight = {
      id: Date.now(),
      date: '',
      airline: '',
      route: ''
    };
    onUpdate([...flights, newFlight]);
  };

  const removeFlight = (id) => {
    onUpdate(flights.filter(flight => flight.id !== id));
  };

  const updateFlight = (id, field, value) => {
    const updatedFlights = flights.map(flight => 
      flight.id === id ? { ...flight, [field]: value } : flight
    );
    onUpdate(updatedFlights);
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>Flight Information</h2>
        <button className="add-btn" onClick={addFlight}>+ Add Flight</button>
      </div>
      
      {flights.map((flight, index) => (
        <div key={flight.id} className="flight-card">
          <div className="card-header">
            <h3>Flight {index + 1}</h3>
            <button 
              className="remove-btn"
              onClick={() => removeFlight(flight.id)}
            >
              Remove
            </button>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Date</label>
              <input 
                type="text" 
                value={flight.date}
                onChange={(e) => updateFlight(flight.id, 'date', e.target.value)}
                placeholder="Thu 10 Jan 24"
              />
            </div>
            
            <div className="form-group">
              <label>Airline</label>
              <input 
                type="text" 
                value={flight.airline}
                onChange={(e) => updateFlight(flight.id, 'airline', e.target.value)}
                placeholder="Fly Air India (AX-123)"
              />
            </div>
            
            <div className="form-group full-width">
              <label>Route</label>
              <input 
                type="text" 
                value={flight.route}
                onChange={(e) => updateFlight(flight.id, 'route', e.target.value)}
                placeholder="From Delhi (DEL) To Singapore (SIN)"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FlightSection;