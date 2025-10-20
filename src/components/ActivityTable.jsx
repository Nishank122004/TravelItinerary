import React from 'react';

const ActivityTable = ({ activities, onUpdate }) => {
  const addActivity = () => {
    const newActivity = {
      id: Date.now(),
      city: '',
      activity: '',
      type: '',
      time: ''
    };
    onUpdate([...activities, newActivity]);
  };

  const removeActivity = (id) => {
    onUpdate(activities.filter(activity => activity.id !== id));
  };

  const updateActivity = (id, field, value) => {
    const updatedActivities = activities.map(activity => 
      activity.id === id ? { ...activity, [field]: value } : activity
    );
    onUpdate(updatedActivities);
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>Activity Table</h2>
        <button className="add-btn" onClick={addActivity}>+ Add Activity</button>
      </div>
      
      <div className="activities-container">
        {activities.map((activity, index) => (
          <div key={activity.id} className="activity-card">
            <div className="card-header">
              <h3>Activity {index + 1}</h3>
              <button 
                className="remove-btn"
                onClick={() => removeActivity(activity.id)}
              >
                Remove
              </button>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>City</label>
                <input 
                  type="text" 
                  value={activity.city}
                  onChange={(e) => updateActivity(activity.id, 'city', e.target.value)}
                  placeholder="Singapore"
                />
              </div>
              
              <div className="form-group">
                <label>Activity</label>
                <input 
                  type="text" 
                  value={activity.activity}
                  onChange={(e) => updateActivity(activity.id, 'activity', e.target.value)}
                  placeholder="Marina Bay Sands Visit"
                />
              </div>
              
              <div className="form-group">
                <label>Type</label>
                <input 
                  type="text" 
                  value={activity.type}
                  onChange={(e) => updateActivity(activity.id, 'type', e.target.value)}
                  placeholder="Sightseeing"
                />
              </div>
              
              <div className="form-group">
                <label>Time Required</label>
                <input 
                  type="text" 
                  value={activity.time}
                  onChange={(e) => updateActivity(activity.id, 'time', e.target.value)}
                  placeholder="3-4 Hours"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTable;