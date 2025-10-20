import React from 'react';

const TourOverview = ({ data, onUpdate }) => {
  const handleChange = (field, value) => {
    onUpdate({
      ...data,
      [field]: value
    });
  };

  return (
    <div className="form-section">
      <h2>Tour Overview</h2>
      <div className="form-grid">
        <div className="form-group">
          <label>Traveler Name</label>
          <input 
            type="text" 
            value={data.travelerName || ''}
            onChange={(e) => handleChange('travelerName', e.target.value)}
            placeholder="e.g., Rahul"
          />
        </div>
        
        <div className="form-group">
          <label>Trip Title</label>
          <input 
            type="text" 
            value={data.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Singapore Itinerary"
          />
        </div>
        
        <div className="form-group">
          <label>Duration (Days)</label>
          <input 
            type="text" 
            value={data.duration || ''}
            onChange={(e) => handleChange('duration', e.target.value)}
            placeholder="4"
          />
        </div>
        
        <div className="form-group">
          <label>Nights</label>
          <input 
            type="text" 
            value={data.nights || ''}
            onChange={(e) => handleChange('nights', e.target.value)}
            placeholder="3"
          />
        </div>
        
        <div className="form-group">
          <label>Departure From</label>
          <input 
            type="text" 
            value={data.departureFrom || ''}
            onChange={(e) => handleChange('departureFrom', e.target.value)}
            placeholder="Mumbai"
          />
        </div>
        
        <div className="form-group">
          <label>Departure Date</label>
          <input 
            type="text" 
            value={data.departureDate || ''}
            onChange={(e) => handleChange('departureDate', e.target.value)}
            placeholder="31/10/2025"
          />
        </div>
        
        <div className="form-group">
          <label>Arrival Date</label>
          <input 
            type="text" 
            value={data.arrivalDate || ''}
            onChange={(e) => handleChange('arrivalDate', e.target.value)}
            placeholder="01/11/2025"
          />
        </div>
        
        <div className="form-group">
          <label>Destination</label>
          <input 
            type="text" 
            value={data.destination || ''}
            onChange={(e) => handleChange('destination', e.target.value)}
            placeholder="Singapore"
          />
        </div>
        
        <div className="form-group">
          <label>No. Of Travelers</label>
          <input 
            type="text" 
            value={data.travelers || ''}
            onChange={(e) => handleChange('travelers', e.target.value)}
            placeholder="4"
          />
        </div>
      </div>
    </div>
  );
};

export default TourOverview;