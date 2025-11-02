// 

import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import "../CSS/Rent.css"
import { useLocation } from 'react-router-dom';

const RentBook = () => {
  const { bookId } = useParams(); // get bookId from route param
  const [userid, setUserId] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const username = location.state?.username; 

  const handleBack = () => {
    navigate("/userhome", { state: { username } })
  }

//   const handleBack = () => {
//   navigate("/availablebooks", { state: { username } });
// }


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // clear previous message

    try {
    const response = await fetch(`http://localhost:6401/api/rentbook?userid=${userid}&bookid=${bookId}`, {
         method: 'POST',
    });


      if (response.ok) {
        setMessage('Book rented successfully!');
      } else {
        const errorText = await response.text();
        setMessage("Error: Error in Renting");
      }
    } catch (error) {
      setMessage("Error: Error in Renting");
    }
  };

  return (
    <div className='rent'>

    <div className='rent-nav'>
        < h2 onClick={handleBack}>Back</h2>
    </div>
      <div className='rent-card'>
        <div className='rent-subnav'>
          <h2>Rent Book</h2>
      </div>
      <div>
        
      <form className='form'>
        <label>User ID:</label>
        <input
          type="number"
          value={userid}
          onChange={e => setUserId(e.target.value)}
          required
        />
      </form>
      <div className='rent-foot'>
        <h2 onClick={handleSubmit}>Confirm Rent</h2>
      </div>
      
      </div>
      <div className='msg'>
        {message && <p>{message}</p>}
      </div>
      </div>
    </div>
  );
};

export default RentBook;
