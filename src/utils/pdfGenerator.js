import jsPDF from 'jspdf';

export const generatePDF = (tourData) => {
  // Create PDF with better font support
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  let yPosition = 20;
  let currentPage = 1;

  // Function to add footer
  const addFooter = () => {
    const footerY = 280;
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.setFont('helvetica', 'normal');
    
    doc.text('Vigovia Tech Pvt. Ltd', 20, footerY);
    doc.text('Registered Office: Hd-109 Cinnabar Hills, Links Business Park, Karnataka, India.', 20, footerY + 4);
    doc.text('Phone: +91-9504051112 | Email: Utkarsh@Vigovia.Com | CIN: U79110KA2024PTC191890', 20, footerY + 8);
    doc.text(`Page ${currentPage}`, pageWidth - 20, footerY + 8);
  };

  // Function to check page break
  const checkPageBreak = (neededSpace = 20) => {
    if (yPosition + neededSpace > 270) {
      addFooter();
      doc.addPage();
      currentPage++;
      yPosition = 20;
      return true;
    }
    return false;
  };

  // Header with proper styling
  doc.setFillColor(44, 62, 80);
  doc.rect(0, 0, pageWidth, 15, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('vigovia', 20, 10);
  
  doc.setFontSize(12);
  doc.text('PLAN.PACK.00', pageWidth - 40, 10);
  
  yPosition = 25;

  // Traveler Info
  doc.setTextColor(44, 62, 80);
  doc.setFontSize(16);
  doc.text(`Hi, ${tourData.travelerName || 'Rahul'}!`, 20, yPosition);
  yPosition += 8;
  doc.text(`${tourData.title || 'Singapore Itinerary'}`, 20, yPosition);
  yPosition += 8;
  doc.text(`${tourData.duration || '4'} Days ${tourData.nights || '3'} Nights`, 20, yPosition);
  yPosition += 20;

  // Overview Section with table-like layout
  doc.setFontSize(10);
  doc.setTextColor(100);
  
  // Create overview background
  doc.setFillColor(248, 249, 250);
  doc.rect(20, yPosition - 5, pageWidth - 40, 25, 'F');
  
  // First row
  doc.text('Departure From:', 25, yPosition);
  doc.text(tourData.departureFrom || 'Mumbai', 65, yPosition);
  doc.text('Departure:', 120, yPosition);
  doc.text(tourData.departureDate || '31/10/2025', 160, yPosition);
  
  // Second row
  doc.text('Arrival:', 25, yPosition + 8);
  doc.text(tourData.arrivalDate || '01/11/2025', 65, yPosition + 8);
  doc.text('Destination:', 120, yPosition + 8);
  doc.text(tourData.destination || 'Singapore', 160, yPosition + 8);
  
  // Third row
  doc.text('No. Of Travellers:', 25, yPosition + 16);
  doc.text(tourData.travelers || '4', 65, yPosition + 16);
  
  yPosition += 30;

  // Separator line
  doc.setDrawColor(200, 200, 200);
  doc.line(20, yPosition, pageWidth - 20, yPosition);
  yPosition += 15;

  // Days Itinerary
  (tourData.days || []).forEach((day, index) => {
    checkPageBreak(50);

    // Day header with background
    doc.setFillColor(44, 62, 80);
    doc.rect(20, yPosition, pageWidth - 40, 10, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`Day ${index + 1}`, 22, yPosition + 7);
    doc.text(day.date || '27th November', 50, yPosition + 7);
    doc.text(day.title || 'Arrival in Singapore & City Exploration', 100, yPosition + 7);
    yPosition += 15;

    // Morning
    doc.setTextColor(44, 62, 80);
    doc.setFont('helvetica', 'bold');
    doc.text('Morning', 25, yPosition);
    yPosition += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    const morningLines = doc.splitTextToSize(`• ${day.morning || 'Arrive in Singapore. Transfer From Airport To Hotel.'}`, pageWidth - 45);
    doc.text(morningLines, 30, yPosition);
    yPosition += (morningLines.length * 5) + 10;

    // Afternoon
    checkPageBreak(30);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(44, 62, 80);
    doc.text('Afternoon', 25, yPosition);
    yPosition += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    const afternoonLines = doc.splitTextToSize(`• ${(day.afternoon || 'Check Into Your Hotel.\nVisit Marina Bay Sands Sky Park (2-3 Hours).\nOptional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.').replace(/\n/g, '\n• ')}`, pageWidth - 45);
    doc.text(afternoonLines, 30, yPosition);
    yPosition += (afternoonLines.length * 5) + 10;

    // Evening
    checkPageBreak(30);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(44, 62, 80);
    doc.text('Evening', 25, yPosition);
    yPosition += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    const eveningLines = doc.splitTextToSize(`• ${day.evening || 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)'}`, pageWidth - 45);
    doc.text(eveningLines, 30, yPosition);
    yPosition += (eveningLines.length * 5) + 20;

    // Separator for next day
    if (index < (tourData.days || []).length - 1) {
      doc.setDrawColor(200, 200, 200);
      doc.line(20, yPosition, pageWidth - 20, yPosition);
      yPosition += 15;
    }
  });

  // Add footer to first page
  addFooter();

  // Second Page for Additional Sections
  doc.addPage();
  currentPage = 2;
  yPosition = 20;

  // Activity Table
  doc.setFontSize(16);
  doc.setTextColor(44, 62, 80);
  doc.setFont('helvetica', 'bold');
  doc.text('Activity Table', 20, yPosition);
  yPosition += 15;

  // Activity table header
  const actHeaders = ['City', 'Activity', 'Type', 'Time required'];
  const actWidths = [35, 75, 40, 30];
  let xPosition = 20;

  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.setFillColor(44, 62, 80);
  
  // Draw header background
  actHeaders.forEach((header, index) => {
    doc.rect(xPosition, yPosition, actWidths[index], 8, 'F');
    doc.text(header, xPosition + 3, yPosition + 5);
    xPosition += actWidths[index];
  });

  yPosition += 10;

  // Activity rows
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(9);
  (tourData.activities || []).forEach((activity, index) => {
    checkPageBreak(10);
    xPosition = 20;
    
    // Alternate row colors
    if (index % 2 === 0) {
      doc.setFillColor(248, 249, 250);
      doc.rect(xPosition, yPosition - 2, pageWidth - 40, 10, 'F');
    }

    const rowData = [
      activity.city || 'Singapore',
      activity.activity || 'Marina Bay Sands Visit',
      activity.type || 'Sightseeing',
      activity.time || '3-4 Hours'
    ];

    rowData.forEach((data, index) => {
      doc.text(data, xPosition + 3, yPosition + 5);
      xPosition += actWidths[index];
    });
    yPosition += 10;
  });

  yPosition += 20;

  // Payment Plan
  checkPageBreak(50);
  doc.setFontSize(16);
  doc.setTextColor(44, 62, 80);
  doc.setFont('helvetica', 'bold');
  doc.text('Payment Plan', 20, yPosition);
  yPosition += 15;

  // Payment plan background
  doc.setFillColor(248, 249, 250);
  doc.rect(20, yPosition, pageWidth - 40, 80, 'F');

  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  
  // Helper function to safely display currency
  const formatCurrency = (amount) => {
    // Replace Indian Rupee symbol with "INR" to avoid encoding issues
    if (typeof amount === 'string' && amount.includes('₹')) {
      return amount.replace('₹', 'INR ');
    }
    return amount || 'INR 50,000';
  };

  // Total Amount
  doc.setFont('helvetica', 'bold');
  doc.text('Total Amount:', 25, yPosition + 10);
  doc.setFont('helvetica', 'normal');
  doc.text(formatCurrency(tourData.paymentPlan?.totalAmount), 70, yPosition + 10);
  
  // TCS
  doc.setFont('helvetica', 'bold');
  doc.text('TCS:', 25, yPosition + 20);
  doc.setFont('helvetica', 'normal');
  doc.text(tourData.paymentPlan?.tcs || 'Included', 70, yPosition + 20);
  
  // Net Amount
  doc.setFont('helvetica', 'bold');
  doc.text('Net Amount:', 25, yPosition + 30);
  doc.setFont('helvetica', 'normal');
  doc.text(formatCurrency(tourData.paymentPlan?.netAmount), 70, yPosition + 30);
  
  yPosition += 40;

  // Installments
  doc.setFont('helvetica', 'bold');
  doc.text('Installments:', 25, yPosition);
  yPosition += 8;
  
  (tourData.paymentPlan?.installments || []).forEach((installment, index) => {
    checkPageBreak(10);
    doc.setFont('helvetica', 'normal');
    const installmentText = `${index + 1}. ${formatCurrency(installment.amount)} - Due: ${installment.due || 'Dec 2024'} (${installment.description || 'First Payment'})`;
    doc.text(installmentText, 30, yPosition);
    yPosition += 7;
  });

  yPosition += 15;

  // Visa Details
  checkPageBreak(40);
  doc.setFontSize(16);
  doc.setTextColor(44, 62, 80);
  doc.setFont('helvetica', 'bold');
  doc.text('Visa Details', 20, yPosition);
  yPosition += 15;

  // Visa details background
  doc.setFillColor(248, 249, 250);
  doc.rect(20, yPosition, pageWidth - 40, 30, 'F');

  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Visa Type:', 25, yPosition + 10);
  doc.setFont('helvetica', 'normal');
  doc.text(tourData.visa?.type || 'Tourist Visa', 60, yPosition + 10);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Validity:', 25, yPosition + 20);
  doc.setFont('helvetica', 'normal');
  doc.text(tourData.visa?.validity || '6 Months', 60, yPosition + 20);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Processing Time:', 120, yPosition + 10);
  doc.setFont('helvetica', 'normal');
  doc.text(tourData.visa?.processingTime || '7-10 Working Days', 160, yPosition + 10);

  // Add footer to second page
  addFooter();

  // Save PDF
  doc.save(`${(tourData.title || 'itinerary').replace(/\s+/g, '_')}.pdf`);
};