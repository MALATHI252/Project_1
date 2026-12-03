import './Login.css';
import { useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
function Login() {
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const[error,setError]=useState("");
    const navigate=useNavigate();
    function validateForm(){
        if (username.trim()===""&& password.trim()===""){
            setError("Please enter the username and password")
        return false;}
        if (username.trim()===""){
            setError("username is required")
        return false;}
        if(password.trim()===""){
            setError("password is required")
            return false;}
        if (password.length<6){
            setError(
                "password must contain atleast 6 characters"
            )
            return false;

        }
        return true;

    }
  
  
    async function handleLogin(e){
        e.preventDefault();
        setError("");
        if(!validateForm()){
            return;}
       
        try{
            const response=await fetch('http://127.0.0.1:8000/api/login/',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({
                    username:username,
                    password:password
                })
            });
            const data=await response.json();
            if(response.ok){
                setUsername("");
                 setPassword("");
                 setError("");
                 navigate("/dashboard",{
                    state: {
                     username: data.data.username,
                     profile_image:data.data.profile_image
        }
                 });
                 }
            else{
        setError(data.message||'Invalid username or password');
    }}catch{
        setError("Unable to connect to server");
    }
 }
    return (
        <div className="login-container">
            <h2>LOGIN</h2>
            <form onSubmit={handleLogin}autoComplete='off'>
                <div className="form-group">
                    <label>Username:</label>
                    <input type="text" placeholder="Enter the username"  autoComplete='off'value={username}onChange={(e)=>setUsername(e.target.value)}/>
                </div>
                <div className='form-group'>
                    <label>Password:</label>
                    <input type="password" placeholder="Enter the password" autoComplete='off'value={password}onChange={(e)=>setPassword(e.target.value)}
                   />
                </div>
                {error && <p style={{color:'red'}}>{error}</p>}
                <button type="submit">Login</button>
                </form>
                <p> Don't have an account?
                    <Link to="/Register">Register</Link>
                </p> 
        </div>
    );
}

export default Login;