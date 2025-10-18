import { useEffect, useState } from "react";
import axios from "axios";

export default function CrudFrontend() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  
  // NEW STATE for Update feature
  const [editId, setEditId] = useState(null); // ID of the user currently being edited
  const [editName, setEditName] = useState(""); // Input value for the edit form

  // NOTE: I've updated the URL from 5100 to 5000 for standard practice, 
  // but you can change it back to 5100 if your backend is running there.
  const apiUrl = "http://localhost:5100/users"; 

  const fetchUsers = async () => {
    try {
      const res = await axios.get(apiUrl);
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      // Optional: Add a state to show an error message to the user
    }
  };

  const addUser = async () => {
    try {
      await axios.post(apiUrl, { name });
      setName("");
      fetchUsers();
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${apiUrl}/${id}`);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };
  
  // NEW FUNCTION: Start the editing process
  const startEdit = (user) => {
    setEditId(user.id);
    setEditName(user.name);
  };
  
  // NEW FUNCTION: Send the updated name to the backend (PUT request)
  const saveEdit = async () => {
    try {
      await axios.put(`${apiUrl}/${editId}`, { name: editName });
      
      // Reset edit state and refresh the list
      setEditId(null);
      setEditName("");
      fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };
  
  // NEW FUNCTION: Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h3>CRUD Frontend</h3>
      {/* Add New User Input */}
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter user name"
        />
        <button className="btn btn-primary" onClick={addUser} style={{marginLeft:'5px'}}>Add</button>
      </div>

      {/* User List */}
      <ul className="list-group mt-3">
        {users.map((u) => (
          <li 
            key={u.id} 
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            
            {editId === u.id ? (
              // EDIT MODE (Conditional Rendering)
              <div className="d-flex w-100">
                <input
                  type="text"
                  className="form-control me-2"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{marginRight: '5px'}}
                />
                <button 
                  className="btn btn-success btn-sm me-2" 
                  onClick={saveEdit}
                  style={{marginRight: '5px'}}
                >
                  Save
                </button>
                <button 
                  className="btn btn-secondary btn-sm" 
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              </div>
            ) : (
              // VIEW MODE
              <>
                <span style={{flexGrow: 1}}>{u.name}</span>
                <div>
                  <button 
                    className="btn btn-info btn-sm me-2" 
                    onClick={() => startEdit(u)}
                    style={{marginRight:'5px'}}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger btn-sm" 
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}