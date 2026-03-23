
let users = []
//get  form and body
const form = document.getElementById("userform")
const tablebody = document.getElementById("tablebody")
const editindexInput=document.getElementById("editindex")

//add entry to users
form.addEventListener("submit", (e) => {
    e.preventDefault()
    //get name and email
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
   if (editindexInput.value === "") {
    // add new user
    users.push({ name, email });
} else {
    // update existing user
    users[editindexInput.value] = { name, email };
    editindexInput.value = "";
}
   
   
    form.reset()
    console.log(users);
    displayUsers()
})
//users should listed in table-read
const displayUsers = () => {
    tablebody.innerHTML = ""
    users.forEach((user, index) => {
        tablebody.innerHTML +=
            `<tr>
                <td>${index + 1}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>
                    <div class="d-flex gap-2">
                        <button onclick="edituser(${index})" class="btn btn-warning">edit</button>
                        <button  onclick="deleteuser(${index})" class="btn btn-danger">delete</button>
                    </div>
                </td>
            </tr>`
    })
}


//edit user
const edituser=(index)=>{
    document.getElementById("name").value =users[index].name
     document.getElementById("email").value =users[index].email
     editindexInput.value=index
}

//deleteuser
 const deleteuser=(index)=>{
    if(confirm("are you sure ,want to delete data?")){
        users.splice(index,1)
        displayUsers()

    }
}