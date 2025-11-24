import axios from "axios";

export const getLatitude = async (city: string) => {
    const url = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${process.env.APPID}`;

    const result = await axios.get(url);
    // console.log("result for getLatitude",result.data);
    return result.data
}

export const getWeather =async (lat: number, lon: number) => {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${process.env.APPID}`;

    const result =await axios.get(url);
    // console.log("Result from GetWeather",JSON.stringify(result.data,null,2))
    return result.data;
}

