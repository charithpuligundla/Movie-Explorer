import { fav } from "./home"
import { useState, useEffect } from "react"
export default function Favorites() {
    const [Data, setdata] = useState([]);
    useEffect(() => {
        setdata(Object.values(fav));
    }, []);
    console.log(Data);

    function storefavorites(index) {
        const key = Data[index].id;
        const value = Data[index];
        fav[key] = value;
        setdata(Object.values(fav));
    }
    function removefavorites(index) {
        const key = Data[index].id;
        delete fav[key];
        setdata(Object.values(fav));
    }
    function toggleLike(index) {
        const key = Data[index].id;
        if (fav.hasOwnProperty(key))
        {
            removefavorites(index);
        }
        else {
            storefavorites(index);
        }
    }

    return (
        <>
            <div>
                <ul>
                    {
                        Data.map((item, index) => {
                            const title = item.originalTitleText.text;
                            const url = item.primaryImage?.url || "icon.jpg";
                            const keys = Data[index].id;
                            return (
                                <li key={index}>
                                    <img src={url}
                                        alt={title}
                                        style={{ height: "250px", width: "180px" }}
                                    />
                                    <button onClick={() => toggleLike(index)}>
                          {fav.hasOwnProperty(keys) ? "❤️" : "🤍"}
                      </button>
                                </li>
                            )
                        })
                    }
                </ul>
           </div>
        </>
    )
}
