import React from 'react'
import UpdateUsers from './Axios/UpdateUsers'
import GetUser from './Axios/GetUser'
import DeleteUser from './Axios/DeleteUser'
function App() {
  return (
    <div>
      <UpdateUsers />
      <GetUser />
      <DeleteUser />
    </div>
  )
}

export default App
