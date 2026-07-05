import {useEffect,useState} from 'react'
import {useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import { TailSpin } from 'react-loader-spinner'
import './index.css'

const OverviewMetric=({details})=>{
    const {value,label}=details
    return(
        <li className='metric-item'>
             <p>{value}</p>
            <p>{label}</p>
           
        </li>
    )
}

const Home=()=>{
    const apiStatusConstants = {
     initial: "INITIAL",
     inProgress: "IN_PROGRESS",
     success: "SUCCESS",
     failure: "FAILURE"
    }

    const [apiStatus,setApiStatus]=useState(apiStatusConstants.initial)
    const [metrics,setMetrics]=useState([])
    const [referral,setReferral]=useState({})
    const [serviceSummary,setServiceSummary]=useState({})
    const [referrals,setReferrals]=useState([])
    const [searchInput,setSearchInput]=useState('')
    const [sortBy,setSortBy]=useState('newest')
    
    const navigate = useNavigate()
    //const token=Cookies.get('jwt_token')
    const onClickLogout=()=>{
        Cookies.remove('jwt_token')
        navigate('/login')
    }
    
   
    
    useEffect(()=>{
        const token=Cookies.get('jwt_token')
        console.log(token)
        if(token===undefined){
            navigate('/login')
        }
        const url=`https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?search=${searchInput}&sortBy=${sortBy}`;
        const options={
             method:'GET',
            headers:{
                Authorization:`Bearer ${token}`,
               
            }
        }
        console.log('step1')
        const getReferrelData=async()=>{
            setApiStatus(apiStatusConstants.inProgress)
            const response2=await fetch(url,options);
            const data=await response2.json()
            //console.log(data)
            if(data.success){
                //console.log('success')
                const formattedmetrics=data.data.metrics.map(metric=>({
                    id:metric.id,
                    value:metric.value,
                    kind:metric.kind,
                    label:metric.label
                }))
                //console.log(formattedmetrics)
                
                const formattedReferrel={
                    link:data.data.referral.link,
                    code:data.data.referral.code,
                }
                //console.log(formattedReferrel)

                const formattedserviceSummary={
                    activeReferrals:data.data.serviceSummary.activeReferrals,
                    service:data.data.serviceSummary.service,
                    totalRefEarnings:data.data.serviceSummary.totalRefEarnings,
                    yourReferrals:data.data.serviceSummary.yourReferrals,
                }
                //console.log(formattedserviceSummary)

                const formattedReferrals=data.data.referrals.map(each=>({
                    id:each.id,
                    date:each.date,
                    name:each.name,
                    profit:each.profit,
                    serviceName:each.serviceName,
                }))
                console.log(formattedReferrals)
                setMetrics(formattedmetrics)
                setReferral(formattedReferrel)
                setServiceSummary(formattedserviceSummary)
                setReferrals(formattedReferrals)
                setApiStatus(apiStatusConstants.success)
            }
            else{
                console.log('failure')
                setApiStatus(apiStatusConstants.failure)
            }
            //console.log(apiStatus)
        }
        getReferrelData();
         
    },[searchInput,sortBy])

     const onChangesearchInput=(e)=>{
        console.log(e.target.value)
        setSearchInput(e.target.value)
        
    }

    const onChangesortBy=(e)=>{
        setSortBy(e.target.value)
        
    }
    
    const onClickRefferal=(id)=>{
        console.log(id)
       
        navigate(`/referral/${id}`)
    }

    const apiSuccessView=()=>{
        return(
            <div>
                {/*overview section */}
                <section className='overview-section'>
                    <h1>Overview</h1>
                    <ul className='metrics-ul-container'>
                        {metrics.map(each=>(
                             <OverviewMetric key={each.id} details={each} />
                           )
                        )}
                    </ul>
                </section>
                {/*service summary section */}
                <section className='service-summary-section'>
                    <h1>Service Summary</h1>
                    <ul className='service-summary-container'>
                        <li className='service-summary-item'>
                            <p>SERVICE</p>
                            <p>{serviceSummary.service}</p>
                        </li>
                        <li className='service-summary-item'>
                            <p>YOUR REFERRALS</p>
                            <p>{serviceSummary.yourReferrals}</p>
                        </li>
                        <li className='service-summary-item'>
                            <p>ACTIVE REFERRALS</p>
                            <p>{serviceSummary.activeReferrals}</p>
                        </li>
                        <li className='service-summary-item'>
                            <p>TOTAL REFERRAL EARNINGS</p>
                            <p>{serviceSummary.totalRefEarnings}</p>
                        </li>
                    </ul>
                </section>
                {/*refer friends and earn more */}
                <section className='refer-friends-section'>
                    <h1>Refer Friends and Earn More</h1>
                    <ul className='refer-friends-container'>
                        <li>
                            <p>YOUR REFERRAL LINK</p>
                            <p className='refer-friends-item'>{referral.link}</p>
                        </li>
                        <li>
                            <p>YOUR REFERRAL CODE</p>
                            <p className='refer-friends-item'>{referral.code}</p>
                        </li>
                    </ul>
                    
                </section>
                {/*all referrals section */}
                <section className='all-referrals-section'>
                    <h1>All Referrals</h1>
                    <ul className='search-sort-container'>
                        <li>
                             <label htmlFor='search-input' className='search-label'>Search</label>
                        <input onChange={onChangesearchInput} type="search" id="search-input" placeholder='Name of service...' className='search-input'/>
                        </li>
                       <li>
                            <label htmlFor='sort-select' className='sort-label'>Sort by date</label>
                        <select onChange={onChangesortBy} id="sort-select" className='sort-select'>
                        <option value="newest">Newest first</option>
                        <option value="oldest">Oldest first</option>
                        </select>
                       </li>
                        
                    </ul>
                    
                    <ul className='all-referrals-container'>
                        <li className='all-referrals-header'>
                            <p>NAME</p>
                            <p>SERVICE</p>
                            <p>DATE</p>
                            <p>PROFIT</p>
                        </li>
                        {referrals.map(each=>(
                            <li key={each.id} className='all-referrals-item' onClick={()=>onClickRefferal(each.id)}>
                                <p>{each.name}</p>
                                <p>{each.serviceName}</p>
                                <p>{each.date}</p>
                                <p>{each.profit}</p>
                            </li>
                        ))}
                    </ul>   
                </section>
                
            </div>
        )
    }
    const apiFailureView=()=>{
        return(
            <div>
                <h1>API call failed</h1>
            </div>
        )
    }
    const apiInProgressView=()=>{
        return(
            <div className="products-loader-container">
                <TailSpin type="ThreeDots" color="#0b69ff" height="50" width="50" />
            </div>
        )
    }
    const renderreferreldata=()=>{
        switch(apiStatus){
            case apiStatusConstants.success:
                return apiSuccessView()
            case apiStatusConstants.failure:
                return apiFailureView()
            case apiStatusConstants.inProgress:
                return apiInProgressView()
            default:
                return null
        }
    }
    
    return(
        <div className="home-wrapper">
            <nav className='navbar'>
                <div className='website-logo' aria-label='Go to dashboard home' onClick={() => navigate('/')}>Go Business</div>
                <button className='try-for-free-button'>Try for free</button>
                <button className='logout-button' onClick={onClickLogout}>Log out</button>
            </nav>
            <div className='dashboard'>
                <div>
                    <h1>Referral Dashboard</h1>
                    <p>Track your referrals, earnings,and partner activity in one <br/>place.</p>
                </div>
                {renderreferreldata()}
            </div>
            <footer className='footer'>
                <div className='website-logo' aria-label='Go to dashboard home' onClick={() => navigate('/')}>Go Business</div>
                <ul className='footer-tabs-container'>
                        <li>About</li>
                        <li>Contact</li>
                        <li>Privacy</li>
                        <li>Terms</li>
                </ul>
                <p>© 2024 Go Business. Inc</p>
            </footer>
        </div>
    )
}
export default Home;