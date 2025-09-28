import './SkillPart.scss'
import "./SkillIcon/iconfont.css"
const Skillpart=()=>{ 
const SkillList=[{
  name:"HTML5",icon:"iconfont icon-HTML-fill",persentage:"5%"
},{
  name:"CSS3",icon:"iconfont icon-css",persentage:"10%"
},{
  name:"JavaScript",icon:"iconfont icon-javascript",persentage:"50%"
},{
  name:"React",icon:"iconfont icon-react",persentage:"10%"
},{
  name:"Node.js",icon:"iconfont icon-nodejs",persentage:"20%"
},{
  name:"TypeScript",icon:"iconfont icon-typescript",persentage:"60%"
},{
  name:"Git",icon:"iconfont icon-git",persentage:"15%"
},{
  name:"webpack",icon:"iconfont icon-webpack",persentage:"10%"
}]

  return(
    <div className="SKpostion">
      <div className="mySkill">My Skills</div>
      <div className="SKtext">Exisiting skills are continuously being refined...<br/>New skills are continuously being updated...</div>
      <div className="skillBox">
        {SkillList.map((item,index)=>{
           return(
            <div className="skillBox-item" key={index}>
  <i className={item.icon}></i>
  <div className="skillBox-item-text">
    <div className="skillBox-item-text-name">{item.name}</div>
    <div  style={{
      width:"90%",
      height:"8%",
      backgroundColor:"rgba(37, 35, 36, 1)",
      position:"absolute",
      bottom:"15%",
      left:"5%",
    }}>
      <div style={{
        width:item.persentage,
        height:"100%",
        backgroundColor:"rgb(205, 14, 125)",
        position:"absolute",
      }}></div>
    </div>
  </div>
  </div>
          )
        }
)}
      </div>
    </div>
  )
}
export default Skillpart;