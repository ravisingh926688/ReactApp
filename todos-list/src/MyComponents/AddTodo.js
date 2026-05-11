import React, { useState } from "react";

export default function AddTodo(props) {
 const[title,setTitle] = useState("");
 const[desc,setDesc] = useState("");
 const submit = (e) => {
  e.preventDefault();
  if(!title || !desc){
    alert("Title or Description cannot be blank");
  }
  props.addTodo(title,desc);
 }

  return (
    <div className="container my-3">
        <h3>Add a Todo</h3>
      <form onSubmit={submit}>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Title</label>
    <input type="text" value={title} className="form-control" onChange={(e)=>{setTitle(e.target.value)}} id="title" aria-describedby="emailHelp"/>
  </div>
  <div className="mb-3">
    <label htmlFor="desc" className="form-label">Description</label>
    <input type="text" value={desc}  onChange={(e)=>{setDesc(e.target.value)}} className="form-control" id="desc"/>
  </div>
  <button type="submit" className="btn btn-sm btn-success">Submit</button>
</form>
    </div>
  );
}