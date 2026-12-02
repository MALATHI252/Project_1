import './Login.css';
import {Link,useNavigate} from 'react-router-dom';
import { useState } from 'react';
function Register(){
    const[username,setUsername]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[confirmPassword,setConfirmPassword]=useState('');
    const[error,setError]=useState("");
    const [profileImage,setProfileImage] = useState(null);
    const navigate=useNavigate();

    async function handleSubmit(e){
        e.preventDefault();
        setError("");
        if (password!== confirmPassword){
            alert("Passwords do not match!!");
            return;
        }
     
        try{
            const formData = new FormData();

           formData.append('username', username);
           formData.append('email', email);
           formData.append('password', password);
           formData.append('profile_image', profileImage);
            const response=await fetch('http://127.0.0.1:8000/api/register/',{
                method:'POST',
              
                body:formData
                
            });
            const data=await response.json();
            if(response.ok){
                alert('Registration successful');
                   setUsername("");
                   setEmail("");
                   setPassword("");
                   setConfirmPassword("");
                   setProfileImage(null);
                navigate("/");
            }
            else{
                setError(
                    data.username?.[0]||
                    data.email?.[0]||
                    data.password?.[0]||
                    data.detail ||
                "Registration failed"
                );
            }
        }catch{
            setError("Unable to connect the server");
        }

        }
        
    return(
        <div className="login-container">
        <h2>LOGIN</h2>
        <form onSubmit={handleSubmit}>
            <div className="form-group">
            <label>Username:</label>
            <input type="text" placeholder="Enter the username" required
            value={username} onChange={(e)=>setUsername(e.target.value)}/>
               </div>
               <div className="form-group"><label>Email:</label>
               <input type="email" placeholder="Enter the email"required
               value={email}onChange={(e)=>setEmail(e.target.value)}/>
               </div>
               <div className="form-group">
                <label>Password:</label>
                <input type="password" placeholder="Enter the password"required minLength={6}
                value={password}onChange={(e)=>setPassword(e.target.value)}/>
               </div>
               <div className="form-group">
                <label>Confirm Password:</label>
                <input type="password" placeholder="Enter the confirm password"
                required value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)
                
                }/>
               </div>
               <div className="form-group"><label>Profile Image:</label>
              <input type="file" accept="image/*" required onChange={(e) => setProfileImage(e.target.files[0])} />
               </div>
               {error && <p style={{color:'red'}}>{error}</p>}
               <button type="submit">Register</button>
        </form>
        <p>Already have an account?<Link to='/'>Login</Link></p>

         
        </div>
    )
}
export default Register;