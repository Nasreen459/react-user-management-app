import UserItem from "./UserItem"

function UserList({users,onDelete,onEdit}){

return(

<table>

<thead>

<tr>
<th>Name</th>
<th>Email</th>
<th>Phone</th>
<th>Actions</th>
</tr>

</thead>

<tbody>

{users.map(user=>(
<UserItem
key={user.id}
user={user}
onDelete={onDelete}
onEdit={onEdit}
/>
))}

</tbody>

</table>

)

}

export default UserList