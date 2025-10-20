import React from 'react';

const VisaDetails = ({ visa, onUpdate }) => {
  const updateField = (field, value) => {
    onUpdate({
      ...visa,
      [field]: value
    });
  };

  return (
    <div className="form-section">
      <h2>Visa Details</h2>
      
      <div className="form-grid">
        <div className="form-group">
          <label>Visa Type</label>
          <input 
            type="text" 
            value={visa.type || ''}
            onChange={(e) => updateField('type', e.target.value)}
            placeholder="Tourist Visa"
          />
        </div>
        
        <div className="form-group">
          <label>Validity</label>
          <input 
            type="text" 
            value={visa.validity || ''}
            onChange={(e) => updateField('validity', e.target.value)}
            placeholder="6 Months"
          />
        </div>
        
        <div className="form-group">
          <label>Processing Time</label>
          <input 
            type="text" 
            value={visa.processingTime || ''}
            onChange={(e) => updateField('processingTime', e.target.value)}
            placeholder="7-10 Working Days"
          />
        </div>
      </div>
    </div>
  );
};

export default VisaDetails;