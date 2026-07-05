import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import './index.css';
const Login=()=>{
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [message,setMessage]=useState('');
    const [showErr,setShowErr]=useState(false);
    const navigate=useNavigate();
    const onSuccess=(token)=>{
        console.log("onSuccess called");
        //setShowErr(false);
        Cookies.set('jwt_token',token);
        //const tok=Cookies.get('jwt_token');
        //console.log(Cookies.get('jwt_token'));
        navigate("/");
        console.log("navigated to home page");
    }
    const onFailure=(data)=>{
        console.log("onFailure called");
        setShowErr(true);
        setMessage(data.message);
    }
    const handlesubmitForm=async (e)=>{
        e.preventDefault();
        console.log("form submitted");
        //console.log(email,password);
        const url="https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin";
        const payload={email,password};
        const options={
            method:"POST",
            body:JSON.stringify(payload),
    };
    const response=await fetch(url,options);
    const data=await response.json();
    console.log(data);
    if(data.success){
        onSuccess(data.data.token);
    }
    else{
        onFailure(data.data);
    }
}
    const onChangeEmail=(e)=>{
        setEmail(e.target.value);
    }
    const onChangePassword=(e)=>{
        setPassword(e.target.value);
    }
    
    return(
        <div className="login-container">
            <form className='login-form' onSubmit={handlesubmitForm}>
                <h2>Go Business</h2>
                <label htmlFor='email'>Email</label>
                
                <input id="email" type="email" placeholder='you@example.com' required onChange={onChangeEmail}/>
               <br/>
                <label htmlFor="password">Password</label>
                
                <input id="password" type="password" placeholder='...........' required onChange={onChangePassword}/>
                <br/>
                <button type='submit'>Sign In</button>
               {showErr && <p>{message}</p>}
            </form>
        </div>
    )
}
export default Login;