import { useEffect, useState } from "react";
import UserDetails from "./UserDetails";

function UserList() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // Fetch API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ display: "flex", padding: "20px" }}>
      
      {/* User List */}
      <div style={{ width: "40%", marginRight: "20px" }}>
        <h2>📋 Users</h2>

        {users.map((user) => (
          <div
            key={user.id}
            onClick={() => setSelectedUser(user)}
            style={{
              padding: "10px",
              margin: "5px 0",
              cursor: "pointer",
              background:
                selectedUser?.id === user.id ? "#d1e7ff" : "#f0f0f0",
              borderRadius: "5px"
            }}
          >
            {user.name}
          </div>
        ))}
      </div>

      {/* User Details (Child Component) */}
      <div style={{ width: "60%" }}>
        <UserDetails user={selectedUser} />
      </div>

    </div>
  );
}

export default UserList;