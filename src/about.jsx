const App=()=>{
    const display=(nm,e)=>{
        console.log("Hi i am "+nm+"bhopal"+"event:"+e.type);
    }

    return(
        <>
         <h1>good morning !!</h1>
         <button onClick={(e)=>{display("nida",e)}}>click me </button>
        </>
    )
}

export default App;