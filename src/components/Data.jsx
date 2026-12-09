import { useEffect,useState } from "react";



const storeData = function Data(){
     const [storeData, setStoreData] = useState([]);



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

export default storeData;