import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState([]);
  const [model, setModel] = useState(false);
  const [userData, setUserData] = useState({ name: "", age: "", City: "" });

  const getAllUsers = async () => {
    const url = await fetch("http://localhost:8000/Users");
    const data = await url.json();
    setUsers(data);
    setFilter(data);
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const handleSearch = (e) => {
    const text = e.target.value.toLowerCase();
    const filteredData = users.filter(
      (item) =>
        item.name.toLowerCase().includes(text) ||
        item.City.toLowerCase().includes(text)
    );
    setFilter(filteredData);
  };

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm(
      "Are you Sure you want to delete this user"
    );

    if (isConfirmed) {
      await axios.delete(`http://localhost:8000/Users/${id}`).then((res) => {
        setUsers(res.data);
        setFilter(res.data);
      });
    }
  };

  const handleAdd = () => {
    setUserData({ name: "", age: "", City: "" });
    setModel(true);
  };

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userData.id) {
      await axios
        .patch(`http://localhost:8000/Users/${userData.id}`, userData)
        .then((res) => {
          console.log(res);
        });
      setModel(false);
    } else {
      await axios.post("http://localhost:8000/Users", userData).then((res) => {
        console.log(res);
      });
    }

    getAllUsers();
  };

  const handleUpdateRecord = (item) => {
    setUserData(item);
    setModel(true);
  };

  return (
    <div className="app-container">
      <h2>CRUD Application with React.js Frontend and Node.js Backend</h2>

      <div className="input-container">
        <input
          type="text"
          id="input"
          placeholder="Search Here"
          onChange={handleSearch}
        />
        <button className="btn add" onClick={handleAdd}>
          Add Record
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Age</th>
              <th>City</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {filter &&
              filter.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.age}</td>
                  <td>{item.City}</td>
                  <td>
                    <button
                      className="btn edit"
                      onClick={() => {
                        handleUpdateRecord(item);
                      }}
                    >
                      Edit
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn delete"
                      onClick={() => {
                        handleDelete(item.id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {model && (
        <div className="model">
          <div className="model-content">
            <h2>
              {userData.id ? "Update Record" : "Add Record"}
              <span
                onClick={() => {
                  setModel(false);
                }}
              >
                &times;
              </span>
            </h2>

            <label htmlFor="name">Full name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={userData.name}
              onChange={handleChange}
            />
            <label htmlFor="age">Age</label>
            <input
              type="text "
              id="age"
              name="age"
              value={userData.age}
              onChange={handleChange}
            />
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="City"
              value={userData.City}
              onChange={handleChange}
            />
            <button className="btn add" onClick={handleSubmit}>
              {userData.id ? "Update Record" : "Add Record"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
