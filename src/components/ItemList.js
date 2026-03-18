import React from "react";
import { CDN_URL } from "../utils/constant";
const ItemList = ({items}) => {
    return (
    <div>
        {items.map((item) =>  (  
        <div className="item" key={item.card.info.id}>
        <div>
         <span>{item.card.info.name}</span>
         <span> ₹ {item.card.info.price/100
          ? item.card.info.price/100 
          : item.card.info.defaultPrice/100}</span>
      </div>
        <div className="grid">
             <p className="itemCard">{item.card.info.description}</p>
             <img className="img" src={CDN_URL + item.card.info.imageId} />
        </div>
      </div>
      ))}
    </div>
)}

export default ItemList;