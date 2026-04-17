function UserDetails({ user }) {
  if (!user) {
    return <h3>Select a user to view details</h3>;
  }

  return (
    <div
      style={{
        padding: "20px",
        background: "#f9f9f9",
        borderRadius: "8px"
      }}
    >
      <h2>👤 User Details</h2>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>

      <h3>📍 Address</h3>
      <p><strong>Street:</strong> {user.address.street}</p>
      <p><strong>City:</strong> {user.address.city}</p>
      <p><strong>Zipcode:</strong> {user.address.zipcode}</p>
    </div>
  );
}

export default UserDetails;