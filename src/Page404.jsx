import React from 'react'
import { Link } from 'react-router-dom'

const Page404 = () => {
    return (
        <div className='text-center mt-24'>
            <h1 className='text-red-600 mb-4 text-[25px] font-bold'>This page not found</h1>
            <Link to="/" className="bg-red-500 p-2 px-5 rounded-[5px] text-white font-bold">Back</Link>
        </div>
    )
}

export default Page404
