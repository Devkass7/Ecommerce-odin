
import { useState, useEffect } from "react"
import Header from "./Header"

export default function Home(){
    const [storeData, setStoreDate] = useState(null)

    async function getData() {
        try {
            const req = fetch("https://fakestoreapi.com/products");
            const res = await req.json()
            console.log(res)
        } catch (error) {
            console.error("Error Fetching Store data.")
        }
    }

    useEffect( () =>{
        getData()
    },[]
    )

    return (
        <div>
            <Header />
        </div>
    )
}