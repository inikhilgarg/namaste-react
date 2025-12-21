import RestuarantCard from "./RestuarantCard";
import { restuarantData } from "../utils/mockData";
import { useState } from "react";


const Body = ()=>{
    const [restuarants, setRestuarants] = useState(restuarantData.restaurants);
    const handleTopRatedRestuarant = ()=>{
        const filteredRestuarant = restuarants.filter((res)=>res?.info?.avgRating>=4);
        setRestuarants(filteredRestuarant);
    }
    return (
        <div className=''>
            <h1>Search</h1>
            <button className="top-rated" onClick={handleTopRatedRestuarant}>Top Rated Restuarants</button>
            <div className='res-container'>
                {restuarants?.map((restuarant)=> <RestuarantCard key={restuarant.info.id} resData={restuarant}/>)}
            </div>
        </div>
    )
}

export default Body;