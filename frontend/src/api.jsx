import axios from 'axios';


const API_URL = "http://localhost:3000/api/media";

export const getAllMedia = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getMedia = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const postMedia = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(API_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

export const updateMedia = async (id, file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.patch(`${API_URL}/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

export const deleteMedia = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return res.data;
};


