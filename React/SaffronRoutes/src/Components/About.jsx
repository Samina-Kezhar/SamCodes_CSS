import React from 'react'

function About({ about }) {
  return (
    <div className="col-md-3 mb-3">
      <div className="p-3 rounded h-100" style={{ border: "1px solid #f0a35a" }}>
        <img src={about.icon} alt="" width="32" height="32" />
        <h5 className="mt-3">{about.title}</h5>
        <p>{about.text}</p>
      </div>
    </div>
  )
}

export default About