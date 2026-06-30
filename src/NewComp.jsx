import React from "react";
import emriImazh from './images/imazh.jpg'
const NewComp = () => {
    return (
        <div>
            <img src={emriImazh} alt="" style={{width:"300px", height:"300px", objectFit:"cover"}}/>
        </div>
    )
}

export default NewComp;