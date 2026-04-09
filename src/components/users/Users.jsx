import React from "react";
import { Link, useLoaderData } from "react-router";

const Users = () => {
  const data = useLoaderData();
  return (
    <div>
      {data.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid black",
            padding: "16px",
            borderRadius: "4px",
            margin: "12px",
          }}
        >
          <h2>{item.name}</h2>
          <p>{item.username}</p>
          <small>{item.email}</small>
          <div style={{ marginTop: "16px" }}>
            <Link to={`/users/${item.id}`}>
              <button type="button">Show details</button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Users;
