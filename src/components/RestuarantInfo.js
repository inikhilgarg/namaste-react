import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { BASE_URL } from "../utils/constants.js";
import { get } from "lodash";


const RestuarantInfo = ()=>{
    const {id} = useParams();
    const [resInfo, setResInfo] = useState([]);
    const [loading, setLoading ] = useState(false);
    const {name='', costForTwo='', cuisines=[]} = get(resInfo, '[2].card.card.info', '') || {};
    const cards = get(resInfo, '[4].groupedCard.cardGroupMap.REGULAR.cards', []) || []
    useEffect(()=>{
        const fetchResInfo = async ()=>{
            setLoading(true);
            try {
                const data = await fetch(BASE_URL + 'listRestaurantMenu/' + id);
                const json = await data.json();
                setResInfo(json.data?.cards);
                console.log("🚀 ~ fetchResInfo ~ res:", json);
            }
            catch (err){
                console.log("🚀 ~ fetchResInfo ~ err:", err);
            }
            finally{
                setLoading(false); 
            }
        }
        fetchResInfo();
    },[])

    const MENU_TYPE="type.googleapis.com/swiggy.presentation.food.v2.ItemCategory";
    const categories=cards.filter(c => c.card?.card?.["@type"] === MENU_TYPE);
    return (
        <div>
            <h1>{name}</h1>
            <p>{costForTwo}</p>
            <p>{cuisines.join(', ')}</p>
            <h3>Menu:</h3>
            <ul>
            {categories.map((item)=>(
               item?.card?.card?.itemCards?.map((e,ind)=><li key={`${e?.card?.info?.id}-${ind}`}>{e?.card?.info?.name}</li>)
            ))}
            </ul>
        </div>
    )
}

export default RestuarantInfo;