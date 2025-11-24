import { pool } from "../config/db.js";
import { getLatitude, getWeather } from "../weather/weatherService.js"

export const getAndSaveCityWeather = async (city: string) => {
    try {
         const mapDetails:any = await getLatitude(city);
    const weather:any = await getWeather(mapDetails[0].lat, mapDetails[0].lon)
        const currentWeather:any = weather.list[0]
        const temperature: number = currentWeather.main.temp;
        const min_temp: number = currentWeather.main.temp_min;

        const max_temp: number = currentWeather.main.temp_max;
        
        await pool.query("INSERT INTO weather_db (city,temperature,min_temp,max_temp) VALUES (?,?,?,?)", [city, temperature, min_temp, max_temp]);

        return {city,temperature,min_temp,max_temp}
    } catch (error) {
        console.log(error)
    }
   
}

export const getCityAnalytics = async (city: string) => {
    try {
         const mapDetails:any = await getLatitude(city);
    const weather:any = await getWeather(mapDetails[0].lat, mapDetails[0].lon)
        const weatherList: any = weather.list
        
    //  const minTemp: number = Math.min(...weatherList.map(x => x.main.temp_min));

    //     const maxTemp: number = Math.max(...weatherList.map(x => x.main.temp_max));
const minTemp: number = Math.min(...weatherList.map((x:any) => x.main.temp_min ?? Infinity));
        const maxTemp: number = Math.max(...weatherList.map((x:any) => x.main.temp_max ?? -Infinity));
        let warning = ""
        if(weatherList[0].main.temp>35) warning="Heat warning"
return {city,currentTemp:weatherList[0].main.temp,minTemp:minTemp,maxTemp:maxTemp,warning:warning}
    } catch (error) {
        console.log(error)
    }
}