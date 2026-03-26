// // src/components/FeedbackForm.jsx
// import React, { useState } from 'react';
// import './FeedbackForm.css';

// const FeedbackForm = () => {
//   // State for form data
//   const [formData, setFormData] = useState({
//     name: '',
//     employeeId: '',
//     feedback: ''
//   });
  
//   // State for submitted data (stores what was submitted)
//   const [submittedData, setSubmittedData] = useState(null);
  
//   // State for submission status
//   const [isSubmitted, setIsSubmitted] = useState(false);
  
//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value
//     });
//   };
  
//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Check if all fields are filled
//     if (formData.name && formData.employeeId && formData.feedback) {
//       // Save the submitted data
//       setSubmittedData({
//         name: formData.name,
//         employeeId: formData.employeeId,
//         feedback: formData.feedback
//       });
      
//       // Clear the form fields
//       setFormData({
//         name: '',
//         employeeId: '',
//         feedback: ''
//       });
      
//       // Show success message
//       setIsSubmitted(true);
//     } else {
//       alert('Please fill all fields');
//     }
//   };
  
//   // Handle reset
//   const handleReset = () => {
//     setFormData({
//       name: '',
//       employeeId: '',
//       feedback: ''
//     });
//     setSubmittedData(null);
//     setIsSubmitted(false);
//   };
  
//   return (
//     <div className="container">
//       <div className="form-wrapper">
//         <h2>📝 Employee Feedback Form</h2>
//         <p className="subtitle">We value your feedback!</p>
        
//         {/* Feedback Form - Now fields are empty after submission */}
//         <form onSubmit={handleSubmit}>
//           {/* Name Field */}
//           <div className="form-group">
//             <label>Full Name:</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               placeholder="Enter your full name"
//               required
//             />
//           </div>
          
//           {/* Employee ID Field */}
//           <div className="form-group">
//             <label>Employee ID:</label>
//             <input
//               type="text"
//               name="employeeId"
//               value={formData.employeeId}
//               onChange={handleChange}
//               placeholder="Enter your employee ID"
//               required
//             />
//           </div>
          
//           {/* Feedback Field */}
//           <div className="form-group">
//             <label>Feedback:</label>
//             <textarea
//               name="feedback"
//               value={formData.feedback}
//               onChange={handleChange}
//               placeholder="Please share your feedback..."
//               rows="5"
//               required
//             ></textarea>
//           </div>
          
//           {/* Buttons */}
//           <div className="button-group">
//             <button type="submit" className="submit-btn">
//               Submit Feedback
//             </button>
//             <button type="button" onClick={handleReset} className="reset-btn">
//               Reset Form
//             </button>
//           </div>
//         </form>
        
//         {/* Show Success Message and Submitted Data ONLY after submission */}
//         {isSubmitted && submittedData && (
//           <div className="success-section">
//             {/* Success Message */}
//             <div className="success-message">
//               <span className="success-icon">✅</span>
//               The form is submitted successfully!
//             </div>
            
//             {/* Submitted Data Display */}
//             <div className="submitted-data">
//               <h3>📋 Submitted Feedback:</h3>
//               <div className="data-card">
//                 <div className="data-row">
//                   <div className="data-label">Name:</div>
//                   <div className="data-value">{submittedData.name}</div>
//                 </div>
//                 <div className="data-row">
//                   <div className="data-label">Employee ID:</div>
//                   <div className="data-value">{submittedData.employeeId}</div>
//                 </div>
//                 <div className="data-row">
//                   <div className="data-label">Feedback:</div>
//                   <div className="data-value feedback-text">{submittedData.feedback}</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FeedbackForm;


// src/components/FeedbackForm.jsx
import React, { useState } from 'react';
import './FeedbackForm.css';

const FeedbackForm = () => {
  // State for form data
  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    feedback: ''
  });
  
  // State for submitted data
  const [submittedData, setSubmittedData] = useState(null);
  
  // State to track if form is submitted
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.name && formData.employeeId && formData.feedback) {
      // Save the submitted data
      setSubmittedData({
        name: formData.name,
        employeeId: formData.employeeId,
        feedback: formData.feedback
      });
      
      // Mark as submitted (this will hide the form and show success message)
      setIsSubmitted(true);
    } else {
      alert('Please fill all fields');
    }
  };
  
  // Handle reset - go back to form
  const handleReset = () => {
    setFormData({
      name: '',
      employeeId: '',
      feedback: ''
    });
    setSubmittedData(null);
    setIsSubmitted(false);
  };
  
  return (
    <div className="container">
      <div className="form-wrapper">
        <h2>📝 Employee Feedback Form</h2>
        <p className="subtitle">We value your feedback!</p>
        
        {/* Show Form OR Success Message - NOT both */}
        {!isSubmitted ? (
          // FORM - Show only when not submitted
          <form onSubmit={handleSubmit}>
            {/* Name Field */}
            <div className="form-group">
              <label>Full Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>
            
            {/* Employee ID Field */}
            <div className="form-group">
              <label>Employee ID:</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                placeholder="Enter your employee ID"
                required
              />
            </div>
            
            {/* Feedback Field */}
            <div className="form-group">
              <label>Feedback:</label>
              <textarea
                name="feedback"
                value={formData.feedback}
                onChange={handleChange}
                placeholder="Please share your feedback..."
                rows="5"
                required
              ></textarea>
            </div>
            
            {/* Buttons */}
            <div className="button-group">
              <button type="submit" className="submit-btn">
                Submit Feedback
              </button>
              <button type="button" onClick={handleReset} className="reset-btn">
                Reset Form
              </button>
            </div>
          </form>
        ) : (
          // SUCCESS MESSAGE - Show only after submission
          <div className="success-container">
            <div className="success-message-large">
              <div className="success-icon-large">✅</div>
              <h3>The form is submitted successfully!</h3>
              <button onClick={handleReset} className="submit-another-btn">
                Submit Another Feedback
              </button>
            </div>
            
            {/* Submitted Data */}
            {submittedData && (
              <div className="submitted-data">
                <h3>📋 Submitted Feedback:</h3>
                <div className="data-card">
                  <div className="data-row">
                    <div className="data-label">Name:</div>
                    <div className="data-value">{submittedData.name}</div>
                  </div>
                  <div className="data-row">
                    <div className="data-label">Employee ID:</div>
                    <div className="data-value">{submittedData.employeeId}</div>
                  </div>
                  <div className="data-row">
                    <div className="data-label">Feedback:</div>
                    <div className="data-value feedback-text">{submittedData.feedback}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackForm;