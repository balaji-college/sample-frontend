import React from 'react'
import axios from 'axios'
import "./App.css"
import { useState } from 'react'
export default function App() {

  const [name, setname] = useState("")
  const [country, setcountry] = useState("")
  const [state, setstate] = useState("")
  const [condition, setcondition] = useState("insert")
  const [feedbacks, setfeedbacks] = useState([])
  const BASE_URL = import.meta.env.VITE_API_URL;

  const save = async (e) => {

    e.preventDefault();

    if (name === "" || country === "" || state === "") {
      alert("fill all the details");
      return;
    }

    const data = { name, country, state };

    try {
      const res = await axios.post(`${BASE_URL}/insertdata`, data);
      console.log(res);
      setname("");
      setcountry("");
      setstate("");
    } catch (err) {
      console.log(err);
    }
  }

  const retrieve = async () => {
    try {
      setcondition("view")
      const res = await axios.get(`${BASE_URL}/getdata`);
      console.log(res.data);
      setfeedbacks(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className='main'>
      {condition === "insert" ? (
        <div className='form-container'>
          <h1>Registration form</h1>
          <form onSubmit={(e) => save(e)} className='regisform'>
            <label> Full name</label>
            <input type="text" value={name} onChange={(e) => setname(e.target.value)} />
            <label> country</label>
            <input type="text" value={country} onChange={(e) => setcountry(e.target.value)} />
            <label> state</label>
            <input type="text" value={state} onChange={(e) => setstate(e.target.value)} />
            <button>Submit</button>
            <button type="button" onClick={retrieve}>view</button>
          </form>
        </div>
      ) : (
        <div className='form-container'>
          <h1>Feedback completed list</h1>
          <div>
            {feedbacks.map(it => (
              <li> {it.name} {it.country} {it.state}</li> 
            ))}
          </div>
          <button onClick={() => setcondition("insert")}>back</button>
        </div>
      )}
    </div>
  )
}
