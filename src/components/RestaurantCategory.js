import React from "react";
import ItemList from "./ItemList";

const RestaurantCategory = ({data,showItems, setShowIndex}) =>{
    const handleChange = () => {
        setShowIndex()
    }
    return (
   <div>
     <div className="cat">
            <div className="category" onClick={handleChange}>
            <span>{data.title} ({data.itemCards.length})</span>
            <span className="category1">⬇️</span> 
            </div>
            { showItems && <ItemList key={data.categoryId} items={data.itemCards}/>}
    </div>
   </div>
    )
}

export default RestaurantCategory;