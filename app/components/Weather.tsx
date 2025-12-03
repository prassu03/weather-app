"use client"
import axios from 'axios';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import Image from "next/image";

import Areachart from './Areachart';

interface WeatherData {
  hour:string;
  temp:number;
  wind_spd:number;
  rh:number;
}

const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
// console.log('API KEY', apiKey);
const Weather = () => {
  const [WeatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [location, setLocation] = useState<string>('kolkata');
  const [searchLocation, setSearchLocation]=useState<string>('Kolkata');
  const [highestTemp, setHighestTemp]=useState<number | null>(null);
  const [lowestTemp, setLowestTemp]=useState<number | null>(null);
  const [avgHumidity, setAvgHumidity]=useState<string | null>(null);
  const [avgWindSpeed, setAvgWindSpeed]=useState<string | null>(null);
  const fetchWeatherData = async () => {
    setLoading(true);
    try {
      const geocodeResponse = await axios.get(
        `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${apiKey}`
      );
      // console.log(geocodeResponse.data);
      const { lat, lon} = geocodeResponse.data[0];
      const response=await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`)
      const data=response.data;
      // console.log('Weather Data:', data);
      const maxHours=24;
      const formattedData: WeatherData[] =data.hourly.time.slice(0, maxHours)
        .map((time :string, index:number)=> ({
          hour: new Date(time).toLocaleTimeString([],{ 
            hour: '2-digit',
            minute: '2-digit' 
          }),
          temp: data.hourly.temperature_2m[index],
          wind_spd: data.hourly.wind_speed_10m[index],
          rh: data.hourly.relative_humidity_2m[index],
      }))
      setWeatherData(formattedData);
      const temps=formattedData.map((item)=>item.temp);
      const windSpeeds=formattedData.map((item)=>item.wind_spd);
      const humidity=formattedData.map((item)=>item.rh);
      setHighestTemp(Math.max(...temps));
      setLowestTemp(Math.min(...temps));
      setAvgWindSpeed((windSpeeds.reduce((a,b)=>a+b,0)/windSpeeds.length).toFixed(2));
      setAvgHumidity((humidity.reduce((a,b)=>a+b,0)/humidity.length).toFixed(2));
      
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData();
  }, [location]);

  const handleSearch=()=>{
    setLocation(searchLocation);
  }
  return (
    <div className="w-full"
    style={{
        backgroundImage: 'url("/weather_bg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
    }}>
        <div className="overlay bg-black bg-opacity-60 min-h-screen p-5 max-w-5xl mx-auto grid place-items-center">
            <div className="flex justify-evenly w-full items-center">
                <h1 className="text-3xl font-bold text-center mb-4 text-white">
                    Weather Forecast
                    </h1>
                    <div className="flex justify-center mb-4">
                        <input
                            type="text"
                            value={searchLocation}
                            onChange={(e) => setSearchLocation(e.target.value) }
                            className="shadow rounded-md outline-none px-5 py-3 text-white-800 focus:ring-1 focus:ring-black-300"
                            placeholder='Enter Location' />
                        <button onClick={handleSearch}  className='btn btn-primary ml-2'>Search</button>
                    </div>
            </div>
        
        {loading ? (
          <div>
            <Image unoptimized src={'/loading.gif'} alt="loading" width={150} height={150} />
          </div>
        ) : (
          <div className="flex flex-col justify-center items-start max-w-5xl mx-auto w-full gap-10">
            <div className="text-white overlay p-5 bg-black bg-opacity-50 flex justify-around
            max-w-2xl mx-auto items-start w-full gap-10 leading-normal tracking-wider text-base">
              <div className="space-y-3">
                <p>Date: {moment().format("LL")}</p>
                <p>Location: {location}</p>
                <p>Relative Humidity: {avgHumidity} %</p>
              </div>
              <div className="space-y-3">
                <p>Highest Temperature: {highestTemp} °C</p>
                <p>Lowest Temperature: {lowestTemp} °C</p>
                <p>Average Wind Speed: {avgWindSpeed} km/h</p>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-2 text-white">Temperature</h2>
              <div className="max-w-4xl w-full overflow-x-auto ">
                <Areachart data={WeatherData} />

              </div>
            </div>
            
          </div>
          )}
    </div>
    </div>
  );
};

export default Weather;
