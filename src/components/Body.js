import { Link } from "react-router";
import RestuarantCard from "./RestuarantCard";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";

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
      const data = await fetch(BASE_URL + "listRestaurants");
      const json = await data.json();
      setRestuarants(
        json.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants
      );
      setFilteredRestuarant(
        json.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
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
              <Link to={`/restuarant/${restuarant.info.id}`} key={restuarant.info.id}>
                <RestuarantCard resData={restuarant} />
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Body;
