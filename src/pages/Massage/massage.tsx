import "./massage.scss"
import "./massageIcon/iconfont.css"
import {useNavigate} from "react-router-dom";
const Massage=()=>{
  const navigate=useNavigate();
  return(
    <div className="massage">
      <div></div>
      <div className="homebutton" onClick={()=>navigate('/')}>
        <span className="iconfont icon-home" style={{
          fontSize:"3vw",
          fontWeight:"bolder",
        }}></span>
      </div>
      <div className="massageBox">
        <div className="container flexsb">
          <div className="left">
            <div className="tit">留言板</div>
            <div className="item yining">
              <input type="text" placeholder="留下的名字" className="name"></input>
                <input type="text" placeholder="希望我怎么称呼你呢" className="name"></input>
            </div>
            <div className="item yining" >
              <textarea placeholder="想说什么都可以哦" className="text" id="text" name='text' ></textarea>
            </div>
            <div className="btn flexsb">
              <button className="yining clear bg">清空</button>
              <button className="yining OKOK bg">提交</button>
            </div>
          </div>
             <div className="right">
              <div className="tit">留言板</div>
              <div className="list">
                <div className="item yining bg">
                  <div className="top flexsb">
                    <div>
                      <img src="" alt=""/>
                      <div>小周</div>
                    </div>
                    <span>发布于：:2025/9/28 16:11:56</span>
                  </div>
                  <div className="btm">你好！</div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}
export default Massage;