import { useState, useEffect } from 'react'

function Card ({name,lon,lat}) {
    const [ weather , setWeather ] = useState({});
    
      useEffect(() => {fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,wind_speed_10m`)
              .then((res) => res.json())
              .then((data) => setWeather(data));
      }, [lat, lon]);
    
      return (
        <>
          <h1>{name}</h1>
          <p>Temperature: {weather.hourly?.temperature_2m?.[12]}°C</p>
          <p>Wind Speed: {weather.hourly?.wind_speed_10m?.[12]} km/h</p>
          <p>Last updated: {weather.hourly?.time?.[12]} PM</p>
        </>
      )
    }
    export default Card