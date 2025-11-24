import { Request,Response } from "express"
import { getAndSaveCityWeather, getCityAnalytics } from "../cityServices/city.service.js"
export const analyzecities = async (req: Request, res: Response) => {
    try {
        const { cities } = req.body
        const results = await Promise.all(cities.map((city: string) =>
            getAndSaveCityWeather(city)));

        const highest = results.reduce((p, c) => (c.temperature > p.temperature ? c : p));
        const lowest = results.reduce((p, c) => (c.temperature < p.temperature ? c : p));

        let averageTemperate:number;
        let sum:any=0
        for (let i = 0; i < results.length; i++) {
        //   console.log("temps",i);
          sum += results[i].temperature; 
}
// console.log("sum is here",sum);
 averageTemperate = sum / results.length;

        const hotCities = results.filter(r=>r.city)
        return res.status(200).json({
            averageTemperature:averageTemperate,
            highestTemperature: highest,
            lowestTemperature: lowest,
            hotCities
})
    } catch (error) {
        console.log("Error in analyzecities",error)
    }
}

export const getCityAnalysis = async (req: Request, res: Response) => {
    try {
        const city = req.params.name;
        const analytic = await getCityAnalytics(city);
        return res.status(200).send(analytic)
    } catch (error) {
        console.log("Error in getCityAnalysis",error)
        
    }
}