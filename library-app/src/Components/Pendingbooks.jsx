import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Pendingbooks = () => {
  const [pendingbooks, setPendingbooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch from backend (adjust URL accordingly)
    fetch('http://localhost:6401/api/pendingBooks')
      .then(res => res.json())
      .then(data => setPendingbooks(Array.isArray(data) ? data : []))
      .catch(err => console.error("Error fetching pending books:", err));
  }, []);



//   const handleReturn = (purchaseid) => {
//   fetch(`http://localhost:6401/api/returnbook/${purchaseid}`, {
//     method: 'DELETE',
//   })
//   .then(res => {
//     if (res.ok) {
//       setPendingbooks(prev => prev.filter(pb => pb.purchaseid !== purchaseid));
//     } else {
//       alert("Failed to return book");
//     }
//   })
//   .catch(err => alert("Error: " + err.message));
// };


  return (
    <div className='rent'>
      <div className='rent-nav'>
        <h2 onClick={() => navigate(-1)}>Back</h2>
      </div>

      <div className='book-cnt'>
        {pendingbooks.map(pbook => (
          <div key={pbook.purchaseid} className="card rent-book-card">
            <div>
              <img src={pbook.book_image} alt={pbook.book_title} />
            </div>
            <div className='rent-id'>
              <h2>PurchaseId: {pbook.purchaseid}</h2>
            </div>
            <div className='rent-det'>
              <p>BookId: {pbook.book_id}</p>
              <p>BookName: {pbook.book_title}</p>
              <p>UserId: {pbook.userid}</p>
              <p>UserName: {pbook.username}</p>
            </div>
            {/* <div>
              <h2 className='rent-id' onClick={() => handleReturn(pbook.purchaseid)}>Return</h2>
            </div> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pendingbooks;
