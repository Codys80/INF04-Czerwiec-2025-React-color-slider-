import { useState } from 'react'
import './App.css'
export default function ColorSlider(){
    const [r, setR] = useState(255);
    const [g, setG] = useState(255);
    const [b, setB] = useState(255);
    function handleDownloadButton(){
        document.getElementById('displayCode').innerHTML = "( " + r + ", " + g + ", " + b + ")";
        document.getElementById('displayCode').style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";
        return 0;
    }

    function handleColorChange(){
        document.getElementById('displayBigBox').style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";
        console.log("rgb(" + r + ", " + g + ", " + b + ")");
    }

    return(<div className='container'>
        <div id='displayBigBox' className='col-bg-1 -h-500 w-1000'>&nbsp;</div>
        <p>Dobierz kolor suwakami i zapisz przyciskiem</p>
        <div className='row'> 
            <div className='col-sm-1'> R </div> 
            <div className='col-md-2'> <input max={255} value={r}type='range' onChange={(e) => {setR(e.target.value); handleColorChange()}} onClick={(e) => {setR(e.target.value); handleColorChange()}}/> </div> 
            <div className='col-sm-1'> {r} </div>
        </div>
        <div className='row'> 
            <div className='col-sm-1'> G </div> 
            <div className='col-md-2'> <input max={255} value={g} type='range' onChange={(e) => {setG(e.target.value); handleColorChange()}} onClick={(e) => {setG(e.target.value); handleColorChange()}}/> </div> 
            <div className='col-sm-1'> {g} </div>
        </div>
        <div className='row'> 
            <div className='col-sm-1'> B </div> 
            <div className='col-md-2'> <input max={255} value={b} type='range' onChange={(e) => {setB(e.target.value); handleColorChange()}} onClick={(e) => {setB(e.target.value); handleColorChange()}}/> </div> 
            <div className='col-sm-1'> {b} </div>
        </div>  
        <button className="btn btn-peru" onClick={handleDownloadButton}>Pobierz</button>
        <div id='displayCode' style={{backgroundColor: "white"}}>&nbsp;</div>
    </div>);
}