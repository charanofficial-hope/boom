import React from 'react'

const meeting = async({params}: {params: {id: string}}) => {
    const {id} = await params; 
    return (
    <div>meeting {id}</div>
  )
}

export default meeting

// params is a form of gift 
// to open the gift you must use await 