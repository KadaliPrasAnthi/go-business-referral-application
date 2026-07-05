import {Navigate} from "react-router-dom"
import Cookies from 'js-cookie'
const ProtectedRoute=({children})=>{
    //const navigate = useNavigate()
   const token=Cookies.get('jwt_token')
    console.log(' Token:', token)
    if(token===undefined){
        return <Navigate to="/login"/>
    }
    return children

}
export default ProtectedRoute