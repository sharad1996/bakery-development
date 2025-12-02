


import React from 'react'

const User = () => {


  const getData = JSON.parse(localStorage.getItem("userinfo"));

  //console.log(getData) ;



  return (
    <div>
    Welcome to  User Dashbord ;

      <div className='border w-100 h-40 flex flex-col justify-center items-center'>
            <h1>Name : {getData.name}</h1>
            <p>Email :{getData.email}</p>
            <h3>Role : {getData.role}</h3>
      </div>

    </div>
  )
}

export default User
