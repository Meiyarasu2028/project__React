import one from "../assets/images/perfume1.jpg";
import two from "../assets/images/perfume2.jpg";
import three from "../assets/images/perfume5.jpg";

function Products() {
  return (
    <div class="products">
      <div class="box">
        <img src={one} alt="Perfumy" width="200px" height="200px"></img>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero voluptas officia recusandae corporis,
          dolorum enim amet. Qui, perspiciatis laboriosam? Iusto.</p>
      </div>

      <div class="box">
        <img src={two} alt="Perfumy" width="200px" height="200px"></img>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero voluptas officia recusandae corporis,
          dolorum enim amet. Qui, perspiciatis laboriosam? Iusto.</p>
      </div>

      <div class="box">
        <img src={three} alt="Perfumy" width="200px" height="200px"></img>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero voluptas officia recusandae corporis,
          dolorum enim amet. Qui, perspiciatis laboriosam? Iusto.</p>
      </div>

    </div>
  )
}

export default Products