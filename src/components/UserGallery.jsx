import React,{ useState, useEffect } from "react";
import UserCard from "./UserCard";

function UserGallery(){
    const [users, setUsers] = useState([]);
     const [loading, setLoading] = useState(true);
     useEffect(() => {
         fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="gallery">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserGallery;