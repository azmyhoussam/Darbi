export default function ErrorMessage({ message , onRetry}){
   return(
    <>
        <p>{message}</p>
        
        <button onClick={onRetry}>reload</button>
    </>
   ) 
}