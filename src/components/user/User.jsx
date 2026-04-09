import React from "react";
import { useLoaderData } from "react-router";

const User = () => {
  const singleData = useLoaderData();
  console.log(singleData);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          border: "1px solid darkred",
          outline: "1px solid darkgreen",
          outlineOffset: "4px",
          padding: "16px",
          borderRadius: "4px",
          marginTop: "120px",
        }}
      >
        <h2>Name : {singleData.name}</h2>
        <h3>Username : {singleData.username}</h3>
        <p>Company : {singleData.company.name}</p>
        <p>Website : {singleData.website}</p>
        <p>Email : {singleData.email}</p>
        <p>Phone : {singleData.phone}</p>
      </div>
    </div>
  );
};

export default User;
