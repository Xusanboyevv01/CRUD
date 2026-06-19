import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
const GetUser = () => {
    let [users,setUsers] = useState([]);
    useEffect(() => {
      axios.get("http://localhost:3002/users")
      .then((res) => {
        setUsers(res.data)
        console.log(res.data);
      }
    )
    .catch((err) => console.log(err))
    }, []);
  return (
    <div>
      {users.map((User) => (
        <div key={User.id}>
          <h1>{User.name}</h1>
          <h1>{User.hobby}</h1>
          <h1>{User.lastname}</h1>
        </div>
      ))}
    </div>
  )
}

export default GetUser;
