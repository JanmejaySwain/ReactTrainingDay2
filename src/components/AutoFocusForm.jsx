import React, { useRef, useEffect } from 'react';

const AutoFocusForm = () => {
  const firstNameRef = useRef(null);

  useEffect(() => {
    if (firstNameRef.current) {
      firstNameRef.current.focus();
    }
  }, []); 

  return (
    <div style={{ padding: '30px', maxWidth: '300px', margin: '0 auto' }}>
      <h3>Sign Up</h3>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div>
          <label>First Name:</label><br />
          <input 
            ref={firstNameRef} 
            type="text" 
            placeholder="Focuses on load..." 
            style={{ padding: '8px', width: '100%' }}
          />
        </div>

        <div>
          <label>Last Name:</label><br />
          <input 
            type="text" 
            placeholder="Last Name" 
            style={{ padding: '8px', width: '100%' }}
          />
        </div>

        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default AutoFocusForm;