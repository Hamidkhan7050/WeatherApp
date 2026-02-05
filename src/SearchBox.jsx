import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";

function SearchBox({updateInfo}) {
    let [city,setCity]=useState("");
    let [error,setError]=useState(false);
    let url="http://api.weatherapi.com/v1/current.json"
    let apiKey="2aa4839eefa744a595f101915241206"

    let getWeatherInfo=async ()=>{
        try{
            let response=await fetch(`${url}?key=${apiKey}&q=${city}`);
            let jsonResponse=await response.json();
            if (jsonResponse.error) {
                throw new Error(jsonResponse.error.message);
    }
            console.log(jsonResponse)

        // console.log(jsonResponse.current.temp_c)
        // console.log(jsonResponse.current.temp_f)
            let result={
                city:jsonResponse.location.name,
                weather:jsonResponse.current.condition.text,
                image:jsonResponse.current.condition.icon,
                tempC:jsonResponse.current.temp_c,
                tempF:jsonResponse.current.temp_f,
                humidity:jsonResponse.current.humidity,
                cloud:jsonResponse.current.cloud,
                feelslike:jsonResponse.current.feelslike_c,
                windspeed:jsonResponse.current.wind_kph
        }
        console.log( result)
        return result;

        }catch(err){
            setError(true)
        }
        

    }

    let handleInputChange=(event)=>{
        setCity(event.target.value);
    }

    let handleSubmit=async(event)=>{
        try{
            event.preventDefault();
        // console.log(city)
            setCity("");
            let info=await getWeatherInfo();
            updateInfo(info);
        }catch(err){
            setError(true);
        }
        

    }
  return (
    <div>
      <h3>Search for the weather</h3>
      <form action="" onSubmit={handleSubmit}>
        <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleInputChange} />
        <br /><br />
        <Button variant="contained" type='submit'>Search</Button>
        {error && <p>no such place in api</p>}
      </form>
    </div>
  )
}

export default SearchBox
