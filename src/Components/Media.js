import facebook from "../assets/images/facebook - Copy.png"
import insta from "../assets/images/insta - Copy.png"
import twitter from "../assets/images/twitter.png"

function Media() {

  return (

    <div class="media">
      <a href="https://www.instagram.com/theperfumeshop/?hl=en" style={{color:'white'}} title="Go to Instagram">
        <img src={insta} style={{width:"30px",height:"30px"}}></img>
      </a>

      <a href="https://x.com/ThePerfumeShop?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor">
        <img src={twitter}  style={{width:"30px",height:"30px"}} title="Go to twitter"></img>
      </a>

      <a href="https://www.facebook.com/theperfumeshoponline/">
        <img src={facebook} style={{width:"30px",height:"30px"}} title="Go to facebook"></img>
      </a>
    </div>
  )
}

export default Media