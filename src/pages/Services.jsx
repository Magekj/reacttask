import {Link,Outlet} from "react-router-dom";


function Services(){

return(

<div className="container">


<h1>Our Services</h1>


<p className="content">

We provide complete shopping solutions including product delivery,
customer support and easy payment services.

</p>


<div className="serviceLinks">


<Link to="one">Product Delivery</Link>

<Link to="two">Customer Support</Link>


</div>


<Outlet/>


</div>


)

}


export default Services;