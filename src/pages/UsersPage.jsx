import { useState } from "react"
import useUsers from "../hooks/useUsers"

import Loader from "../components/common/Loader"
import SearchBar from "../components/users/SearchBar"
import UserForm from "../components/users/UserForm"
import UserList from "../components/users/UserList"

function UsersPage(){

const {users,setUsers,loading}=useUsers()

const [search,setSearch]=useState("")
const [editUser,setEditUser]=useState(null)

const filteredUsers = users.filter(user =>
user.name.toLowerCase().includes(search.toLowerCase())
)

const addUser=(user)=>{
setUsers([...users,user])
}

const deleteUser=(id)=>{
setUsers(users.filter(user=>user.id!==id))
}

const updateUser=(updated)=>{
setUsers(users.map(user =>
user.id===updated.id ? updated : user
))
setEditUser(null)
}

if(loading) return <Loader/>

return(

<div>

<h2>User Management</h2>

<SearchBar search={search} setSearch={setSearch}/>

<UserForm
addUser={addUser}
editUser={editUser}
updateUser={updateUser}
/>

<UserList
users={filteredUsers}
onDelete={deleteUser}
onEdit={setEditUser}
/>

</div>

)

}

export default UsersPage