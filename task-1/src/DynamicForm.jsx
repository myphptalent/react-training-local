import { useState } from "react";

function DynamicForm() {

  const [formData, setFormData] = useState({
    fname: "",
    email: ""
  });

  const handleChange = (e) => {
    //console.log('Hello, handleChange',e.target, 'Name:', e.target.name, 'Value:', e.target.value);
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };
//console.log('Hello, form data:', formData);
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Name: ${formData.fname} | Email: ${formData.email}`);
  };

  return (
    <div className="card">
      <h2>Dynamic Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fname"
          placeholder="Enter Name"
          value={formData.fname}
          onChange={handleChange}
        />
        <br /><br />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />
        <button type="submit"> Submit </button>
      </form>
      <h3>Preview</h3>
      <p>Name: {formData.fname}</p>
      <p>Email: {formData.email}</p>
    </div>
  );
}

export default DynamicForm;