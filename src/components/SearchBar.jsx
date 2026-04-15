import { useState } from "react";

const SearchBar = () => {

    const [inputValue, setInputValue] = useState("");

    const handelTyping = (event) => {
        setInputValue(event.target.value);
    }


   return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Search Bar Exercise</h2>
      <input
        type="text"
        placeholder="Type search terms here..."
        onChange={handelTyping} 
        style={{
          padding: '10px',
          width: '250px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '2px solid #3498db'
        }}
      />

      <div style={{ marginTop: '30px' }}>
        <label style={{ fontSize: '14px', color: '#666' }}>UPPERCASE PREVIEW:</label>
        
        <h1 style={{ color: '#2c3e50' }}>
          {inputValue.toUpperCase() || "Waiting for input..."}
        </h1>
      </div>
    </div>
  );
};

export default SearchBar;