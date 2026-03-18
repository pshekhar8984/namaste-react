import React, { useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
    const {resId} = useParams()
    const [showIndex,setShowIndex] = useState(null)
    const resInfo = useRestaurantMenu(resId)
  
    const dummy = "Dummy Data"
        if(resInfo === null) return <Shimmer/>

     const {name,cuisines,costForTwoMessage} = resInfo.cards[2].card.card.info
     const {itemCards} = resInfo.cards[5].groupedCard.cardGroupMap.REGULAR.cards[1].card.card

     const categories = resInfo?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR.cards?.filter(
        (c) =>
        c.card?.card?.["@type"] ===
         "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
     )
     
    return (
        <div>
           <h2 className="name">{name}</h2>
            <p className="cost">{cuisines.join(", ")} - {costForTwoMessage}</p>
           <p></p>
           <h3 className="name"> Menu🤤🤤</h3>
           {categories.map((category, index) => 
           <RestaurantCategory 
           key={category.card.card.title} 
           data={category?.card?.card}
           showItems = {index === showIndex ? true : false}
           setShowIndex = {() => setShowIndex(index)}
           />)}
        </div>
    )
}

export default RestaurantMenu;