import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { get } from "lodash";
import useRestuarantMenu from "../utils/useRestuarantMenu";


const RestuarantInfo = ()=>{
    const {id} = useParams();
    console.log("🚀 ~ RestuarantInfo ~ id:", id)
    const {loading, resMenu} = useRestuarantMenu(id);
    console.log("🚀 ~ RestuarantInfo ~ resMenu:", resMenu)
    const {name='', costForTwo='', cuisines=[]} = get(resMenu, '[2].card.card.info', '') || {};
    const cards = get(resMenu, '[4].groupedCard.cardGroupMap.REGULAR.cards', []) || []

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