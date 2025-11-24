import searchicon from './assets/search.png'
import drizzle from './assets/drizzle.png'
import rainy from './assets/rainy.png'
import snow from './assets/snowflake.png'
import sun from './assets/sun.png'
import winds from './assets/wind-sign.png'
import weather from './assets/weather.png'
 
import './Weather.css'
import { useEffect, useState } from 'react'


const WeatherDetails=({icon,temp,city,country,lat,lon,wind,humidity})=>{
    return(
        <>
        <div className="image">
            <img src={icon} alt="image" />
        </div>
        <div className="temp">{temp}∘𝐶</div>
        <div className="city">{city}</div>
        <div className="country">{country}</div>
        <div className="cord">
            <div>
                <span className="lat">Latitude</span>
                <span>{lat}</span>
            </div>
            <div>
                <span className="lat">Longtitude</span>
                <span>{lon}</span>
            </div>
        </div>
        <div className="data-container">
            <div className="element">
                <img src={weather} alt="humidity" className="icon"/>
                <div className="data">
                    <div className="humidity-percent">{humidity}%</div>
                    <div className="text">Hamidity</div>
                </div>
            </div>
            <div className="element">
                <img src={winds} alt="wind"  className="icon"/>
                <div className="data">
                    <div className="wind-percent">{wind} Km/h</div>
                    <div className="text">Wind speed</div>
                </div>
            </div>
        </div>
        </>
    )
}

function Weather(){

    const[text,setText]=useState("chennai")
    const[icon,setIcon]=useState(rainy);
    const[temp,setTemp]=useState(0);
    const[city,setCity]=useState("chennai");
    const[country,setCountry]=useState("IN");
    const[lat,setLat]=useState(0);
    const[lon,setLon]=useState(0);
    const[humidity,setHumidity]=useState(0);
    const[wind,setWind]=useState(0);

    const[cityNotFound,setCityNotFound]=useState(false);
    const[loading,setLoading]=useState(false);

    const weatherIconMap = {
        "01d": sun,
        "01n": sun,
        "02d": sun,
        "02n": sun,
        "03d": drizzle,
        "03n": drizzle,
        "04d": drizzle,
        "04n": drizzle,
        "09d": rainy,
        "09n": rainy,
        "10d": rainy,
        "10n": rainy,
        "13d": snow,
        "13n": snow
    };
    
    const search = async()=>{
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=d09f5ffb548e881ca236d853bb0f5af4&units=Metric`

        try{
            let res = await fetch(url);
            let data = await res.json();
            // console.log(data);
            if(data.cod==="404"){
                console.error("city not found");
                setCityNotFound(true);
                setLoading(false);
                return;
            }

            setHumidity(data.main.humidity);
            setWind(data.wind.speed);
            setTemp(Math.floor(data.main.temp));
            setCity(data.name);
            setCountry(data.sys.country);
            setLat(data.coord.lat);
            setLon(data.coord.lon);
            const weatherIconCode=data.weather[0].icon;
            setIcon( weatherIconMap[weatherIconCode] || sun);
            setCityNotFound(false);
            }
        catch(error){
            console.error("An error occured:",error.message);
        }
        finally{
            setLoading(false)
        }
    }

    const handleCity=(e)=>{
        setText(e.target.value)
    }
    const handleKeyDown=(e)=>{
        if(e.key==="Enter"){
            search();
        }
    }

    useEffect(function (){
        search();
    },[])


    return(
        <>
        <div className="container">
            <div className="input-container">
                <input type="text"  className="cityinput" placeholder='search city' onChange={handleCity} value={text} onKeyDown={handleKeyDown}/>
                <div className="search-icon">
                    <img src={searchicon} alt="search" onClick={()=>search()}/>
                </div>
            </div>
            <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} lon={lon} humidity={humidity} wind={wind}/>
        </div>
        
        </>
    )
}
export default Weather;