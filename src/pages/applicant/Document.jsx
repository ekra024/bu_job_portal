
import { useRef, useState } from "react";
import {
  FaFileAlt,
  FaFileUpload,
  FaPlus,
  FaTrash,
  
  FaImage,
  FaFilePdf,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
} from "react-icons/fa";

const documentTypes = [
  "Photograph",
  "Signature",
  "NID / Birth Certificate",
  "Academic Certificate",
  "Experience Certificate",
  "Research / Publication Document",
  "Other",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const allowedTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [documentType, setDocumentType] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    setError("");
    setSelectedFile(null);

    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      setError("Unsupported file type. Please upload PDF, JPG, PNG, DOC or DOCX.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = (e) => {
    e.preventDefault();

    if (!documentType || !selectedFile) {
      setError("Please select a document type and choose a file.");
      return;
    }

    const newDocument = {
      id: Date.now(),
      documentType,
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      uploadDate: new Date().toLocaleDateString(),
      verificationStatus: "Pending",
    };

    setDocuments((prev) => [newDocument, ...prev]);

    setDocumentType("");
    setSelectedFile(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (confirmed) {
      setDocuments((prev) =>
        prev.filter((document) => document.id !== id)
      );
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Verified":
        return "bg-green-50 text-green-700";

      case "Rejected":
        return "bg-red-50 text-red-700";

      default:
        return "bg-yellow-50 text-yellow-700";
    }
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split(".").pop().toLowerCase();

    if (["jpg", "jpeg", "png"].includes(extension)) {
      return <FaImage className="text-purple-600" />;
    }

    if (extension === "pdf") {
      return <FaFilePdf className="text-red-600" />;
    }

    return <FaFileAlt className="text-blue-600" />;
  };

  const getStatusIcon = (status) => {
    if (status === "Verified") {
      return <FaCheckCircle />;
    }

    if (status === "Rejected") {
      return <FaExclamationCircle />;
    }

    return <FaClock />;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Document Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Upload and manage your personal, academic and professional documents.
        </p>
      </div>

      {/* Upload Section */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-600">
            <FaFileUpload />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Upload New Document
            </h2>
            <p className="text-sm text-gray-500">
              Select a document category and choose your file.
            </p>
          </div>
        </div>

        <form onSubmit={handleUpload} className="space-y-5">
          {/* Document Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Document Type *
            </label>

            <select
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select document type</option>

              {documentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* File Input */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Choose Document *
            </label>

            <div className="rounded-xl border-2 border-dashed border-gray-300 p-6 text-center transition hover:border-blue-400">
              <FaFileUpload className="mx-auto mb-3 text-3xl text-gray-400" />

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileChange}
                className="mx-auto block w-full max-w-xs text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-medium file:text-blue-700 hover:file:bg-blue-100"
              />

              <p className="mt-3 text-xs text-gray-500">
                Supported: PDF, JPG, PNG, DOC, DOCX
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Maximum file size: 5 MB
              </p>
            </div>

            {selectedFile && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                <FaFileAlt />
                <span className="min-w-0 flex-1 truncate">
                  {selectedFile.name}
                </span>
                <span className="shrink-0 text-xs">
                  {formatFileSize(selectedFile.size)}
                </span>
              </div>
            )}
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <FaPlus />
            Upload Document
          </button>
        </form>
      </div>

      {/* Document List */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              My Documents
            </h2>
            <p className="text-sm text-gray-500">
              All your uploaded documents in one place.
            </p>
          </div>

          <span className="text-sm font-medium text-gray-600">
            Total: {documents.length}
          </span>
        </div>

        {documents.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 px-5 py-12 text-center">
            <FaFileAlt className="mx-auto mb-4 text-4xl text-gray-300" />

            <h3 className="text-lg font-semibold text-gray-700">
              No Documents Uploaded
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Your uploaded documents will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
                  <th className="px-4 py-3 font-semibold">Document</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Upload Date</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {documents.map((document) => (
                  <tr
                    key={document.id}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">
                          {getFileIcon(document.fileName)}
                        </span>

                        <div className="min-w-0">
                          <p className="max-w-50 truncate font-medium text-gray-800">
                            {document.fileName}
                          </p>
                          <p className="text-xs text-gray-400">
                            {formatFileSize(document.fileSize)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {document.documentType}
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {document.uploadDate}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                          document.verificationStatus
                        )}`}
                      >
                        {getStatusIcon(document.verificationStatus)}
                        {document.verificationStatus}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(document.id)}
                        title="Delete document"
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Information */}
      <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Please upload accurate and valid documents.
          Verification status will be updated by the authorized office after
          document review.
        </p>
      </div>

      <p className="text-xs text-gray-400">
        Demo mode: Document information is currently stored in temporary
        frontend state. Actual file storage and verification will be
        implemented during backend integration.
      </p>
    </div>
  );
};

export default Documents;
