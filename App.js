import React, { useState } from 'react';

function App() {
  const [time, setTime] = useState('');

  const fetchTime = async () => {
    const response = await fetch('http://localhost:3000/time');
    const text = await response.text();
    setTime(text);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Hello World API Interface</h1>
      <button onClick={fetchTime}>Show Current Time</button>
      {time && <p>{time}</p>}
    </div>
  );
}

export default App;