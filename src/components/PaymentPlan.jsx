import React from 'react';

const PaymentPlan = ({ paymentPlan, onUpdate }) => {
  const updateField = (field, value) => {
    onUpdate({
      ...paymentPlan,
      [field]: value
    });
  };

  const updateInstallment = (index, field, value) => {
    const newInstallments = [...paymentPlan.installments];
    newInstallments[index] = {
      ...newInstallments[index],
      [field]: value
    };
    onUpdate({
      ...paymentPlan,
      installments: newInstallments
    });
  };

  const addInstallment = () => {
    onUpdate({
      ...paymentPlan,
      installments: [
        ...paymentPlan.installments,
        { due: '', amount: '', description: '' }
      ]
    });
  };

  const removeInstallment = (index) => {
    const newInstallments = paymentPlan.installments.filter((_, i) => i !== index);
    onUpdate({
      ...paymentPlan,
      installments: newInstallments
    });
  };

  return (
    <div className="form-section">
      <h2>Payment Plan</h2>
      
      <div className="payment-grid">
        <div className="payment-summary">
          <div className="form-group">
            <label>Total Amount</label>
            <input 
              type="text" 
              value={paymentPlan.totalAmount || ''}
              onChange={(e) => updateField('totalAmount', e.target.value)}
              placeholder="₹ 50,000"
            />
          </div>
          
          <div className="form-group">
            <label>TCS</label>
            <input 
              type="text" 
              value={paymentPlan.tcs || ''}
              onChange={(e) => updateField('tcs', e.target.value)}
              placeholder="Included"
            />
          </div>
          
          <div className="form-group">
            <label>Net Amount</label>
            <input 
              type="text" 
              value={paymentPlan.netAmount || ''}
              onChange={(e) => updateField('netAmount', e.target.value)}
              placeholder="₹ 50,000"
            />
          </div>
        </div>
        
        <div className="installments-section">
          <div className="section-header">
            <h3>Installments</h3>
            <button className="add-btn" onClick={addInstallment}>+ Add</button>
          </div>
          
          {paymentPlan.installments.map((installment, index) => (
            <div key={index} className="installment-item">
              <div className="form-grid">
                <div className="form-group">
                  <label>Due Date</label>
                  <input 
                    type="text" 
                    value={installment.due}
                    onChange={(e) => updateInstallment(index, 'due', e.target.value)}
                    placeholder="Dec 2024"
                  />
                </div>
                
                <div className="form-group">
                  <label>Amount</label>
                  <input 
                    type="text" 
                    value={installment.amount}
                    onChange={(e) => updateInstallment(index, 'amount', e.target.value)}
                    placeholder="₹ 15,000"
                  />
                </div>
                
                <div className="form-group">
                  <label>Description</label>
                  <input 
                    type="text" 
                    value={installment.description}
                    onChange={(e) => updateInstallment(index, 'description', e.target.value)}
                    placeholder="First Payment"
                  />
                </div>
              </div>
              <button 
                className="remove-btn"
                onClick={() => removeInstallment(index)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentPlan;