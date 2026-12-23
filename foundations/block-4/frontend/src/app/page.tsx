"use client";

import { useEffect, useState } from "react";

type MessageResponse = {
  id: number;
  message: string;
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    fetch(`${apiUrl}/api/message`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load the database message");
        }
        return response.json();
      })
      .then((data: MessageResponse) => {
        setMessage(data.message);
      })
      .catch(() => {
        setError("Unable to connect to the API. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
        background: "#f4f7fb",
        color: "#172033",
      }}
    >
      <section
        style={{
          maxWidth: "600px",
          width: "100%",
          padding: "40px",
          background: "white",
          borderRadius: "16px",
          textAlign: "center",
          boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h1>Hello World!</h1>
        <p>My first full-stack application</p>

        {loading && <p>Loading message from database...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {message && (
          <h2 style={{ color: "#087f5b", marginTop: "24px" }}>
            {message}
          </h2>
        )}

        <p style={{ marginTop: "32px", color: "#667085" }}>
          Frontend: Next.js | Backend: FastAPI | Database: PostgreSQL
        </p>
      </section>
    </main>
  );
}