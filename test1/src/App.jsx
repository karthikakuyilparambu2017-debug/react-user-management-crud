import { useState,useEffect } from "react";
function App(){
  const [user,setUser]=useState([]);
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [search,setSearch]=useState("");
  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((res)=>res.json())
    .then((data)=>setUser(data));
  },[]);

  const deleteUser=(id)=>{
    const dele=user.filter((use)=>
      use.id!==id
    )
    setUser(dele);
    };
  

  const addUser=()=>{
    const newUser={
      id:user.length+1,
      name,
      email
    };
    setUser([...user,newUser]);
    setName("");
    setEmail("");
  };
const searchUser=user.filter((use)=>
        use.name.toLowerCase().includes(search.toLowerCase())
        )
  return(
      <div>
        <input placeholder="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
       <table>
        <thead>
          <tr>
            <th>NAME</th>
            <th>EMAIL</th>
          </tr>
        </thead>
        <tbody>
          {searchUser.map((use)=>(
            <tr key={use.id}>
             <td>{use.name}</td>
             <td>{use.email}</td>
             <td><button onClick={()=>deleteUser(use.id)}>DELETE</button></td>
            </tr>
          ))}
        </tbody>
       </table>

       <input type="text" placeholder="enter name" value={name} onChange={(e)=>setName(e.target.value)}/>
        <input type="text" placeholder="enter name" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <button onClick={addUser}>ADD</button>


      </div>
  );
}
export default App;