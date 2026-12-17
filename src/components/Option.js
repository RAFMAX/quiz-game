import React from "react";

function Option({opt, func, numero, lClassCss}){
    return (
        <div onClick={()=>func(numero)} className={`option ${lClassCss}`}>
            {opt}
        </div>

    );
}

export default Option