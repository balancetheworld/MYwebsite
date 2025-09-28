import "./interestCard.scss"
const InterestCard=()=>{
const interestList=[{
  name:"Gamer",details:"如果你也喜欢塞尔达和桌游，那我们就是朋友",Img1:"/Img/YX.jpg",backColor:"rgb(7, 11, 23)"},
  {  name:"Herpetologist",details:"夜观,观鸟,做标本,遇到好看的鞘翅目务必联系我,电话:1511...",Img1:"/Img/ZR.jpg",backColor:"rgb(9, 12, 9)"},
  {  name:"Badmintom ",details:"风会改变羽毛球的轨迹，而我的落点是你(wink)",Img1:"/Img/MYQ.jpg",backColor:"rgb(15, 15, 19)"},
   {  name:"Anime fan",details:"有什么推荐的动漫吗(期待),JoJo、灵能、鬼灭、芙莉莲、三年e班...都很好看哦",Img1:"/Img/DM.jpg",backColor:"rgb(2, 3, 11)"},
   {  name:"Postcard",details:"收集了好多明信片和信封找不到人交换呢（疯狂暗示",Img1:"/Img/MXP.jpg",backColor:"rgb(12, 32, 45)"},
   {  name:"Traveler",details:"喜欢来到新地方走出机场那几秒钟的，陌生感、自由感;喜欢拍照,收集美丽的风景、记录好看的自己;喜欢和重要的人一起旅行...",Img1:"/Img/LY.jpg",backColor:"rgb(14, 15, 55)"},
]

  return(
    <div className="interest-cardBox">
      {interestList.map((item,index)=>{ 
       return(
        <div key={index} className="interest-card">
        <div className="card-front" style={{
        backgroundImage: `url(${item.Img1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color:"white",
        height: "100%", }}>
          <div className="front-shadow" style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.3)' }}>
        <span>{item.name}</span>
      </div>
        </div>
        <div className="card-back"
        style={{backgroundColor:item.backColor,
            color:"white",
        }}>{item.details}</div>
       </div>)
})}
    </div>
  )
}

export default InterestCard;