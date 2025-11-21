import React, { useEffect, useState } from 'react'

function  Social() {
    const [data, setData] = useState([])
    useEffect(() => {
        fetch("")
        .then(response => response.json)
        .then(data => {
            console.log(data);
            setData(data)
        })
    }, [])
    return (
        <div className='bg-slate-500 text-white text-2xl p-8 flex flex-wrap justify-center'> fenix Social-Media Followers : {data.followers}</div>
    )
}

export default  Social

