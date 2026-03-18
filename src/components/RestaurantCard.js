import React from "react"
import {CDN_URL}  from "../utils/constant"


const RestaurantCard = (props) => {

    const {name, cuisines, avgRating, costForTwo,cloudinaryImageId} = props.info

    return (<div className="card">
        <img className="card-logo" src={CDN_URL + cloudinaryImageId}
        alt="Name"/>
        <h3>{name}</h3>
        <h5>{cuisines.join(", ")}</h5>
        <h5>{avgRating} stars</h5>
        <h5>{costForTwo}</h5>
    </div>)
}

export const withPromotedLabel = (RestaurantCard) => {
    return (props) => {
        return(
            <div>
                <label>Promoted</label>
                <RestaurantCard { ...props}/>
            </div>
        )
    }
}

export default RestaurantCard;