import React from 'react'
import axios from 'axios'
function UpdateUsers() {
    function handleClick() {
      axios.put('http://localhost:3002/users/1',{
          name: 'Ibrohim',
          lastname: 'Xusanboyev'
      })
    }
  return (
    <div>
        <button onClick={handleClick}>Update</button>
    </div>
  )
}

export default UpdateUsers
