import React from "react"
import RestaurantCard, {withPromotedLabel} from "./RestaurantCard"
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {

    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [searchText, setSearchText] = useState("");
   
    useEffect(() =>{
            fetchData();
    },[])

    const fetchData = async () => {
      const data = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING")
      const json = await data.json();
     
      //Optional Chaining
      setListOfRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
      setFilteredRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    //Conditional Rendering
    // if(listOfRestaurants.length === 0){
    //     return <Shimmer/>
    // }

    const onlineStatus = useOnlineStatus()
    if(onlineStatus === false){
      return (
        <h2>
          Looks like you are offline, please check your internet connection!!!
        </h2>
      )
    }

    const RestaurantCardPromoted = withPromotedLabel(RestaurantCard)

    return listOfRestaurants.length === 0 ? (
    <Shimmer/>
    ) : (
    <div className="body">
       <div className="filter-search">
        <div className="search">
         <input  className="search-bar" type="text" 
         value={searchText} onChange={(e) =>  setSearchText(e.target.value)}
         placeholder="Search for restaurant, cuisine or a dish"/>
        <button  className="btn" onClick={() => {
        const filteredData = listOfRestaurants.filter((res) =>
        res.info.name.toLowerCase().includes(searchText.toLocaleLowerCase()))
        setFilteredRestaurants(filteredData);
        }}>Search</button>
       </div>
       <div className="filter">
       <button className="filter-btn" onClick={ () => 
       setFilteredRestaurants(listOfRestaurants.filter(restaurant => restaurant.info.avgRating>4.4)) }
        >Top Rated Restaurants</button>
       </div>
       </div>
       <div className="restaurant-list">   
       {filteredRestaurants.map((restaurant) => 
       <Link key={restaurant.info.id} to={"/restaurants/" + restaurant.info.id}>
        {restaurant.info.promoted ?  (<RestaurantCardPromoted info={restaurant.info}/>) : (<RestaurantCard  info={restaurant.info}/>) }
        </Link>)}
       </div>
    </div>)
}

export default Body;