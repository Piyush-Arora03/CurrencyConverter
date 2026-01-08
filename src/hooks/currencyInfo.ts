import { useEffect, useState } from "react";

function useCurrencyInfo(currency:string){
    console.log("hook called");
    const [data,setData]=useState<any>(null);
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then(res=>(res.json()))
        .then(res=>setData(res[currency]));
    },[currency]);
    console.log(data);
    return data;
}

export default useCurrencyInfo;