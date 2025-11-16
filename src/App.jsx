
import './App.css'

import searchIcon from './assets/images/ss.png';
import clearIcon from './assets/images/clear.png';
import cloudIcon from './assets/images/cloud.png';
import humidityIcon from './assets/images/humidity.png';
import rainIcon from './assets/images/rain.png';
import snowIcon from './assets/images/snow.png';
import windIcon from './assets/images/wind.png';
import drizzleIcon from './assets/images/drizzle.png'
import { use, useEffect, useState } from 'react';


const WeatherDetails = ({icon, temp, city, country, latitude, longtitude, humidity, windSpeed}) =>{
  return(
    <>
    <div className='image'>  <img src={icon} alt="image" />  </div>
    <div className="temp"> {temp}°C </div>
    <div className="location">{city}</div>
    <div className="country">{country}</div>
    <div className="cord">
      <div>
        <span className='lat'>Latitude </span>
          <span>{latitude}</span>
          </div>
          <div>
        <span className='lon'>Longtitude </span>
          <span> {longtitude}</span>
         </div>
      </div>
      <div className="data-container">
        <div className="element">
          <img src={humidityIcon} alt="Humiduty" className='icon'/>
          <div className="data">
            <div className="humidity-percent">{humidity}</div>
            <div className="text"> Humidity</div>
          </div>
        </div>
         <div className="element">
          <img src={windIcon} alt="Wind" className='icon'/>
          <div className="data">
            <div className="wind-percent">{windSpeed} Km/hr</div>
            <div className="text">Wind speed</div>
          </div>
        </div>
      </div>
   
    </>
  );
};


function App() {

  let api_key = "d5ed5b13edb38117a103b243d701a52d";

   const [text,setText] = useState("Chennai");
   const [icon, setIcon] = useState(snowIcon);
   const [temp, setTemp] = useState(0);
   const [city, setCity] = useState(" ");
   const [country, setCountry] = useState(" ");
   const [latitude, setLatitude] = useState(0);
   const [longtitude, setLongtitude] = useState(0);
   const [humidity, setHumidity] = useState(0);
   const [windSpeed, setWindSpeed] = useState(0); 
   const [cityNotFound, setCityNotFound] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState(null);

   const weatherIconMap ={
    "01d" : clearIcon,
    "01n" : clearIcon,
    "02d" : cloudIcon,
    "02n" : cloudIcon,
    "03d" : rainIcon,
    "03n" : rainIcon,
    "04d" : rainIcon,
    "04n" : rainIcon,
    "09d" : rainIcon,
    "09n" : snowIcon,
    "10d" : snowIcon,
    "10n" : snowIcon,
    "13d" : snowIcon,
    "13n" : snowIcon
   }

const search=async() => {
  setLoading(true);
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`

   try{
     let res = await fetch(url);
     let data =await res.json();
      if(data.cod == "404"){
        console.log("City not found");
        setCityNotFound(true);
        setLoading(false);
        return;
      }
      setHumidity(data.main.humidity);
      setWindSpeed(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLatitude(data.coord.lat);
      setLongtitude(data.coord.lon);
      const weatherIconCode = data.weather[0].icon;
      setIcon(weatherIconMap[weatherIconCode] || clearIcon);
      setCityNotFound(false);
   }
   catch(error){
     console.log("An error occured", error.message);
     setError("An error occured while fetching weather data.")
   }
    finally{
        setLoading(false);
    }
};

   const handleCity = (e) => {
         setText(e.target.value);
   };

   const handleKeyDown = (e) => {
    if(e.key == "Enter"){
      search();
    }
   };

   useEffect(function (){
    search();
   }, []);

  return (
    <>
    <div className='container'>

      <div className='input-container'>
        <input type = "text" className='city-input' 
          placeholder='Search City' 
          onChange={handleCity} 
          value={text}
          onKeyDown={handleKeyDown}/>
        <div className='search-icon'onClick={() => search()}> <img src = {searchIcon} alt ="search" /></div>
      </div>

      { !loading && !cityNotFound && <WeatherDetails icon ={icon} temp ={temp} city={city} country={country} 
            latitude={latitude} longtitude={longtitude} humidity={humidity} windSpeed={windSpeed}/>}
        
      { loading && <div className="loading-message">Loading...</div>}
      { error && <div className="error-message">{error}</div> } 
      { cityNotFound && <div className="city-not-found">City not found</div>}

      <p className='copyright'>Designed by <span>Suganthi</span></p>
       </div>
    </>
  )
  
}

export default App
