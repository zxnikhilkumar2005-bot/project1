
import React from 'react'

const page = async () => {

    let res = await fetch('https://fakestoreapi.com/products')
    let data = await res.json()


    return (
        <div className='p-6'>
            <h1> all product lists here </h1>


            <div> {data.map(elem => <h1> {elem.title} </h1>)} </div>
        </div>
    )
}

export default page
