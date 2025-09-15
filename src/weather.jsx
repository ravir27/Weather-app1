import { useState } from "react";
import axios from "axios";


function Weather()
  {
    const [city,setcity] = useState("")
    const [weather,setweather] = useState("")
    const [temp,settemp] = useState("")
    const [desc,setdesc] =useState("")
 
    function handleCity(evt)
     {
        setcity(evt.target.value)    
    }

    function getWeather() {
        var  weatherData=axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7161e5161cbda29d3d0a77f4ee41217b`)
        weatherData.then(function(success){
            console.log(success.data);
            setweather(success.data.weather[0].main)
            setdesc(success.data.weather[0].description)
            settemp(success.data.main.temp) 
        })
 
    }
    return(
        < div className="bg-black w-fit h-screen relative">
            <img className="w-screen h-screen" src="./public/weather-image2.png" alt="image-weather" />
        <div className="p-15 m-20 bg-green-300 border rounded-xl absolute left-1/2  top-1/2 -translate-x-1/2 -translate-y-1/2 ">
            <h1 className="font-bold text-xl">Weather Report</h1>
            <p>I can give you a weather report about your city</p>
            <input onChange={handleCity} className="border my-2 p-1 rounded bg-white" placeholder="Enter your City Name"></input>
            <br></br>
            <button  onClick={getWeather} className="bg-black text-white border rounded px-2 py-1">Get Report</button>
            <div>
                <p className="font-semibold">Weather:{weather}</p>
                <p className="font-semibold">Teperature:{temp}</p>
                <p className="font-semibold">Description:{desc}</p>
            </div>
        </div>
        </div>
    )
}

export default Weather;