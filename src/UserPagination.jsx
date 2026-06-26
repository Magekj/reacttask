import React from "react";
import { useSearchParams } from "react-router-dom";
import "./UserPagination.css";


const users = [

{
id:1,
name:"Arun",
email:"arun@gmail.com",
city:"Chennai",
role:"Developer"
},

{
id:2,
name:"Kavin",
email:"kavin@gmail.com",
city:"Madurai",
role:"Designer"
},

{
id:3,
name:"Raj",
email:"raj@gmail.com",
city:"Salem",
role:"Tester"
},

{
id:4,
name:"Vijay",
email:"vijay@gmail.com",
city:"Trichy",
role:"Developer"
},

{
id:5,
name:"Ajay",
email:"ajay@gmail.com",
city:"Erode",
role:"Manager"
},


{
id:6,
name:"Hari",
email:"hari@gmail.com",
city:"Chennai",
role:"Developer"
},

{
id:7,
name:"Siva",
email:"siva@gmail.com",
city:"Madurai",
role:"Tester"
},

{
id:8,
name:"Ravi",
email:"ravi@gmail.com",
city:"Salem",
role:"Designer"
},

{
id:9,
name:"Mani",
email:"mani@gmail.com",
city:"Trichy",
role:"Developer"
},

{
id:10,
name:"Karthi",
email:"karthi@gmail.com",
city:"Erode",
role:"Manager"
},


{
id:11,
name:"Surya",
email:"surya@gmail.com",
city:"Chennai",
role:"Developer"
},

{
id:12,
name:"Dinesh",
email:"dinesh@gmail.com",
city:"Madurai",
role:"Tester"
},

{
id:13,
name:"Bala",
email:"bala@gmail.com",
city:"Salem",
role:"Designer"
},

{
id:14,
name:"Mohan",
email:"mohan@gmail.com",
city:"Trichy",
role:"Developer"
},

{
id:15,
name:"Ramesh",
email:"ramesh@gmail.com",
city:"Erode",
role:"Manager"
},


{
id:16,
name:"Lokesh",
email:"lokesh@gmail.com",
city:"Chennai",
role:"Developer"
},

{
id:17,
name:"Prakash",
email:"prakash@gmail.com",
city:"Madurai",
role:"Tester"
},

{
id:18,
name:"Naveen",
email:"naveen@gmail.com",
city:"Salem",
role:"Designer"
},

{
id:19,
name:"Vasanth",
email:"vasanth@gmail.com",
city:"Trichy",
role:"Developer"
},

{
id:20,
name:"Gopi",
email:"gopi@gmail.com",
city:"Erode",
role:"Manager"
}

];


function UserPagination(){


const [searchParams,setSearchParams] = useSearchParams();


const page = Number(searchParams.get("page")) || 1;


const records = 5;


const startIndex = (page-1)*records;


const currentData = users.slice(
startIndex,
startIndex + records
);



return(

<div className="container">


<h1>User Details</h1>


<table>

<thead>

<tr>

<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>City</th>
<th>Role</th>

</tr>

</thead>


<tbody>


{

currentData.map((user)=>(


<tr key={user.id}>

<td>{user.id}</td>

<td>{user.name}</td>

<td>{user.email}</td>

<td>{user.city}</td>

<td>{user.role}</td>


</tr>


))


}


</tbody>


</table>



<div className="pagination">


<button

disabled={page===1}

onClick={()=>setSearchParams({
page:page-1
})}

>

Previous

</button>



<h3>
Page {page}
</h3>



<button

disabled={page===4}

onClick={()=>setSearchParams({
page:page+1
})}

>

Next

</button>


</div>



</div>


)


}


export default UserPagination;