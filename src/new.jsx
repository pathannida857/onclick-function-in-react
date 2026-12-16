const App=()=>{
    const display=(e)=>{
        alert(`Hello - ${e.type}`)
    }

    return(
        <>
        <h1>welcome</h1>
        <button onClick={display}>click</button>
        </>
    )
}

export default App;