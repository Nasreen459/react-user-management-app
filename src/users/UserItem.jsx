function UserItem({user,onDelete,onEdit}){

return(

<tr>

<td>{user.name}</td>
<td>{user.email}</td>
<td>{user.phone}</td>

<td>

<button onClick={()=>onEdit(user)}>
Edit
</button>

<button onClick={()=>onDelete(user.id)}>
Delete
</button>

</td>

</tr>

)

}

export default UserItem