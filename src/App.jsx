import React, { useEffect, useState } from 'react'
import axios from 'axios';
export default function App() {
  let [mydata, setData] = useState([]);
  useEffect(() => {
    axios.get('  http://localhost:4030/products').then((res) => {
      // console.log(res.data);
      setData(res.data);
    })
  }, [])
  return (
    <>
      <div>Let Learn Deployment</div>
      {mydata.map((cv) => {
        return <div key={cv.id}>
          <h3>{cv.id}</h3>
          <h3>{cv.title}</h3>
        </div>
      })}
    </>

  )
}
