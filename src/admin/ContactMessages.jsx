import { useEffect, useState } from "react";
import axios from "axios";
import { FaEnvelopeOpenText } from "react-icons/fa";
import "../css/ContactMessages.css";

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = () => {
    setLoading(true);

    axios
      .get("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/contact")
      .then((res) => {
        setMessages(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const deleteMessage = (id) => {
    if (window.confirm("Delete this message?")) {
      axios
        .delete(`https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/contact/${id}`)
        .then(() => {
          alert("Message Deleted Successfully");
          loadMessages();
        })
        .catch((err) => {
          console.log(err);
          alert("Unable to delete message");
        });
    }
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="messages-container">
      <div className="heading">
        <h1>Contact Messages</h1>
      </div>

      {loading ? (
        <div className="table-wrapper">
          <table className="messages-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(4)].map((_, i) => (
                <tr key={i} className="skeleton-row">
                  <td colSpan="6">
                    <div className="skeleton-bar"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : messages.length === 0 ? (
        <div className="empty-state">
          <FaEnvelopeOpenText />
          <p>No messages found.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="messages-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((msg, index) => (
                <tr
                  key={msg.contactId}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <td data-label="ID">{msg.contactId}</td>

                  <td data-label="Name">{msg.name}</td>

                  <td data-label="Email">{msg.email}</td>

                  <td data-label="Subject">{msg.subject}</td>

                  <td data-label="Message">
                    <div
                      className={`message-text ${
                        expandedId === msg.contactId ? "expanded" : ""
                      }`}
                      onClick={() => toggleExpand(msg.contactId)}
                    >
                      {msg.message}
                    </div>
                  </td>

                  <td data-label="Delete">
                    <button
                      className="delete-btn"
                      onClick={() => deleteMessage(msg.contactId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ContactMessages;