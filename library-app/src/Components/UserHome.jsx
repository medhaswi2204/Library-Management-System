import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, data } from 'react-router-dom';
import "../CSS/Home.css";

const UserHome = () => {
  const [pendingbooks, setPendingbooks] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Geting username and userid from location state
  const username = location.state?.username;
  // const userid = location.state?.userid;

    // const location = useLocation();
    // const username = location.state?.username;

  const handleLogout = () => {
    navigate("/login");
  };

  // const handleChange = () => {
  //   navigate("/availablebooks");
  // };

  const handleChange = () => {
  navigate("/availablebooks", { state: { username } });
};


  useEffect(() => {
    if (username) {
      fetch(`http://localhost:6401/api/pendingBooks/user/${username}`)
        .then(res => res.json())
        .then(data => {
          console.log("pending books data:", data);
          const arr = Array.isArray(data)
            ? data
            : Array.isArray(data.content)
              ? data.content
              : [];
          setPendingbooks(arr);
        })
        .catch(err => console.error("Error fetching pending books:", err));
    }
  }, [username]);


  const handleReturn = (purchaseid) => {
  fetch(`http://localhost:6401/api/returnbook/${purchaseid}`, {
    method: 'DELETE',
  })
  .then(res => {
    if (res.ok) {
      setPendingbooks(prev => prev.filter(pb => pb.purchaseid !== purchaseid));
    } else {
      alert("Failed to return book");
    }
  })
  .catch(err => alert("Error: " + err.message));
};

  // useEffect(() => { 
  //     fetch(`http://localhost:6401/api/pendingBooks/user/${username}`)
  //       .then(res => {
  //         if (!res.ok) {
  //           throw new Error("Server Error: " + res.status);
  //         }
  //         return res.json();
  //       })
  //       .then(data => setBooks(Array.isArray(data) ? data : []))
  //       .catch(err => console.error("Error Fetching Books", err));
  //   }, [username]);


  const handleHistory = (username) => {
    navigate(`/history/${username}`, { state: { username } })
  }

  // const handleUserDetails = () => {
  //   navigate("/userdetails")
  // }

  const handleUserDetails = () => {
      navigate("/userdetails", { state: { username } })
  }

  return (
    <div id='bgcnt'>
      <nav>
        <ol id='list'>
          <li onClick={handleChange}>Available Books</li>
          <li onClick={handleUserDetails}>{username}</li>
          <li onClick={() => handleHistory(username)}>Borrowing History</li>
          <li onClick={handleLogout}>
            Logout
          </li>
        </ol>
      </nav>
      <h1 className='h'>Welcome to Our Library...! @{username}</h1>
      <h2 className='h'>Your Pending Books..</h2>
      {/* <h1>{username}</h1> */}
      

      <div className='book-cnt'>
          {pendingbooks.map(pbook => (
            // console.log("Rendering book card:", pbook);
              <div key={pbook.purchaseid} className="card rent-user-card">
                <div>
                  <img src={pbook.book_image} alt={pbook.book_title} />
                </div>
                <div className='rent-id'>
                  <h2>PurchaseId: {pbook.purchaseid}</h2>
                </div>
                <div className='rent-det'>
                  <p>BookId: {pbook.book_id}</p>
                  <p>BookName: {pbook.book_title}</p>
                </div>
                <div>
                    <h2 className='rent-id' onClick={() => handleReturn(pbook.purchaseid)}>Return</h2>
                </div>
              </div>
            )
          )}
        </div>
    </div>
  );
};

export default UserHome;
