import { useEffect, useState } from "react";
import * as signalR from "@microsoft/signalr";
import axios from "axios";

function Chat() {
  const [projectId] = useState(1);
  const [userId] = useState(1);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    loadMessages();

    const connection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5054/chatHub")
      .withAutomaticReconnect()
      .build();

    connection.start()
      .then(() => {
        connection.invoke("JoinProject", projectId);
      })
      .catch(err => console.log(err));

    connection.on(
      "ReceiveMessage",
      (userId, message, sentAt) => {
        setMessages(prev => [
          ...prev,
          {
            userId,
            message,
            sentAt
          }
        ]);
      }
    );

    return () => {
      connection.stop();
    };
  }, []);

  const loadMessages = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5054/api/Chat/project/${projectId}`
      );

      setMessages(response.data);
    }
    catch (error) {
      console.log(error);
    }
  };

  const sendMessage = async () => {
    if (message.trim() === "") return;

    await axios.post(
      "http://localhost:5054/api/Chat/send",
      {
        projectId,
        userId,
        message
      }
    );

    setMessage("");

    loadMessages();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Project Chat</h1>

      <div
        style={{
          border: "1px solid black",
          padding: "10px",
          height: "300px",
          overflowY: "scroll"
        }}
      >
        {messages.map((msg, index) => (
          <div key={index}>
            <b>User {msg.userId}:</b> {msg.message}
          </div>
        ))}
      </div>

      <br />

      <input
        type="text"
        value={message}
        placeholder="Type Message"
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        onClick={sendMessage}
        style={{ marginLeft: "10px" }}
      >
        Send
      </button>
    </div>
  );
}

export default Chat;
