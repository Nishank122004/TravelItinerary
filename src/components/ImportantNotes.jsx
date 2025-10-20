import React from 'react';

const ImportantNotes = ({ notes, onUpdate }) => {
  const updatePoints = (index, value) => {
    const newPoints = [...notes.points];
    newPoints[index] = value;
    onUpdate({ ...notes, points: newPoints });
  };

  const addPoint = () => {
    onUpdate({
      ...notes,
      points: [...notes.points, '']
    });
  };

  const removePoint = (index) => {
    const newPoints = notes.points.filter((_, i) => i !== index);
    onUpdate({ ...notes, points: newPoints });
  };

  const updateDetails = (index, value) => {
    const newDetails = [...notes.details];
    newDetails[index] = value;
    onUpdate({ ...notes, details: newDetails });
  };

  const addDetail = () => {
    onUpdate({
      ...notes,
      details: [...notes.details, '']
    });
  };

  const removeDetail = (index) => {
    const newDetails = notes.details.filter((_, i) => i !== index);
    onUpdate({ ...notes, details: newDetails });
  };

  return (
    <div className="form-section">
      <h2>Important Notes</h2>
      
      <div className="notes-grid">
        <div className="points-section">
          <h3>Points</h3>
          {notes.points.map((point, index) => (
            <div key={index} className="list-item">
              <input 
                type="text" 
                value={point}
                onChange={(e) => updatePoints(index, e.target.value)}
                placeholder="Airline Standard Policy"
              />
              <button 
                className="remove-btn"
                onClick={() => removePoint(index)}
              >
                Remove
              </button>
            </div>
          ))}
          <button className="add-btn" onClick={addPoint}>+ Add Point</button>
        </div>
        
        <div className="details-section">
          <h3>Details</h3>
          {notes.details.map((detail, index) => (
            <div key={index} className="list-item">
              <textarea 
                value={detail}
                onChange={(e) => updateDetails(index, e.target.value)}
                placeholder="In Case Of Visa Rejection..."
                rows="2"
              />
              <button 
                className="remove-btn"
                onClick={() => removeDetail(index)}
              >
                Remove
              </button>
            </div>
          ))}
          <button className="add-btn" onClick={addDetail}>+ Add Detail</button>
        </div>
      </div>
    </div>
  );
};

export default ImportantNotes;