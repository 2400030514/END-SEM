import React, { useState } from 'react';

const BirthdayReminder = () => {
  // Sample student data (array of objects)
  const [students] = useState([
    { name: 'Alice', birthday: new Date('2000-05-15') }, // May 15
    { name: 'Bob', birthday: new Date('1995-12-25') },   // December 25
    { name: 'Charlie', birthday: new Date('1998-05-15') } // Another May 15
  ]);

  // Function to check for today's birthdays
  const checkBirthdays = () => {
    const today = new Date();
    const todayMonth = today.getMonth(); // 0-based (0=Jan, 11=Dec)
    const todayDay = today.getDate();
    
    let found = false;
    students.forEach(student => {
      const birthMonth = student.birthday.getMonth();
      const birthDay = student.birthday.getDate();
      
      if (birthMonth === todayMonth && birthDay === todayDay) {
        alert(`🎉 Happy Birthday, ${student.name}!`);
        found = true;
      }
    });
    
    if (!found) {
      alert('No birthdays today.');
    }
  };

  return (
    <div style={{
      maxWidth: '600px',
      margin: '20px auto',
      padding: '20px',
      background: 'linear-gradient(to bottom, #87CEEB, #FFD700)', // Sky blue to gold gradient
      borderRadius: '15px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      fontFamily: 'Arial, sans-serif',
      color: '#333'
    }}>
      <h2 style={{
        textAlign: 'center',
        color: '#1E90FF', // Dodger blue
        marginBottom: '10px'
      }}>
        🎂 Student Birthday Reminder 🎂
      </h2>
      <p style={{
        textAlign: 'center',
        color: '#FF6347', // Tomato red
        fontSize: '16px'
      }}>
        Click the button to check for birthdays happening today.
      </p>
      
      {/* Display student list */}
      <h3 style={{
        color: '#32CD32', // Lime green
        borderBottom: '2px solid #FFD700', // Gold underline
        paddingBottom: '5px'
      }}>
        Student List
      </h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {students.map((student, index) => (
          <li key={index} style={{
            backgroundColor: index % 2 === 0 ? '#FFB6C1' : '#DDA0DD', // Pink and plum alternating
            margin: '10px 0',
            padding: '15px',
            borderRadius: '10px',
            border: '2px solid #FF69B4', // Hot pink border
            color: '#4B0082', // Indigo text
            fontWeight: 'bold'
          }}>
            {student.name} - Birthday: {student.birthday.toDateString()}
          </li>
        ))}
      </ul>
      
      <button 
        onClick={checkBirthdays} 
        style={{
          display: 'block',
          margin: '20px auto',
          padding: '15px 30px',
          backgroundColor: '#32CD32', // Lime green
          color: 'white',
          border: 'none',
          borderRadius: '25px',
          fontSize: '18px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
          transition: 'background-color 0.3s'
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = '#228B22'} // Darker green on hover
        onMouseOut={(e) => e.target.style.backgroundColor = '#32CD32'}
      >
        Check Today's Birthdays
      </button>
    </div>
  );
};

export default BirthdayReminder;
