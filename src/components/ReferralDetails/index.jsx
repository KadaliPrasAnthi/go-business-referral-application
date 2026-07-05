import { useEffect,useState } from "react"
import { useParams,useNavigate} from "react-router-dom"
import Cookies from 'js-cookie'
import Navbar from '../Navbar'
import './index.css'
const ReferralDeatils=()=>{
    const { id } = useParams()
    const[referralDetails,setReferralDetails]=useState({})
    const navigate = useNavigate()  
    useEffect(()=>{
        console.log("ReferralDetails component rendered with id:", id)
        const token=Cookies.get('jwt_token')
                console.log(' Token:', token)
                if(token===undefined){
                    navigate('/login')
                }
                const url=`https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`;
                const options={
                     method:'GET',
                    headers:{
                        Authorization:`Bearer ${token}`,
                       
                    }
                }

                const getDetaiils=async()=>{
                    const response=await fetch(url,options)
                    if(response.ok){
                        const data=await response.json()
                        console.log('Referral Details:')
                        console.log(data)

                        const referral = data.data.referrals[0]

                        const formattedData = {
                            id: referral.id,
                            name: referral.name,
                            servicename: referral.serviceName,
                            date: referral.date,
                            profit: referral.profit
                        }
                        console.log('formatteddata',formattedData)
                        setReferralDetails(formattedData)
                        console.log('referral details',referralDetails)
                    }
                }
                getDetaiils()       

                },[id])

    return(
       
        
        <div className="referrel-details-container">
            <Navbar/>
            <p onClick={() => navigate('/')}>Back to dashboard</p>
            <h1>Referral Details</h1>
            <p>Full information for this referral partner</p>
            <div className="referral-card">
                <h1>{referralDetails.name}</h1>
                <ul>
                    <li><p>REFERRAL ID</p>
                    <p>{referralDetails.id}</p></li>
                    <li><p>NAME</p>
                    <p>{referralDetails.name}</p></li>
                    <li><p>SERVICE NAME</p>
                    <p>{referralDetails.serviceName}</p></li>
                    <li><p>DATE</p>
                    <p>{referralDetails.date}</p></li>
                    <li><p>PROFIT</p>
                    <p>{referralDetails.profit}</p></li>
                    
                </ul>
            </div>
        
        </div>
    )
}

export default ReferralDeatils