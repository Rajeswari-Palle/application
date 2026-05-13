import axios from "axios";
import React, { useState } from "react";

function AddUser() {
  let initialState = {
    name: "",
    userName: "",
    email: "",
  };
  const [user, setUser] = useState(initialState);

  const { name, userName, email } = user;

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onSubmit = async () => {
    console.log(user);
    const { name, email } = user;
    let res = await axios.post("http://localhost:8080/api/users", {
      name,
      email,
    });
    console.log(res);
    setUser(initialState);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">Register User</h2>
          <div className="mb-3">
            <label htmlFor="Name" className="form-label">
              Name
            </label>
            <input
              type={"text"}
              className="form-control"
              placeholder="Enter your Name"
              name="name"
              value={name}
              onChange={(e) => onInputChange(e)}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="UserName" className="form-label">
              UserName
            </label>
            <input
              type={"text"}
              className="form-control"
              placeholder="Enter your userName"
              name="userName"
              value={userName}
              onChange={(e) => onInputChange(e)}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="Email" className="form-label">
              Email
            </label>
            <input
              type={"text"}
              className="form-control"
              placeholder="Enter your Email..."
              name="email"
              value={email}
              onChange={(e) => onInputChange(e)}
            />
          </div>
          <button
            onClick={onSubmit}
            type="submit"
            className="btn btn-outline-primary"
          >
            Submit
          </button>
          <button type="cancel" className="btn btn-outline-danger mx-2">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddUser;
