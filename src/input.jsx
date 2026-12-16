
const App=()=>{
    const display=(e)=>{
        const nm=e.target.name;
        const val=e.target.value;
        console.log("name: " + nm + "  value :" + val);
    }
    return(
        <>
        <h1>hello !!</h1>
          <input type="text" name="city"  onChange={display}/>
        </>
    )
}

export default App;