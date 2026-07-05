import {useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'
const Navbar=()=>{
    const navigate=useNavigate()
    const onClickLogout=()=>{
            Cookies.remove('jwt_token')
            navigate('/login')
        }
        
    return (<nav className='navbar'>
                <div className='website-logo' aria-label='Go to dashboard home' onClick={() => navigate('/')}>Go Business</div>
                <button className='try-for-free-button'>Try for free</button>
                <button className='logout-button' onClick={onClickLogout}>Log out</button>
            </nav>)
}
export default Navbar