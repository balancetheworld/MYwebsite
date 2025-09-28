import "./EXnavPart.scss"
import { useNavigate} from "react-router-dom";
import { useState } from "react";
const EXnavPart=()=>{
const EXnavList=[{name:"Experience",link:""},
  {name:"Skills",link:"skill"},
{name:"Project",link:"project"},
  {name:"Skills22",link:"//"}
]
const navigate=useNavigate();
const [activeIndex,setActiveIndex]=useState("");
const handleClick=(index:string)=>{
  setActiveIndex(index);
  navigate(index);
}

  return(
    <div className="EXnavPart">
     {EXnavList.map((item,index)=>(
      <div key={index} className={activeIndex===item.link?"EXnavPart-item active1":"EXnavPart-item"} 
      onClick={()=>handleClick(item.link)}
      >{item.name}</div>
     ))}
    </div>
  )
}

export default EXnavPart;