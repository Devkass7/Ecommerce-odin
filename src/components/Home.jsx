
import { useState, useEffect } from "react"
import Header from "./Header"

export default function Home(){
    const [storeData, setStoreData] = useState([])

    async function getData() {
        try {
            const req = await fetch("https://fakestoreapi.com/products");
            const res = await req.json()
            setStoreData(res)
        } catch (error) {
            console.error("Error Fetching Store data.")
        }
    }

    useEffect( () =>{
        getData()
    },[]
    )

    return (<div className="items">
       {  storeData.length > 0 ? storeData.map(item => {
        return(
             <div>
            <img src={item.image} alt={item.title} />
            <h2>{item.title}</h2>
            <p><span>Price: GH₵{item.price}</span></p>
        </div>
       ) }
        ) :<p>Loading ...</p>  }
    </div>
    
    )
    
}