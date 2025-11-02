import React from 'react'
import { useEffect, useState } from 'react';
import "../CSS/Users.css"
import { useNavigate } from 'react-router-dom';


const Users = () => {
    
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();


      useEffect(() => { fetch('http://localhost:6401/users')
        .then(res => {
            if (!res.ok) {
                throw new Error("Server Error: " + res.status);
            }
            return res.json();
        })
        .then(data => setUsers(Array.isArray(data) ? data : []))
        .catch(err => console.error("Error Fetching Books", err));
}, []);

    const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:6401/users/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setUsers(prevUsers => prevUsers.filter(user => user.userid !== id));
      } else {
        console.error('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };


  return (
    <div className='bg-cnt'>
        <nav>
              <ol id='list color'>    
                <li onClick={() => navigate(-1)}>Back</li>
              </ol>
          </nav>
        <div className='users'>
            {users.map(user => (
          <div className='usercard' key={user.userid}>
            <div className='usertitle'>
              <h2>{user.username}</h2>
            </div>
            <div className='userdetails'>
              <p>UserId: {user.userid}</p>
              <p>Email: {user.emailid}</p>
              <p>Role: {user.role}</p>
              <p>password: {user.userpassword}</p>
            </div>
            <div className='delete'>
              <h3 onClick={() => handleDelete(user.userid)}>Delete</h3>
            </div>
          </div>
        ))}
        </div>
    </div>
  )
}

export default Users


