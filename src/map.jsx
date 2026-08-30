

function App(props) {
    return (
        <div className="containers">
            <img src={props.image}></img>
            <p>{props.para}</p>
        </div>
    )
}
export default App