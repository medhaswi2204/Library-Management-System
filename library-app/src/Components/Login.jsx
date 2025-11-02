import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import "../CSS/Login.css"
import Home from './AdminHome'

const Login = () => {

    let [username, setUsername] = useState("");
    let [role, setRole] = useState("");
    let [userpassword, setUserpassword] = useState("");
    const [errormsg, setErrormsg] = useState("");

    const navigate = useNavigate();
    
    const handleCreateUser =() => {
    navigate("/createuser")
  }

    const handleLogin = async (event) => {
        event.preventDefault();

        // navigate('/home')

        try {
            const response = await fetch('http://localhost:6401/login',{
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({username, userpassword})
            });

            if (response.ok){
                setErrormsg('');
                const data = await response.json();
                if(data.role === 'admin'){
                    navigate('/adminhome', { state: { userid: data.userid, username: data.username } });
                } else if(data.role === 'user'){
                    navigate('/userhome', { state: { userid: data.userid, username: data.username } });
                } else {
                    navigate('/error')
                }
            } else{
                setErrormsg("Invalid Credential");
            } 
        }catch (error){
            setErrormsg("Server cannot be reached")
        }
    };


  return (
    <div className='background'>
        <div className='outer_container'>
            <h1>Login Form</h1>
            <div className='inner_container'>
                <div className='formcard'>
                    <form onSubmit={handleLogin}>
                        <table>
                            <tr>
                                <td>UserName: </td>
                                <td><input type='text' id='username' value={username} onChange={(e) => setUsername(e.target.value)} required /></td>
                            </tr>
                            <tr></tr> <br />
                            <tr>
                                <td>Password: </td>
                                <td><input type='password' id="userpassword" value={userpassword} onChange={(e) => setUserpassword(e.target.value) } required /></td>
                            </tr>
                            <tr></tr> <br />

                            <tr><td colSpan={2}><button type='submit'>Login</button></td></tr>
                            {/* <tr><td colSpan={2}><button> <link to={"/Home"}> login</link></button></td></tr> */}

                            <tr>
                                <td colSpan={2}>{errormsg && <div style={{color: "red"}}>{errormsg}</div>}</td>
                            </tr>
                        </table>

                    </form>

                    <h2 className='h' onClick={handleCreateUser}>Create a New User</h2>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login