import react, { useState } from "react";
import { postMedia } from "../api";

export default function uploadForm({ onUpload }) {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const data = await postMedia(file);
    onUpload(data.media); // callback to parent to refresh list
    setFile(null);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button type="submit">Upload</button>
    </form>
  );
};
