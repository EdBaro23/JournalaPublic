import React, { useEffect, useState } from "react";

// Define the structure of a single response
interface Response {
  id: number;
  prompt: string;
  response: string;
  createdAt: string; // Use `Date` if you parse the date
}

export default function ResponseList() {
  // Explicitly type the responses state
  const [responses, setResponses] = useState<Response[]>([]);

  useEffect(() => {
    const fetchResponses = async () => {
      try {
        const res = await fetch("/api/gpt"); // Ensure your API endpoint is correct
        const data = await res.json();
        if (data.success) {
          setResponses(data.data); // Update the responses state
        }
      } catch (error) {
        console.error("Error fetching responses:", error);
      }
    };

    fetchResponses();
  }, []);

  return (
    <div>
      <h2>Previous Responses</h2>
      <ul>
        {responses.map((response) => (
          <li key={response.id}>
            <strong>Prompt:</strong> {response.prompt}
            <br />
            <strong>Response:</strong> {response.response}
          </li>
        ))}
      </ul>
    </div>
  );
}
