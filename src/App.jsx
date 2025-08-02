

import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { WiStrongWind } from "react-icons/wi";
 const App = () => {
  const[search,setSearch]=useState("Faisalabad");
  const[cityname,setCityname]=useState("");
  const[tempreature,setTempreature]=useState(null);
  const[humidity,setHumidity]=useState(null);
  const[windspeed,setWindspeed]=useState(null);
  const[loading,setloading]=useState(false);
  const[icon,setIcon]=useState("01d");
  const[country,setCountry]=useState("")
    const API_KEY="dded35c34d0e0be3bacc7c42c49ff54e";
    const featchWeather=async()=>{
      if(!search) return
      setloading(true);
      try {
           const{data}= await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`)
          console.log(data);
          if(data.cod==200)
          {
          setTempreature(data.main.temp);
          setCityname(data.name);
          setHumidity(data.main.humidity);
          setWindspeed(data.wind.speed);
          setIcon(data.weather[0].icon);
          setCountry(data.sys.country)
          }
         
          
      } catch (error) {
        console.log(error)
        setCityname("invalid")
        setTempreature(null)
        setHumidity(null)
        setWindspeed(null);
        setIcon("01d");
      }
      
      setloading(false);
      setSearch("")
    
    }

    useEffect(()=>{
        featchWeather();
    },[])    
  return (
    <div className='m-0 p-0'>
        <div className='flex h-screen w-full flex-col justify-center items-center bg-gradient-to-br from-green-950 to-black text-white  ' >
          <div className=' flex w-80 bg-white rounded-full shadow-lg items-center px-4 py-2 mb-6 text-black'>
            <input type="text" value={search}
             placeholder='Search' 
             onChange={(e)=>setSearch(e.target.value)}
             className=' flex-1 outline-none' />
          <FaSearch className='cursor-pointer' onClick={featchWeather}/>
          </div>
          <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt=""  className='w-20 h-20 mb-4'/>
          <div className='flex flex-col gap-2 items-center'>
          <h1 className='text-4xl font-bold'>{loading?'Loading.....':tempreature!=null?`${tempreature}°C`:"__"}</h1>     
            
          <h2 className='text-2xl font-semibold'>{tempreature != null 
    ? `${cityname}, ${country}` 
    : (cityname === "" 
        ? "Type to check the temperature" 
        : cityname=='invalid'?"city not found":"")}</h2>
          </div>
          <div className='w-full max-w-md flex flex-col md:flex-row md:justify-between items-center gap-5 mt-10'>
            <div className='flex flex-col items-center'>
              <WiHumidity className='text-3xl '/>
              <span className='text-lg font-medium'> {humidity!=null?`${humidity}%`:"__"}</span>
              <p className='text-sm'>Humidity</p>
            </div>
            <div className='flex flex-col items-center'>
             <WiStrongWind className='text-3xl'/>
              <span className='text-lg font-medium'>{windspeed!=null?`${windspeed}km/h`:"__"}</span>
              <p className='text-sm'>Wind Speed</p>
            </div>
          </div>
          </div> 
    </div>
  )
}
export default App;