import { useState, useEffect,useRef } from 'react';
import './App.css';

const fav = {};
let chachedData = [];
function Home() {
    
    const [data, setData] = useState([]);
    const [input, setInput] = useState("");
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isSearchResult, setIsSearchResult] = useState(false);
  
    useEffect(() => {
        if (chachedData.length > 0) {
            if (chachedData.length == 50)
                setIsSearchResult(false);
            else {
                setIsSearchResult(true);
            }
            setData(chachedData);
            return;
        }
        async function fetchPopular() {
        const url = `https://imdb232.p.rapidapi.com/api/title/get-most-popular?limit=50&topMeterTitlesType=ALL`;
        const options = {
          method: 'GET',
          headers: {
            'x-rapidapi-key': '2a641d9279msh6e64d3df27496cep1cefb0jsn9a48108cb2a3',
            'x-rapidapi-host': 'imdb232.p.rapidapi.com'
          }
        };
  
        try {
          const response = await fetch(url, options);
          const result = await response.json();
          console.log("Popular:", result);
            setData(result.data.topMeterTitles.edges);
            chachedData = result.data.mainSearch.edges;
            setIsSearchResult(false);

        } catch (error) {
          console.error(error);
        }
      }
  
      fetchPopular();
    }, []);
  
    async function handleSearch() {
      if (input.trim() === "") return;
  
      const url = `https://imdb232.p.rapidapi.com/api/search?count=40&type=MOVIE&q=${input}`;
      const options = {
        method: 'GET',
        headers: {
          'x-rapidapi-key': '2a641d9279msh6e64d3df27496cep1cefb0jsn9a48108cb2a3',
          'x-rapidapi-host': 'imdb232.p.rapidapi.com'
        }
      };
  
      try {
        const response = await fetch(url, options);
        const result = await response.json();
        console.log("Search:", result);
          setData(result.data.mainSearch.edges);
          chachedData = result.data.mainSearch.edges;
          setIsSearchResult(true);

      } catch (error) {
        console.error(error);
      }
    }
    
 
    
      //main-search:Data[index].node.entity.id.
    //popular:Data[index].node.id.

    function storefavorites(index) {
        const key = isSearchResult ? data[index].node.entity.id : data[index].node.id;
        const value = isSearchResult ? data[index].node.entity : data[index].node;
        fav[key] = value;
    }
    function removefavorites(index) {
        const key = isSearchResult ? data[index].node.entity.id : data[index].node.id;
        delete fav[key];
    }
    function toggleLike(index) {
        const key = isSearchResult ? data[index].node.entity.id : data[index].node.id;
        if (fav.hasOwnProperty(key))
        {
            removefavorites(index);
        }
        else {
            storefavorites(index);
        }
    }
      
  
    const displayDetails = (index) => setHoveredIndex(index);
    const hideDetails = () => setHoveredIndex(null);
  
    return (
      <div className='outer-div'>
        <div className='search-div'>
          <input
            type='text'
            onChange={(e) => setInput(e.target.value)}
            placeholder='Enter movie name'
          />
          <button onClick={handleSearch}>Search</button>
        </div>
  
        {data.length !== 0 ? (
          <ul>
            {data.map((item, index) => {
              const node = isSearchResult ? item.node.entity : item.node;
              const title = node.titleText?.text || node.originalTitleText?.text || "Unknown";
              const image = node.primaryImage?.url || "icon.jpg";
              const hero = isSearchResult
                ? node.principalCredits?.[0]?.credits?.[0]?.name?.nameText?.text
                : null;
                const keys = isSearchResult ? data[index].node.entity.id : data[index].node.id;
              return (
                <li key={index}>
                  <img
                    src={image}
                    alt={title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "icon.jpg";
                    }}
                    style={{ height: "250px", width: "180px" }}
                    onMouseOver={() => displayDetails(index)}
                    onMouseOut={hideDetails}
                  />
                      <button onClick={() => toggleLike(index)}>
                          {fav.hasOwnProperty(keys) ? "❤️" : "🤍"}
                      </button>
                  <div className={`details ${hoveredIndex === index ? "show" : ""}`}>
                    <p>{isSearchResult ? `Hero: "${hero || 'Unknown'}"` : `Movie: "${title}"`}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <h2>Result not found</h2>
        )}
      </div>
    );
  }
  
export default Home;
export { fav };