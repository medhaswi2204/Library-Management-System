import React from 'react'
import "../CSS/Create.css"
import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const CreateUser = () => {
  const navigate = useNavigate();
  const location = useLocation();

//  const handleBack = () => {
//   navigate("/adminhome")
//  }

 const handleLogin = () => {
  navigate("/login")
 }

 const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });

  // const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateUser = async () => {
    // Map form field names to database column names here:
    const mappedData = {
      username: formData.name,       // replace db_name_column with your MySQL column for Name
      emailid: formData.email,     
      userpassword: formData.password, 
      role: formData.role        
    };
     try {
      const response = await fetch('http://localhost:6401/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mappedData)
      });

      if (response.ok) {
        toast.success('User created successfully!');
        setFormData({ name: '', email: '', password: '', role: '' });
        navigate("/adminhome")
      } else {
        const errorData = await response.json();
        toast.error('Failed to create user: ' + (errorData.message || 'Unknown error'));
      }
    } catch (error) {
      toast.error('Error: ' + error.message);
    }
  }

  return (
    <div className='create'>
        <div className='createcard'>
            <nav className='nav'>
              <ol>
                <li onClick={handleLogin}>Back to Login</li>
              </ol>
            </nav>
            
            <table className='createtable'>
              <tr>
                <td>UserName: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td><input type='text' name='name' value={formData.name} onChange={handleChange} required /></td>
              </tr><br/>
              <tr>
                <td>EmailId: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td><input type="email"  name='email' value={formData.email} onChange={handleChange} required /></td>
              </tr><br/>
              <tr>
                <td>Password:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </td>
                <td><input type='password' name='password' value={formData.password} onChange={handleChange} required/></td>
              </tr> <br/>
              <tr>
                <td>Role: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td required>
                  <input type='radio' name="role" value="user" checked={formData.role === 'user'} onChange={handleChange}/>User  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  <input type='radio' name="role" value="admin" checked={formData.role === 'admin'} onChange={handleChange}/> Admin
                </td>
              </tr>
            </table>

            <div className='createbutton'>
              <h3 onClick={handleCreateUser}>Create User</h3>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    </div>
  )
}

export default CreateUser