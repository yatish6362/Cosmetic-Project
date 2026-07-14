import { useState } from "react"

export default function Teampeople(props){
    let [state,setstate]=useState(true)
    return(
        <div className="col-lg-3">
              <div className="position-relative" onMouseEnter={()=>setstate(false)} onMouseLeave={()=>setstate(true)}>
                 <img src={props.path} alt="" className="w-100" />
                 <div className={`bg-light py-3 w-100 position-absolute bottom-0 ${state?"visually-hidden":""}`}>
                    <i class="bi bi-twitter mx-3 fs-5"></i>
                    <i class="bi bi-facebook mx-3 fs-5"></i>
                    <i class="bi bi-instagram mx-3 fs-5"></i>
                    <i class="bi bi-youtube mx-3 fs-5"></i>
                 </div>
                 </div>
                 <h3 className="py-2">Slava Fedutik</h3>
                 <p className="text-secondary">Founder. Chief Creative</p>
                        </div>
    )
}