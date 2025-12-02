import React, { useEffect, useState } from "react";
import { getAllMedia, deleteMedia } from "../api";

export default function MediaList() {
  const [media, setMedia] = useState([]);

  const fetchMedia = async () => {
    const data = await getAllMedia();
    setMedia(data);
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleDelete = async (id) => {
    await deleteMedia(id);
    fetchMedia();
  };

  return (
    <div>
      {media.map((item) => (
        <div key={item._id}>
          {item.fileType === "image" ? (
            <img src={item.url} alt="" width="200" />
          ) : (
            <video src={item.url} controls width="300" />
          )}
          <button onClick={() => handleDelete(item._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
