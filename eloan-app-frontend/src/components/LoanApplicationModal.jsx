import React, { useState, useEffect } from 'react';
import api from '../api';

function LoanApplicationModal({ loan, isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userData, setUserData] = useState(null);
  const [bankData, setBankData] = useState({
    account_holder_name: '',
    account_number: '',
    ifsc_code: '',
    amount_required: '',
  });

  // Fetch user data when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1); // Reset to step 1 every time it opens
      setError('');
      setLoading(true);
      
      const fetchUserProfile = async () => {
        try {
          const res = await api.get('/users/profile');
          setUserData(res.data);
        } catch (err) {
          setError('Failed to fetch user data.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      
      fetchUserProfile();
    }
  }, [isOpen]);

  const handleChange = (e) => {
    setBankData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // --- NEW VALIDATION BLOCK ---
    const requestedAmount = parseFloat(bankData.amount_required);
    const maxAmount = parseFloat(loan.max_amount);

    if (!requestedAmount || requestedAmount <= 0) {
      setError('Please enter a valid loan amount.');
      setLoading(false);
      return;
    }

    if (requestedAmount > maxAmount) {
      setError(`The requested amount (₹${requestedAmount.toLocaleString()}) cannot be greater than the maximum allowed amount of ₹${maxAmount.toLocaleString()}.`);
      setLoading(false); // Stop loading
      return; // Stop the submission
    }
    // --- END OF VALIDATION ---

    try {
      const applicationData = {
        ...bankData,
        loan_id: loan.id,
      };
      await api.post('/applications/apply', applicationData);
      
      // Success
      setStep(3); // Show a success step
    } catch (err) {
      setError(err.response?.data?.message || 'Application failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setBankData({ account_holder_name: '', account_number: '', ifsc_code: '', amount_required: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      {/* Modal Content */}
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-xl font-semibold text-dark-slate">
            Apply for: {loan.loan_name}
          </h3>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* We show the error just above the inputs in Step 2 */}
          {error && step === 2 && <p className="text-red-600 text-center mb-4">{error}</p>}
          
          {loading && step !== 3 && <p>Loading user data...</p>}
          {error && step === 1 && <p className="text-red-600 text-center">{error}</p>}
          
          {/* Step 1: Verify Details */}
          {!loading && step === 1 && userData && (
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Step 1: Verify Your Details</h4>
              <p className="text-sm text-gray-600">Please confirm your details before proceeding.</p>
              <div className="space-y-2 rounded-md border p-4">
                <p><strong>Name:</strong> {userData.name}</p>
                <p><strong>Email:</strong> {userData.email}</p>
                <p><strong>Phone:</strong> {userData.phone}</p>
                <p><strong>Aadhar:</strong> {userData.aadhar}</p>
                <p><strong>PAN:</strong> {userData.pan}</p>
              </div>
              <button
                onClick={() => {
                  setError(''); // Clear any old errors
                  setStep(2);
                }}
                className="w-full bg-primary-green text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-green-dark transition-colors"
              >
                Next
              </button>
            </div>
          )}

          {/* Step 2: Account & Amount */}
          {!loading && step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h4 className="font-semibold text-lg">Step 2: Bank & Loan Details</h4>
              <div>
                <label htmlFor="amount_required" className="block text-sm font-semibold text-gray-700 mb-1">
                  Amount Required (Max: ₹{Number(loan.max_amount).toLocaleString()})
                </label>
                <input type="number" id="amount_required" value={bankData.amount_required} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"/>
              </div>
              <div>
                <label htmlFor="account_holder_name" className="block text-sm font-semibold text-gray-700 mb-1">Account Holder Name</label>
                <input type="text" id="account_holder_name" value={bankData.account_holder_name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"/>
              </div>
              <div>
                <label htmlFor="account_number" className="block text-sm font-semibold text-gray-700 mb-1">Account Number</label>
                <input type="text" id="account_number" value={bankData.account_number} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"/>
              </div>
              <div>
                <label htmlFor="ifsc_code" className="block text-sm font-semibold text-gray-700 mb-1">IFSC Code</label>
                <input type="text" id="ifsc_code" value={bankData.ifsc_code} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"/>
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/2 bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading} // Disable button while submitting
                  className="w-1/2 bg-primary-green text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-green-dark transition-colors disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Apply Now'}
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <div className="text-center space-y-4">
              <h4 className="font-semibold text-lg text-primary-green">Application Submitted!</h4>
              <p>Your application for the {loan.loan_name} has been received. We will review it and get back to you soon.</p>
              <button
                onClick={handleClose}
                className="w-full bg-primary-green text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-green-dark transition-colors"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoanApplicationModal;