import React, { useState, useEffect } from "react";
import axios from "axios";

function TestUsers() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("Status: Knocking on backend door...");

  // The cage is locked! The empty array [] ensures this only runs ONE time.
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5505/api/user/getallusers",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        
        // If it works, save the data and change the status text
        setUsers(response.data);
        setStatus("✅ SUCCESS: The backend answered!");
      } catch (error) {
        // If it fails, print the exact error to the screen
        console.error("Test failed:", error);
        setStatus(`❌ ERROR: ${error.response?.data || error.message}`);
      }
    };

    fetchUsers();
  }, []); 

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Backend Connection Test</h1>
      <h2 style={{ color: status.includes("SUCCESS") ? "green" : "red" }}>
        {status}
      </h2>
      
      <hr />
      
      <h3>Raw Data from MongoDB:</h3>
      {/* This <pre> tag prints the raw data exactly like Thunder Client does! */}
      <pre style={{ background: "#222", color: "#0f0", padding: "20px", borderRadius: "10px", overflowX: "auto" }}>
        {users.length === 0 ? "No data yet..." : JSON.stringify(users, null, 2)}
      </pre>
    </div>
  );
}

export default TestUsers;