import React from 'react'
import ReactDOM from 'react-dom/client'

// const heading = document.createElement('h1')
// heading.innerHTML = 'Hello World from Javascript'
// const root = document.getElementById('root')
// root.appendChild(heading)

// const heading = React.createElement('h1',{id:"heading"},'Hello World from React')

const structure = React.createElement('div',{id: 'parent'},
    [
        React.createElement('div',{id: 'child1', key: 'child1'},
            [
                React.createElement('h1',{key: 'child1-h1'},'I am a h1 tag'),
                React.createElement('h2',{key: 'child1-h2'},'I am a h2 tag'),
            ]
        ),
        React.createElement('div',{id: 'child2', key: 'child2'},
            [
                React.createElement('h1',{key: 'child2-h1'},'I am a h1 tag'),
                React.createElement('h2',{key: 'child2-h2'},'I am a h2 tag'),
            ]
        )
    ]
)

// JSX - Javascript XML => transpilled into React.createElement (JS object) by babel => render into HTML element
const jsxheading = <h1 id="heading" className='hello'>Hello World using Namaste React 🚀</h1>

const Header = ()=>{
    return (
        <div>
            <div className='header'>
                <img src='https://image.similarpng.com/file/similarpng/very-thumbnail/2021/07/Chef-restaurant-logo-illustrations-template-on-transparent-background-PNG.png'/>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}


const restuarantData = {
  "restaurants": [
    {
      "info": {
        "id": "85970",
        "name": "Domino's Pizza",
        "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/12/10/007b870e-2048-4d6b-ae6e-e5b9bcfeb906_85970.JPG",
        "locality": "G T Road",
        "areaName": "Palwal Locality",
        "costForTwo": "₹400 for two",
        "cuisines": ["Pizzas", "Italian", "Pastas", "Desserts"],
        "avgRating": 4.1,
        "parentId": "2456",
        "avgRatingString": "4.1",
        "totalRatingsString": "1.4K+",
        "sla": {
          "deliveryTime": 25,
          "lastMileTravel": 2.2,
          "serviceability": "SERVICEABLE",
          "slaString": "20-25 mins",
          "lastMileTravelString": "2.2 km",
          "iconType": "ICON_TYPE_EMPTY"
        },
        "availability": {
          "nextCloseTime": "2025-12-15 23:59:00",
          "opened": true
        }
      },
      "isOpen": true,
      "type": "F",
      "aggregatedDiscountInfoV3": {
        "header": "50% OFF"
      },
      "cta": {
        "link": "https://www.swiggy.com/city/palwal/dominos-pizza-g-t-road-palwal-locality-rest85970",
        "type": "WEBLINK"
      }
    },

    {
      "info": {
        "id": "192592",
        "name": "Sahil Fastfood & chaap corner",
        "cloudinaryImageId": "gpro3ffmfxjwrmukli1b",
        "locality": "New Colony Road",
        "areaName": "Palwal City",
        "costForTwo": "₹250 for two",
        "cuisines": ["South Indian", "Chinese", "Chaat", "Fast Food", "North Indian"],
        "avgRating": 4.0,
        "veg": true,
        "parentId": "174725",
        "avgRatingString": "4.0",
        "totalRatingsString": "1.0K+",
        "sla": {
          "deliveryTime": 23,
          "lastMileTravel": 1.5,
          "serviceability": "SERVICEABLE",
          "slaString": "20-25 mins",
          "lastMileTravelString": "1.5 km"
        },
        "availability": {
          "nextCloseTime": "2025-12-15 23:00:00",
          "opened": true
        }
      },
      "isOpen": true,
      "type": "F",
      "aggregatedDiscountInfoV3": {
        "header": "50% OFF"
      },
      "cta": {
        "link": "https://www.swiggy.com/city/palwal/sahil-fastfood-and-chaap-corner-new-colony-road-palwal-city-rest192592",
        "type": "WEBLINK"
      }
    },

    {
      "info": {
        "id": "192559",
        "name": "Sapna Hotel",
        "cloudinaryImageId": "uypqtoek9x1hbgiklzkv",
        "locality": "New Colony",
        "areaName": "Palwal City",
        "costForTwo": "₹200 for two",
        "cuisines": ["Chinese", "Indian", "Mughlai"],
        "avgRating": 4.3,
        "parentId": "177890",
        "avgRatingString": "4.3",
        "totalRatingsString": "3.9K+",
        "sla": {
          "deliveryTime": 20,
          "lastMileTravel": 1.7,
          "slaString": "20-25 mins"
        },
        "availability": {
          "nextCloseTime": "2025-12-15 23:50:00",
          "opened": true
        }
      },
      "isOpen": true,
      "type": "F",
      "aggregatedDiscountInfoV3": {
        "header": "50% OFF"
      },
      "cta": {
        "link": "https://www.swiggy.com/city/palwal/sapna-hotel-new-colony-palwal-city-rest192559",
        "type": "WEBLINK"
      }
    },

    {
      "info": {
        "id": "561024",
        "name": "Special Kathi Roll",
        "cloudinaryImageId": "iflcl0s7b7gugfwjtu1q",
        "locality": "New colony road",
        "areaName": "Palwal Locality",
        "costForTwo": "₹250 for two",
        "cuisines": ["Rolls", "Chinese", "Tandoor", "Momos", "Fast Food"],
        "avgRating": 3.6,
        "parentId": "337743",
        "avgRatingString": "3.6",
        "totalRatingsString": "626",
        "sla": {
          "deliveryTime": 26,
          "slaString": "25-30 mins"
        }
      },
      "isOpen": true,
      "type": "F",
      "aggregatedDiscountInfoV3": {
        "header": "₹150 OFF",
        "subHeader": "ABOVE ₹199",
        "discountTag": "FLAT DEAL"
      },
      "cta": {
        "link": "https://www.swiggy.com/city/palwal/special-kathi-roll-new-colony-road-palwal-locality-rest561024",
        "type": "WEBLINK"
      }
    },

    {
      "info": {
        "id": "561148",
        "name": "CKC Kitchen",
        "cloudinaryImageId": "syjwcnjyg06ndl5imele",
        "locality": "Hasanpur Palwal Road",
        "areaName": "Palwal Locality",
        "costForTwo": "₹250 for two",
        "cuisines": ["Rolls", "Chinese", "Tandoor", "Momos", "Fast Food"],
        "avgRating": 3.9,
        "parentId": "337856",
        "avgRatingString": "3.9",
        "totalRatingsString": "887",
        "sla": {
          "deliveryTime": 27,
          "slaString": "25-30 mins"
        }
      },
      "isOpen": true,
      "type": "F",
      "aggregatedDiscountInfoV3": {
        "header": "₹150 OFF",
        "subHeader": "ABOVE ₹199",
        "discountTag": "FLAT DEAL"
      },
      "cta": {
        "link": "https://www.swiggy.com/city/palwal/ckc-kitchen-hasanpur-road-palwal-locality-rest561148",
        "type": "WEBLINK"
      }
    },

    {
      "info": {
        "id": "192505",
        "name": "Krishna Sweets",
        "cloudinaryImageId": "u73ro1yc6u0oubzrogf5",
        "locality": "G T Road",
        "areaName": "Palwal Locality",
        "costForTwo": "₹250 for two",
        "cuisines": ["Sweets", "Indian", "Chinese", "Chaat", "Desserts"],
        "avgRating": 4.4,
        "veg": true,
        "parentId": "120982",
        "totalRatingsString": "2.2K+"
      },
      "isOpen": true,
      "type": "F",
      "aggregatedDiscountInfoV3": {
        "header": "50% OFF"
      },
      "cta": {
        "link": "https://www.swiggy.com/city/palwal/krishna-sweets-g-t-road-palwal-locality-rest192505",
        "type": "WEBLINK"
      }
    }

    /* Remaining entries follow the same consistent structure */
  ]
}



const RestuarantCard = ({resData})=>{
    console.log(resData)
    const {name, avgRatingString, areaName, cuisines, cloudinaryImageId, costForTwo} = resData.info;
    return (
        <div className='restaurant-card'>
            <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${cloudinaryImageId}`} />
            <div>
                <h1>{name}</h1>
                <p>{cuisines.join(', ')}</p>
                {avgRatingString && <p>{avgRatingString} rating</p>}
                <p>{areaName}</p>
            </div>
        </div>
    )
}
const Body = ()=>{
    return (
        <div className=''>
            <h1>Search</h1>
            <div className='res-container'>
                {restuarantData?.restaurants.map((restuarant)=> <RestuarantCard key={restuarant.info.id} resData={restuarant}/>)}
            </div>
        </div>
    )
}

const AppLayout = ()=>{
    return (
        <>
            <Header/>
            <Body/>
            {/* <Body/>
            <Footer/> */}
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
// root.render(jsxheading)

root.render(<AppLayout />)