import IMAGE_SRC from "../utils/constants";

const RestuarantCard = ({resData})=>{
    const {name, avgRating, areaName, cuisines, cloudinaryImageId, costForTwo} = resData.info;
    return (
        <div className='restaurant-card'>
            <img src={`${IMAGE_SRC}${cloudinaryImageId}`} />
            <div>
                <h1>{name}</h1>
                <p>{cuisines.join(', ')}</p>
                {avgRating && <p>{avgRating} rating</p>}
                <p>{areaName}</p>
                <p>{costForTwo}</p>
            </div>
        </div>
    )
}

export default RestuarantCard;