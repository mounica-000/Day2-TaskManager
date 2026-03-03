import { useState, useEffect } from "react";

export default function App() {
  const [serverStatus, setServerStatus] = useState("Checking connection...");

  useEffect(() => {
    // To test the GET request and the CORS setup
    fetch("http://localhost:3000/api/health")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => setServerStatus(data.status))
      .catch((err) =>
        setServerStatus("Failed to connect to server: " + err.message),
      );
  }, []);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 text-center">
          <h1>React/Node Boilerplate</h1>
          <div
            className={`alert ${serverStatus === "Server is running" ? "alert-success" : "alert-danger"}`}
          >
            Backend Status: {serverStatus}
          </div>
        </div>
      </div>
    </div>
  );
}
