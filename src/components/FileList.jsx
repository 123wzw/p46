import React from 'react';

function FileList({ files, currentFile, onFileSelect }) {
  if (files.length === 0) {
    return (
      <div className="file-list empty">
        <p>文件夹中没有 Markdown 文件</p>
      </div>
    );
  }

  return (
    <div className="file-list">
      {files.map((file) => (
        <div
          key={file.path}
          className={`file-item ${currentFile?.path === file.path ? 'active' : ''}`}
          onClick={() => onFileSelect(file)}
        >
          📄 {file.name}
        </div>
      ))}
    </div>
  );
}

export default FileList;
