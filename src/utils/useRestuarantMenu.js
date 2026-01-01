import { useEffect, useState } from "react";
import { BASE_URL } from "./constants";

const useRestuarantMenu = (id) =>{
    const [resMenu, setResMenu] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchMenu = async (id)=>{
        setLoading(true);
        try{
            const response = await fetch(BASE_URL + 'listRestaurantMenu/' + id);
            const data = await response.json();
            setResMenu(data.data?.cards);
        }
        catch(err){
            console.log("🚀 ~ fetchMenu ~ err:", err);
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        fetchMenu(id);
    },[])
    return {resMenu, loading};
}

export default useRestuarantMenu;