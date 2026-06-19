import axios from 'axios';
import { useState } from 'react'
function PostUser() {
    let [ism,setIsm] = useState('');
    function handleSubmit(e){
        e.preventDefault();
        axios.post("http://localhost:3000/users",{
            name: ism
        }
    )
    setIsm('')
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter your name' onChange={e => setIsm(e.target.value)} value={ism} name="" id="" />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default PostUser
