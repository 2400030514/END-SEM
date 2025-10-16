// src/UserCard.jsx
import React from 'react';

function UserCard({ name, age, bio }) {

  const cardStyle = {
    border: '1px solid #1d0606ff',
    borderRadius: '8px',
    margin: '16px',
    width: '300px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#ffffff',
    overflow: 'hidden' 
  };

  const headerStyle = {
    backgroundColor: '#007bff', 
    color: '#ffffff',          
    padding: '20px',
  };

  const bodyStyle = {
    padding: '20px',
  };

  const nameStyle = {
    fontSize: '1.5em',
    fontWeight: 'bold',
    margin: '0 0 5px 0'
    
  };

  const ageStyle = {
    fontSize: '1em',
    color: '#d1eaff', 
    fontStyle: 'italic',
    margin: 0 
  };

  const bioStyle = {
    fontSize: '1em',
    color: '#555',
    lineHeight: '1.4'
  };

  return (
    <div style={cardStyle}>
      
      <div style={headerStyle}>
        <h3 style={nameStyle}>{name}</h3>
        <p style={ageStyle}>Age: {age}</p>
      </div>

      
      <div style={bodyStyle}>
        <p style={bioStyle}>{bio}</p>
      </div>

    </div>
  );
}

export default UserCard;