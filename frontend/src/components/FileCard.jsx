function FileCard({ file }) {
  return (
    <div>
      <h2>{file.name}</h2>
      <p>{file.description}</p>
    </div>
  );
}
export default FileCard;