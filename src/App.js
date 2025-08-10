import React from 'react'; 
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';


import CardComponent from './CardComponent';

function App() {
  return (
    <div className="App bg-gradient-primary">
     <h2 style={{ color: '#006d77' }}>
        {"Welcome to our online store!"}
      </h2>
      <CardComponent />
      <h2 style={{ marginTop: '20px' }}>
        {"Hello, there!"}
      </h2>
    </div>
  );
}

export default App;



