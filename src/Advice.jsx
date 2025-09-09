import { useState } from "react";
import Dice from "./Dice";
import Lines from "./Lines";
// import useFetch from "./useFetch"
const Advice = () => {
    const [ad, setAd] = useState(null)
   
    const AdviceData = async () => {
        try{
            const response = await fetch("https://api.adviceslip.com/advice");
            const data = await response.json();
            setAd(data.slip)
            console.log(data)

        }catch (error) {
            console.error("error fetching advice")
        }

    }
    

    return ( 
        <div className="bg-[hsl(217,19%,24%)] w-[600px] max-w-80 p-5 text-center rounded-3xl">
            <h1 className="text-white text-sm text-center p-4">#{ad.id}</h1>
            <div className="advice-body p-5 text-[hsl(193,38%,86%)] font-bold">
                {ad && <p>{ad.advice}</p>}
                
            </div>
            {/* Line component */}
            <Lines />

            {/* Dice component */}
            <Dice onClick={AdviceData}/>
        </div>
     );
}
 
export default Advice;