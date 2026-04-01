import RestaurantCard from "./RestaurantCard";
import { useState } from "react";
import resList from "../utils/mockData";

const Body = () => {

    const [ searchText, setsearchText ] = useState("");
    const [ listofRes, setlistofRes ] = useState( resList );
    const [ filterRes, setfilterRes ] = useState(resList);

    return (
        <div className="body">

            <div className="navbar">

                <div className="search-container">

                    <input className="search-loc" type="text" placeholder="Enter city">
                    </input>

                    <input className="search-res" type="text" placeholder="Search Dishes, Restaurants and more....."
                        value = {searchText} 
                        onChange = { (e) => {
                            setsearchText(e.target.value);
                        }}
                    >
                    </input>

                    <button 
                        className="btn"
                        onClick = { () => {

                            const filtered = listofRes.filter( (res) => {
                                return res.info.name.toLowerCase().includes( searchText.toLowerCase() );
                            });

                            setfilterRes(filtered);
                        }}
                    >
                    Search
                    </button>

                
                </div>

                <div className="filter-container">

                    <button 
                    className="filter-btn"

                    onClick = { () => {
                        setfilterRes( listofRes.filter( (res) => 
                        res.info.avgRating > 4.5
                        ));
                    }}
                    >
                        Filter
                    </button>

                    <button 
                    className="reset-btn"

                    onClick = { () => {
                        setfilterRes( listofRes );
                    }}
                    >
                        Reset
                    </button>

                </div>


            </div>
            
            <div className="res-container">
                {
                    filterRes.map( res => (
                        <RestaurantCard key = {res.info.id} resData = {res} /> 
                    ))
                }                        
            </div>

        </div>
    );
};

export default Body;