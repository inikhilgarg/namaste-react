import RestuarantCard from "./RestuarantCard";
import { restuarantData } from "../utils/mockData";
import { useEffect, useState } from "react";

const Body = () => {
  const [restuarants, setRestuarants] = useState([]);
  const [filteredRestuarant, setFilteredRestuarant] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const handleTopRatedRestuarant = () => {
    const filteredRestuarant = restuarants.filter(
      (res) => res?.info?.avgRating >= 4.5
    );
    setRestuarants(filteredRestuarant);
  };

  const handleSearch = ()=>{
    console.log("filteredRestuarant:", filteredRestuarant);
    const filteredRes = filteredRestuarant.filter((res)=>{
        const name = res?.info?.name?.toLowerCase();
        return name?.includes(search.toLowerCase());
    })
    setRestuarants(filteredRes);
  }

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.4031289&lng=77.2726212&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );
      const json = await data.json();
      setRestuarants(
        json.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants
      );
      setFilteredRestuarant(
        json.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants
      );
    } catch (err) {
      console.error("🚀 ~ fetchData ~ err:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="">
      {loading ? (
        <div className="res-container">
            <div className="container"></div>
            <div className="container"></div>
            <div className="container"></div>
            <div className="container"></div>
            <div className="container"></div>
            <div className="container"></div>
          </div>
      ) : (
        <>
          <input type="text" placeholder="Search restaurants..." name="search" value={search} onChange={(e) => setSearch(e.target.value)} /><button onClick={handleSearch}>Search</button>
          <button className="top-rated" onClick={handleTopRatedRestuarant}>
            Top Rated Restuarants
          </button>
          <div className="res-container">
            {restuarants?.map((restuarant) => (
              <RestuarantCard key={restuarant.info.id} resData={restuarant} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Body;
