// import React from 'react'
// import { useNavigate } from 'react-router-dom';
// import { useLocation } from 'react-router-dom';
// import { useState } from 'react';
// import { useEffect } from 'react';


// const UserDetails = () => {
//     const [userDetails, setUserDetails] = useState([]);
//     // const [userDetails, setUserDetails] = useState(null);
//     const navigate = useNavigate();
//     const location = useLocation();
//     const username = location.state?.username



//   useEffect(() => {
//     if (username) {
//       fetch(`http://localhost:6401/users/username/${username}`)
//         .then(res => res.json())
//         .then(data => setUserDetails(data))
//         .catch(err => console.error("Error fetching User Details:", err));
//     }
//   }, [username]);

// //   if (!username) {
// //     return <p>No username specified.</p>;
// //   }

// //   if (!userDetails) {
// //     return <p>Loading user details...</p>;
// //   }


//   return (
//     <div className='rent'>

//     <div className='rent-nav'>
//         < h2 onClick={() => navigate(-1) }>Back</h2>
//     </div>

//     <div className='rent-card'>
//           <div key={userDetails.userid} >
//             <div className='rent-id'>
//               <h2>UserId: {userDetails.userid}</h2>
//             </div>
//             <div className='rent-det'>
//               <p>UserName: {userDetails.username}</p>
//               <p>EmailId: {userDetails.emailid}</p>
//               <p>Role: {userDetails.role}</p>
//               <p>UserPassword: {userDetails.password}</p>
//             </div>
//           </div>

//     </div>

//     </div>
//   );
// }

// export default UserDetails



import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const UserDetails = () => {
  const [userDetails, setUserDetails] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const username = location.state?.username;

  useEffect(() => {
    if (username) {
      fetch(`http://localhost:6401/users/username/${username}`)
        .then(res => res.json())
        .then(data => {
          console.log('Fetched user data:', data);  // Check shape here
          setUserDetails(data);
        })
        .catch(err => console.error("Error fetching User Details:", err));
    } else {
      console.warn('Username not found in location.state');
    }
  }, [username]);

  if (!username) {
    return <p>No username specified.</p>;
  }

  if (!userDetails) {
    return <p>Loading user details...</p>;
  }

  return (
    <div className='rent'>
      <div className='rent-nav'>
        <h2 style={{ cursor: 'pointer' }} onClick={() => navigate(-1)}>Back</h2>
      </div>
      <div className='det-card'>
        <div>
          <div className='rent-id'>
            <h2>UserId: {userDetails.userid || 'N/A'}</h2>
          </div>
          <div className='rent-det'>
            <p>UserName: {userDetails.username || 'N/A'}</p>
            <p>EmailId: {userDetails.emailid || 'N/A'}</p>
            <p>Role: {userDetails.role || 'N/A'}</p>
            <p>UserPassword: {userDetails.userpassword || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
