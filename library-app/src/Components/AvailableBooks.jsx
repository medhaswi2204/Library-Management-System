import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import "../CSS/Home.css"

const AvailableBooks = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const username = location.state?.username;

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
        setFilteredBooks(arr); // show all books by default
      })
      .catch(err => console.error("Error Fetching Books", err));
  }, []);

  const handleBack = () => {
    navigate("/userhome", { state: { username } });
  }

  const handleRent = (bookId) => {
    // navigate(`/rentbook/${bookId}`);
    navigate(`/rentbook/${bookId}`, { state: { username } });

  }


  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredBooks(books); // If nothing entered, show all books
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

  return (
    <>
      <div id='bgcnt'>
        <nav>
          <ol id='list'>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
                <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/>
              </svg>{username}
            </li>
            <li onClick={handleBack}>Back</li>
          </ol>
        </nav>
        <h1 className='h'>Welcome to Our Library...! @{username}</h1>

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

        {/* Render filteredBooks! Not books */}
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
                <p>Author: {book.bookAuthor}</p>
                <p>Genre: {book.bookGenre}</p>
                <p>Available: {book.availableBooks}</p>
              </div>
              <div className='button'>
                <h3 onClick={() => handleRent(book.bookId)}>Borrow</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default AvailableBooks
