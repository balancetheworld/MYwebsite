import "./Interest.scss"
import InterestCard from "./InterComponents/interestCard/interestCard"
const Interst=()=>{
  return(
    <> <div className="interest-textBOX">
     Welcome to "My Interests!"
    </div>
    <div className="interest-detail">
      maybe we can become :<br/>fellow enthusiasts,pen pals,teannates,or traval buddies!
    </div>
    <InterestCard/>
    </>
   
  )
}

export default Interst;