import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { uploadFile, getDocuments, deleteDocument } from '../services/api';
import './Upload.css';

function Upload({ onLogout }) {
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await getDocuments();
      setDocuments(response.data.documents);
    } catch (err) {
      console.error('Error fetching documents:', err);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (validTypes.includes(selectedFile.type)) {
        setFile(selectedFile);
        setMessage({ type: '', text: '' });
      } else {
        setMessage({ type: 'error', text: 'Only PDF and DOC/DOCX files are allowed' });
        setFile(null);
      }
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage({ type: 'error', text: 'Please select a file' });
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      await uploadFile(formData);
      setMessage({ type: 'success', text: 'File uploaded successfully!' });
      setFile(null);
      e.target.reset();
      fetchDocuments();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Upload failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await deleteDocument(id);
        setMessage({ type: 'success', text: 'Document deleted successfully' });
        fetchDocuments();
      } catch (err) {
        setMessage({ type: 'error', text: 'Failed to delete document' });
      }
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="upload-container">
      <nav className="navbar">
        <h2>DOC AI</h2>
        <div className="navbar-right">
          <span>Welcome, {user.username}</span>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/chat">Chat</Link>
          <button onClick={onLogout} className="btn btn-danger">Logout</button>
        </div>
      </nav>
      <div className="container">
        <div className="upload-content">
          <h1>Upload Documents</h1>
          {message.text && (
            <div className={message.type === 'error' ? 'error-message' : 'success-message'}>
              {message.text}
            </div>
          )}
          <div className="upload-section">
            <form onSubmit={handleUpload} className="upload-form">
              <div className="file-input-wrapper">
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx"
                  id="file-input"
                />
                <label htmlFor="file-input" className="file-input-label">
                  📁 {file ? file.name : 'Choose a file'}
                </label>
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Uploading...' : 'Upload File'}
              </button>
            </form>
          </div>

          <div className="documents-section">
            <h2>Your Documents</h2>
            {documents.length === 0 ? (
              <p className="no-documents">No documents uploaded yet</p>
            ) : (
              <div className="documents-grid">
                {documents.map((doc) => (
                  <div key={doc._id} className="document-card">
                    <div className="document-icon">
                      {doc.mimetype === 'application/pdf' ? '📄' : '📝'}
                    </div>
                    <div className="document-info">
                      <h3>{doc.originalName}</h3>
                      <p className="document-size">{formatFileSize(doc.size)}</p>
                      <p className="document-date">
                        {new Date(doc.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(doc._id)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Upload;
