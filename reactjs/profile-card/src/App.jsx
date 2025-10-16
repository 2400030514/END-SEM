// src/App.jsx
import UserCard from './UserCard.jsx';

function App() {
  const appStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    minHeight: '100vh',
    backgroundColor: '#f4f4f4'
  };

  return (
    <div style={appStyle}>
      <UserCard 
        name="Jane Doe" 
        age={28} 
        bio="A passionate graphic designer and front-end developer from New York." 
      />
      <UserCard 
        name="John Smith" 
        age={34} 
        bio="Backend engineer specializing in Python and cloud infrastructure. Enjoys hiking." 
      />
      <UserCard 
        name="Alex Johnson" 
        age={22} 
        bio="Computer Science student and aspiring data scientist." 
      />
      <UserCard 
        name="Nunna Hasini" 
        age={18} 
        bio="Computer Science student and programmer." 
      />
    </div>
  );
}

export default App;