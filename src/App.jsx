import React, { useState } from 'react';
import TourOverview from './components/TourOverview';
import DayPlanner from './components/DayPlanner';
import FlightSection from './components/FlightSection';
import HotelSection from './components/HotelSection';
import ImportantNotes from './components/ImportantNotes';
import InclusionsSection from './components/InclusionsSection';
import ActivityTable from './components/ActivityTable';
import PaymentPlan from './components/PaymentPlan';
import VisaDetails from './components/VisaDetails';
import { generatePDF } from './utils/pdfGenerator';
import './styles/App.css';

function App() {
  const [tourData, setTourData] = useState({
    // Tour Overview
    travelerName: 'Rahul',
    title: 'Singapore Itinerary',
    duration: '4',
    nights: '3',
    departureFrom: 'Mumbai',
    departureDate: '31/10/2025',
    arrivalDate: '01/11/2025',
    destination: 'Singapore',
    travelers: '4',
    
    // Days
    days: [
      {
        id: 1,
        date: '27th November',
        title: 'Arrival in Singapore & City Exploration',
        morning: 'Arrive in Singapore. Transfer From Airport To Hotel.',
        afternoon: 'Check Into Your Hotel.\nVisit Marina Bay Sands Sky Park (2-3 Hours).\nOptional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.',
        evening: 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)'
      },
      {
        id: 2,
        date: '27th November',
        title: 'Singapore City Excursion',
        morning: 'Arrive in Singapore. Transfer From Airport To Hotel.',
        afternoon: 'Check Into Your Hotel.\nVisit Marina Bay Sands Sky Park (2-3 Hours).\nOptional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.',
        evening: 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)'
      }
    ],
    
    // Flights
    flights: [
      {
        id: 1,
        date: 'Thu 10 Jan 24',
        airline: 'Fly Air India (AX-123)',
        route: 'From Delhi (DEL) To Singapore (SIN)'
      }
    ],
    
    // Hotels
    hotels: [
      {
        id: 1,
        city: 'Singapore',
        checkIn: '24/02/2024',
        checkOut: '24/02/2024',
        nights: '2',
        name: 'Super Townhouse Oak Vashi Formerly Blue Diamond'
      }
    ],
    
    // Important Notes
    importantNotes: {
      points: [
        'Airline Standard Policy',
        'Flight/Hotel Cancellation',
        'Trip Insurance',
        'Hotel Deposit & Street Out',
        'Visa Rejection'
      ],
      details: [
        'In Case Of Visa Rejection, Visa Fees Or Any Other Non-Refundable Components Cannot Be Refunded.',
        'Delivered a Save Pass (Full Payment)',
        'Boarding Pass Delivery via Email/WhatsApp',
        'Chat Support – Response Time 4 Hours'
      ]
    },
    
    // Inclusions
    inclusions: {
      flights: { count: '2', details: 'All Flights Mentored', status: 'Awaiting Confirmation' },
      touristTax: { count: '2', details: 'Various Locations', status: 'Awaiting Confirmation' },
      hotel: { count: '2', details: 'Airport To Hotel - Hotel To Attractions - Stay Then Pay', status: 'Included' }
    },
    
    // Activities - FIXED: Added id property
    activities: [
      { 
        id: 1, 
        city: 'Singapore', 
        activity: 'Marina Bay Sands Visit', 
        type: 'Sightseeing', 
        time: '3-4 Hours' 
      }
    ],
    
    // Payment Plan
    paymentPlan: {
      totalAmount: '₹ 50,000',
      tcs: 'Included',
      netAmount: '₹ 50,000',
      installments: [
        { due: 'Dec 2024', amount: '₹ 15,000', description: 'First Payment' },
        { due: 'Jan 2025', amount: '₹ 15,000', description: 'Second Payment' },
        { due: 'Feb 2025', amount: '₹ 20,000', description: 'Final Payment' }
      ]
    },
    
    // Visa Details
    visa: {
      type: 'Tourist Visa',
      validity: '6 Months',
      processingTime: '7-10 Working Days'
    }
  });

  const updateTourData = (section, data) => {
    setTourData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const handleGeneratePDF = () => {
    generatePDF(tourData);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>Vigovia Itinerary Builder</h1>
          <p>Create your perfect travel plan</p>
        </div>
      </header>

      <main className="form-container">
        <TourOverview 
          data={tourData} 
          onUpdate={(data) => setTourData(prev => ({...prev, ...data}))} 
        />
        
        <DayPlanner 
          days={tourData.days} 
          onUpdate={(days) => updateTourData('days', days)} 
        />
        
        <FlightSection 
          flights={tourData.flights} 
          onUpdate={(flights) => updateTourData('flights', flights)} 
        />
        
        <HotelSection 
          hotels={tourData.hotels} 
          onUpdate={(hotels) => updateTourData('hotels', hotels)} 
        />
        
        <ImportantNotes 
          notes={tourData.importantNotes} 
          onUpdate={(notes) => updateTourData('importantNotes', notes)} 
        />
        
        <InclusionsSection 
          inclusions={tourData.inclusions} 
          onUpdate={(inclusions) => updateTourData('inclusions', inclusions)} 
        />
        
        <ActivityTable 
          activities={tourData.activities} 
          onUpdate={(activities) => updateTourData('activities', activities)} 
        />
        
        <PaymentPlan 
          paymentPlan={tourData.paymentPlan} 
          onUpdate={(paymentPlan) => updateTourData('paymentPlan', paymentPlan)} 
        />
        
        <VisaDetails 
          visa={tourData.visa} 
          onUpdate={(visa) => updateTourData('visa', visa)} 
        />

        <div className="generate-section">
          <button className="generate-btn" onClick={handleGeneratePDF}>
            Generate Itinerary PDF
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;