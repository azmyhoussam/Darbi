import cities from "../data/cities";
 
export default function CitySearch({setSelectedCity}){
    
    return(
       <select  onChange={(e)=>setSelectedCity(Number(e.target.value))}>
            {cities.map((citi)=> (
                <option key={citi.id} value={citi.id}>
                    {citi.name}
                </option>
            ))}
       </select>
    )
}