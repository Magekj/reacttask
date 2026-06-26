import useFetchData from "../hooks/useFetchData";
import {Link} from "react-router-dom";


function Products(){


const {data,loading}=useFetchData(
"https://fakestoreapi.com/products"
);



if(loading){

return <h2>Loading...</h2>

}



return(

<div className="container">


<h1>Products</h1>


<div className="grid">


{data.map(product=>(


<div className="card" key={product.id}>


<img src={product.image}/>


<h3>{product.title}</h3>


<p>${product.price}</p>


<Link to={`/product/${product.id}`}>
View Details
</Link>


</div>


))}


</div>


</div>


)


}


export default Products;