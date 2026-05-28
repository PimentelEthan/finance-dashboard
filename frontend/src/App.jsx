import { useEffect, useState } from "react";
import API from "./services/api";

function App() {
  const [message, setMessage] = useState("Checking connection...");

  useEffect(() => {
    API.get("/health")
      .then((res) => {
        setMessage(res.data.message);
      })
      .catch(() => {
        setMessage("Could not connect to backend");
      });
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Smart Finance Dashboard</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;