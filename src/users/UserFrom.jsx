import { useState,useEffect } from "react"

function UserForm({addUser,editUser,updateUser}){

const [name,setName]=useState("")
const [email,setEmail]=useState("")
const [phone,setPhone]=useState("")

useEffect(()=>{

if(editUser){
setName(editUser.name)
setEmail(editUser.email)
setPhone(editUser.phone)
}

},[editUser])

const handleSubmit=(e)=>{
e.preventDefault()

if(!name || !email || !phone){
alert("All fields required")
return
}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/

if(!emailPattern.test(email)){
alert("Email not valid")
return
}

const user={id:Date.now(),name,email,phone}

if(editUser){
updateUser(user)
}else{
addUser(user)
}

setName("")
setEmail("")
setPhone("")
}

return(

<form onSubmit={handleSubmit}>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Phone"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

<button type="submit">Save</button>

</form>

)

}

export default UserForm