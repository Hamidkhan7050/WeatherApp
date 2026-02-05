import React, { useState } from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
function WeatherApp() {
    let [weatherInfo,setWeatherInfo]=useState( {
        city: "siwan",
        weather: "good",
        image: "//cdn.weatherapi.com/weather/64x64/night/143.png",
        tempC: 20,
        tempF: 50,
        humidity: 49,
        cloud: 50,
        feelslike: 80,
        windspeed: 5
    });

    let updateInfo=(result)=>{
        setWeatherInfo(result);
    }
  return (
    <div>
      <SearchBox  updateInfo={updateInfo}/>
      <InfoBox info={weatherInfo} />
    </div>
  )
}

export default WeatherApp
