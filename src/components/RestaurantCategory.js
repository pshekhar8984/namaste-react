import React from "react";
import ItemList from "./ItemList";
import { CDN_URL } from "../utils/constant";
import { useState } from "react";

const RestaurantCategory = ({data}) =>{
        const [showIndex,setShowIndex] = useState(false)
    const handleChange = () => {
        setShowIndex(!showIndex)
    }
    return (
   <div>
     <div className="cat">
            <div className="category" onClick={handleChange}>
            <span>{data.title} ({data.itemCards.length})</span>
            <span className="category1">⬇️</span> 
            </div>
            { showIndex && <ItemList key={data.categoryId} items={data.itemCards} />}
    </div>
   </div>
    )
}

export default RestaurantCategory;