import React from "react";

const Shimmer = () => {
    return (
    <div>
         <div className="filter-search">
            <div className="search">
         <input  className="search-bar" type="text" placeholder="Search for restaurant, cuisine or a dish"/>
        <button className="btn">Search</button>
       </div>
       <div className="filter">
       <button className="filter-btn"  
        >Top Rated Restaurants</button>
       </div>
         </div>
    <div className="shimmer">
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>
        <div className="shimmer-card"></div>

    </div>
    </div>)
}

export default Shimmer;