import { useEffect, useState } from "react";

function useUsers() {

const [users,setUsers] = useState([])
const [loading,setLoading] = useState(true)

useEffect(()=>{

fetch("https://jsonplaceholder.typicode.com/users")
.then(res => res.json())
.then(data=>{
setUsers(data)
setLoading(false)
})

},[])

return {users,setUsers,loading}

}

export default useUsers