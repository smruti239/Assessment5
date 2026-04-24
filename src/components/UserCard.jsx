import React from "react";
function UserCard({ user }) {
    return (
        <div className="card">
             <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`}
              alt="avatar"
            />
            <h3>{user.name}</h3>
             <p><b>Name:</b> {user.name}</p>
             <p><b>Job Title:</b> Marketing</p>
             <p><b>Department:</b> Design</p>
             <p><b>Office Phone:</b> {user.phone}</p>
             <p><b>Mobile:</b> {user.phone}</p>
             <p><b>Email:</b> {user.email}</p>
        </div>
    );
}

export default UserCard;