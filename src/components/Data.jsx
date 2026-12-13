import { useEffect,useState } from "react";



export default function useData(){
     const [storeData, setStoreData] = useState([]);

    function Loader(){
        return <div className="loader"></div>
    }

async function getData() {
    try {
      const req = await fetch("https://fakestoreapi.com/products");
      const res = await req.json();
      setStoreData(res);
    } catch (error) {
      console.error("Error Fetching Store data.", error);
    } 
  }

  useEffect(() => {
    getData();
  }, []);

  return storeData
     
}