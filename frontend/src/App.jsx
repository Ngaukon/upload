import React from "react";
import UploadForm from "./components/UploadForm";
import MediaList from "./components/MediaList";

function App() {
  const [refresh, setRefresh] = React.useState(false);

  return (
    <div>
      <h1>Media App</h1>
      <UploadForm onUpload={() => setRefresh(!refresh)} />
      <MediaList key={refresh} />
    </div>
  );
}

export default App;
