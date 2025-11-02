
import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import "../CSS/Home.css"

const AdminHome = () => {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  const location = useLocation();
  const username = location.state?.username;
  const [searchQuery, setSearchQuery] = useState('');
   const [filteredBooks, setFilteredBooks] = useState([]);


  const handleLogout = () => {
    navigate("/login")
  }

  // useEffect(() => { 
  //   fetch('http://localhost:6401/api/book')
  //     .then(res => {
  //       if (!res.ok) {
  //         throw new Error("Server Error: " + res.status);
  //       }
  //       return res.json();
  //     })
  //     .then(data => setBooks(Array.isArray(data) ? data : []))
  //     .catch(err => console.error("Error Fetching Books", err));
  // }, []);

  useEffect(() => {
      fetch('http://localhost:6401/api/book')
        .then(res => {
          if (!res.ok) {
            throw new Error("Server Error: " + res.status);
          }
          return res.json();
        })
        .then(data => {
          const arr = Array.isArray(data) ? data : [];
          setBooks(arr);
          setFilteredBooks(arr);
        })
        .catch(err => console.error("Error Fetching Books", err));
    }, []);

  const handleCreate = () => {
    navigate("/createbook")
  }

  // const handleCreateUser =() => {
  //   navigate("/createuser")
  // }

  const handlePending = () => {
    navigate("/pendingbooks")
  }

  // const handleRent = (bookId) => {
  //   navigate(`/rentbook/${bookId}`);
  // }


  const handleUsersPage = () => {
    navigate("/userspage")
  }

  const handleDelete = (bookId) => {
    // fetch(`http://localhost:6401/api/book/${bookId}`,
    fetch('http://localhost:6401/api/rentbook?userid=${userid}&bookid=${bookId}',
 {
      method: 'DELETE',
    })
    .then(res => {
      if(res.ok) {
        setBooks(prev => prev.filter(book => book.bookId !== bookId));
      } else {
        alert("Failed to delete");
      }
    })
    .catch(err => alert("Error: " + err.message));
  };


  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredBooks(books);
      return;
    }
    const q = searchQuery.toLowerCase();
    setFilteredBooks(
      books.filter(book =>
        book.bookName.toLowerCase().includes(q) ||
        book.bookAuthor.toLowerCase().includes(q)
      )
    );
  };

  const handleBorrow = () => {
    navigate("/borrow")
  }


  const handleUserDetails = () => {
      navigate("/userdetails", { state: { username } })
  }

    // const handleUserDetails = () => {
    //   navigate("/userdetails")
    // }

  return (
    <>
      <div id='bgcnt'>
        <nav>
          <ol id='list'>
            <li onClick={handlePending}>Pending Books</li>
            <li onClick={handleBorrow}>BorrowHistory</li>
            <li onClick={handleUsersPage}>Users</li>
            <li onClick={handleUserDetails}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
                <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/>
              </svg>
              {username}
            </li>
            <li onClick={handleLogout}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-arrow-right" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"/>
                <path fillRule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"/>
              </svg>
              Logout
            </li>
          </ol>
        </nav>
        <h1 className='h'>Welcome to Our Library...!  @{username}</h1>
        <div className='cnt1'>
          <h2 className='h' onClick={handleCreate}>Add a New Book to the WebSite</h2>
        </div>

        {/* Search Box */}
        <div className='searchbar'>
          <div className='searchbutton'>
            <input
              className='inputsearch'
              type="text"
              placeholder="Search by book name"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSearch(); }}
            />
            <button onClick={handleSearch} className='btnsearch'>Search</button>
          </div>
        </div>

        {/* Book cards */}
        <div className='cardcnt'>
          {filteredBooks.map(book => (
            <div className='card' key={book.bookId}>
              <div>
                <img src={book.bookImage} alt={book.bookName}/>
              </div>
              <div className='title'>
                <h2>{book.bookName}</h2>
              </div>
              <div className='details'>
                <p>BookId: {book.bookId}</p>
                <p>Author: {book.bookAuthor}</p>
                <p>Genre: {book.bookGenre}</p>
                <p>Available: {book.availableBooks}</p>
              </div>
              <div className='button'>
                {/* <h3 onClick={() => handleRent(book.bookId)}>Rent</h3> */}
                <h3 onClick={() => handleDelete(book.bookId)}>Delete</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default AdminHome
