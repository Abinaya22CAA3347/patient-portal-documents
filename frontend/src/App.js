import React, { useEffect, useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

function App() {
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);

  const fetchDocuments = async () => {
    const res = await fetch(`${API_BASE}/documents`);
    const data = await res.json();
    setDocuments(data);
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please choose a file");
      return;
    }

    if (file.type !== "application/pdf") {
      alert("Only PDF files allowed");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${API_BASE}/documents/upload`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (res.ok) {
      alert("File uploaded");
      setFile(null);
      document.getElementById("fileInput").value = "";
      fetchDocuments();
    } else {
      alert(data.error || "Upload failed");
    }
  };

  const handleDownload = (id) => {
    window.location.href = `${API_BASE}/documents/${id}`;
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;

    const res = await fetch(`${API_BASE}/documents/${id}/delete`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (res.ok) {
      alert("Deleted");
      fetchDocuments();
    } else {
      alert(data.error || "Delete failed");
    }
  };

  return (
    <div className="container">
      <h1>Patient Medical Document Portal</h1>

      <div className="upload-section">
        <input
          id="fileInput"
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
        />
        <button onClick={handleUpload}>Upload PDF</button>
      </div>

      <h2>Uploaded Documents</h2>
      {documents.length === 0 ? (
        <p>No documents uploaded yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Filename</th>
              <th>Size (KB)</th>
              <th>Uploaded At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.filename}</td>
                <td>{(doc.filesize / 1024).toFixed(2)}</td>
                <td>{new Date(doc.created_at).toLocaleString()}</td>
                <td>
                  <button onClick={() => handleDownload(doc.id)}>
                    Download
                  </button>
                  <button
                    className="danger"
                    onClick={() => handleDelete(doc.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;