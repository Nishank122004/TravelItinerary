import React from 'react';

const InclusionsSection = ({ inclusions, onUpdate }) => {
  const updateInclusion = (field, subfield, value) => {
    onUpdate({
      ...inclusions,
      [field]: {
        ...inclusions[field],
        [subfield]: value
      }
    });
  };

  return (
    <div className="form-section">
      <h2>Inclusions Summary</h2>
      
      <div className="inclusions-grid">
        <div className="inclusion-item">
          <h3>Flights</h3>
          <div className="form-group">
            <label>Count</label>
            <input 
              type="text" 
              value={inclusions?.flights?.count || ''}
              onChange={(e) => updateInclusion('flights', 'count', e.target.value)}
              placeholder="2"
            />
          </div>
          <div className="form-group">
            <label>Details</label>
            <input 
              type="text" 
              value={inclusions?.flights?.details || ''}
              onChange={(e) => updateInclusion('flights', 'details', e.target.value)}
              placeholder="All Flights Mentored"
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <input 
              type="text" 
              value={inclusions?.flights?.status || ''}
              onChange={(e) => updateInclusion('flights', 'status', e.target.value)}
              placeholder="Awaiting Confirmation"
            />
          </div>
        </div>
        
        <div className="inclusion-item">
          <h3>Tourist Tax</h3>
          <div className="form-group">
            <label>Count</label>
            <input 
              type="text" 
              value={inclusions?.touristTax?.count || ''}
              onChange={(e) => updateInclusion('touristTax', 'count', e.target.value)}
              placeholder="2"
            />
          </div>
          <div className="form-group">
            <label>Details</label>
            <input 
              type="text" 
              value={inclusions?.touristTax?.details || ''}
              onChange={(e) => updateInclusion('touristTax', 'details', e.target.value)}
              placeholder="Various Locations"
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <input 
              type="text" 
              value={inclusions?.touristTax?.status || ''}
              onChange={(e) => updateInclusion('touristTax', 'status', e.target.value)}
              placeholder="Awaiting Confirmation"
            />
          </div>
        </div>
        
        <div className="inclusion-item">
          <h3>Hotel</h3>
          <div className="form-group">
            <label>Count</label>
            <input 
              type="text" 
              value={inclusions?.hotel?.count || ''}
              onChange={(e) => updateInclusion('hotel', 'count', e.target.value)}
              placeholder="2"
            />
          </div>
          <div className="form-group">
            <label>Details</label>
            <input 
              type="text" 
              value={inclusions?.hotel?.details || ''}
              onChange={(e) => updateInclusion('hotel', 'details', e.target.value)}
              placeholder="Airport To Hotel - Hotel To Attractions"
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <input 
              type="text" 
              value={inclusions?.hotel?.status || ''}
              onChange={(e) => updateInclusion('hotel', 'status', e.target.value)}
              placeholder="Included"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InclusionsSection;