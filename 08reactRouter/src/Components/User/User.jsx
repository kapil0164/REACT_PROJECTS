import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {userID} = useParams()
    return (
        <div className='bg-slate-500 text-white text-2xl flex flex-wrap p-7 justify-center'>User:{userID}</div>
    )
}

export default User
