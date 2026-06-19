import React from 'react'
import axios from 'axios'
function DeleteUser() {
    function handleDelete() {
        axios.delete('http://localhost:3002/users/1')
    }
  return (
    <div>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
}

export default DeleteUser
