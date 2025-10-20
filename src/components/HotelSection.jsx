import React from 'react';

const HotelSection = ({ hotels, onUpdate }) => {
  const addHotel = () => {
    const newHotel = {
      id: Date.now(),
      city: '',
      checkIn: '',
      checkOut: '',
      nights: '',
      name: ''
    };
    onUpdate([...hotels, newHotel]);
  };

  const removeHotel = (id) => {
    onUpdate(hotels.filter(hotel => hotel.id !== id));
  };

  const updateHotel = (id, field, value) => {
    const updatedHotels = hotels.map(hotel => 
      hotel.id === id ? { ...hotel, [field]: value } : hotel
    );
    onUpdate(updatedHotels);
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>Hotel Information</h2>
        <button className="add-btn" onClick={addHotel}>+ Add Hotel</button>
      </div>
      
      {hotels.map((hotel, index) => (
        <div key={hotel.id} className="hotel-card">
          <div className="card-header">
            <h3>Hotel {index + 1}</h3>
            <button 
              className="remove-btn"
              onClick={() => removeHotel(hotel.id)}
            >
              Remove
            </button>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label>City</label>
              <input 
                type="text" 
                value={hotel.city}
                onChange={(e) => updateHotel(hotel.id, 'city', e.target.value)}
                placeholder="Singapore"
              />
            </div>
            
            <div className="form-group">
              <label>Check-in Date</label>
              <input 
                type="text" 
                value={hotel.checkIn}
                onChange={(e) => updateHotel(hotel.id, 'checkIn', e.target.value)}
                placeholder="24/02/2024"
              />
            </div>
            
            <div className="form-group">
              <label>Check-out Date</label>
              <input 
                type="text" 
                value={hotel.checkOut}
                onChange={(e) => updateHotel(hotel.id, 'checkOut', e.target.value)}
                placeholder="24/02/2024"
              />
            </div>
            
            <div className="form-group">
              <label>Nights</label>
              <input 
                type="text" 
                value={hotel.nights}
                onChange={(e) => updateHotel(hotel.id, 'nights', e.target.value)}
                placeholder="2"
              />
            </div>
            
            <div className="form-group full-width">
              <label>Hotel Name</label>
              <input 
                type="text" 
                value={hotel.name}
                onChange={(e) => updateHotel(hotel.id, 'name', e.target.value)}
                placeholder="Super Townhouse Oak Vashi Formerly Blue Diamond"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HotelSection;