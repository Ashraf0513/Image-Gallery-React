import React from "react";
import ReactDOM from "react-dom/client";
import arr from "./imagecard";
import App from "./map";
import "./style.css";
const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(<>
<h1 className="title">Image Gallery</h1>
<div className="important">
{
    arr.map(function(item){
        return(<App image={item.image} para={item.para}></App>)
    })
}
</div>
</>)
