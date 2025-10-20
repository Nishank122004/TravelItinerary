import React from 'react';

const DayPlanner = ({ days, onUpdate }) => {
  const addDay = () => {
    const newDay = {
      id: Date.now(),
      date: '',
      title: '',
      morning: '',
      afternoon: '',
      evening: ''
    };
    onUpdate([...days, newDay]);
  };

  const removeDay = (id) => {
    onUpdate(days.filter(day => day.id !== id));
  };

  const updateDay = (id, field, value) => {
    const updatedDays = days.map(day => 
      day.id === id ? { ...day, [field]: value } : day
    );
    onUpdate(updatedDays);
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>Daily Itinerary</h2>
        <button className="add-btn" onClick={addDay}>+ Add Day</button>
      </div>
      
      {days.map((day, index) => (
        <div key={day.id} className="day-card">
          <div className="day-header">
            <h3>Day {index + 1}</h3>
            <button 
              className="remove-btn"
              onClick={() => removeDay(day.id)}
            >
              Remove
            </button>
          </div>
          
          <div className="day-form">
            <div className="form-group">
              <label>Date</label>
              <input 
                type="text" 
                value={day.date}
                onChange={(e) => updateDay(day.id, 'date', e.target.value)}
                placeholder="27th November"
              />
            </div>
            
            <div className="form-group full-width">
              <label>Day Title</label>
              <input 
                type="text" 
                value={day.title}
                onChange={(e) => updateDay(day.id, 'title', e.target.value)}
                placeholder="Arrival in Singapore & City Exploration"
              />
            </div>
            
            <div className="time-sections">
              <div className="time-group">
                <label>Morning Activities</label>
                <textarea 
                  value={day.morning}
                  onChange={(e) => updateDay(day.id, 'morning', e.target.value)}
                  placeholder="Describe morning activities..."
                  rows="3"
                />
              </div>
              
              <div className="time-group">
                <label>Afternoon Activities</label>
                <textarea 
                  value={day.afternoon}
                  onChange={(e) => updateDay(day.id, 'afternoon', e.target.value)}
                  placeholder="Describe afternoon activities..."
                  rows="3"
                />
              </div>
              
              <div className="time-group">
                <label>Evening Activities</label>
                <textarea 
                  value={day.evening}
                  onChange={(e) => updateDay(day.id, 'evening', e.target.value)}
                  placeholder="Describe evening activities..."
                  rows="3"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DayPlanner;