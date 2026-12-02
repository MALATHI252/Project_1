import "./Dashboard.css";
import{useLocation, useNavigate} from "react-router-dom";
function Dashboard(){
   const navigate=useNavigate();
   const location=useLocation();
   const username=location.state?.username;
   const profileImage=location.state?.profile_image;
   const handleLogout=()=>{
                navigate('/')
            }
    return(
        <div className="dashboard-container">
            <div className="dashboard-card">
            <h1>Welcome to Dashboard!</h1>
            <h2>Welcome,{username}!</h2>
            {profileImage ?(<img src={profileImage}alt="profile"width="150" height="150"
            style={{borderRadius:"50%",objectFit:"cover"}}
            onError={() => console.log("Image URL failed:", profileImage)}/>):(
                <p>Profile image URL not received!</p>
            )}
            <button onClick={handleLogout}>Logout</button>
           
</div>
        </div>
    );
}
export default Dashboard;