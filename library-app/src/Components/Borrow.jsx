import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import "../CSS/History.css"

const Borrow = () => {

    const { username } = useParams();
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

    useEffect(() => {
        fetch(`http://localhost:6401/api/borrowingHistory`)
          .then(res => res.json())
          .then(data => setHistory(data))
          .catch(err => console.error("Failed to fetch borrowing history:", err));
      });
  return (
    <div>
    <div className='body'>
        <div className='hisnav'>
                <ol>
                    <li onClick={() => navigate(-1)}>Back</li>
                </ol>
        </div>
        <h1>Borrowing History</h1>
        <div className='hiscnt'>
        {history.length === 0 ? <p>No borrowing history found.</p> :
          history.map(item => (
            <div className='hisbook' key={item.historyid}>
                <div>
                    <img src={item.book_image} alt={item.book_title} />
                </div>
                <div>
                    <h2>HistoryId: {item.historyid}</h2>
                </div>
                <div>
                    <p>UserId: {item.userid}</p>
                    <p>UserName: {item.username}</p>
                    <p>BookName: {item.book_title}</p>
                    <p>Status: {item.status}</p>
                    
                </div>
            </div>
        ))};
        </div>
    </div>
   </div>
  )
}

export default Borrow