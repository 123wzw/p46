import React, { useState, useEffect, useCallback } from 'react';
import FileList from './components/FileList.jsx';
import Editor from './components/Editor.jsx';
import Preview from './components/Preview.jsx';
import useDebounce from './hooks/useDebounce.js';
import useTheme from './hooks/useTheme.js';

function App() {
  const [currentFolder, setCurrentFolder] = useState(null);
  const [files, setFiles] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);
  const [content, setContent] = useState('');
  const [originalContent, setOriginalContent] = useState('');
  const [saved, setSaved] = useState(true);

  const debouncedContent = useDebounce(content, 300);
  const { theme, toggleTheme } = useTheme();

  const loadFolder = useCallback(async (folderPath) => {
    const result = await window.electronAPI.readFolder(folderPath);
    if (result.success) {
      setCurrentFolder(folderPath);
      setFiles(result.files);
    }
  }, []);

  const handleOpenFolder = async () => {
    const result = await window.electronAPI.openFolderDialog();
    if (result.success) {
      loadFolder(result.folderPath);
    }
  };

  const handleFileSelect = async (file) => {
    if (currentFile && !saved) {
      await handleSave();
    }
    const result = await window.electronAPI.readFile(file.path);
    if (result.success) {
      setCurrentFile(file);
      setContent(result.content);
      setOriginalContent(result.content);
      setSaved(true);
    }
  };

  const handleContentChange = (newContent) => {
    setContent(newContent);
    setSaved(false);
  };

  const handleSave = useCallback(async () => {
    if (currentFile) {
      const result = await window.electronAPI.saveFile(currentFile.path, content);
      if (result.success) {
        setOriginalContent(content);
        setSaved(true);
      }
    }
  }, [currentFile, content]);

  const handleCreateFile = async () => {
    if (currentFolder) {
      const fileName = prompt('请输入文件名（例如：note.md）：');
      if (fileName) {
        const result = await window.electronAPI.createFile(currentFolder, fileName);
        if (result.success) {
          loadFolder(currentFolder);
          const newFile = { name: fileName, path: result.path };
          handleFileSelect(newFile);
        }
      }
    }
  };

  useEffect(() => {
    if (!saved) {
      const timer = setTimeout(() => {
        handleSave();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [content, saved, handleSave]);

  return (
    <div className="app">
      <div className="sidebar">
        <div className="sidebar-header">
          <button onClick={handleOpenFolder} className="btn">
            📂 打开文件夹
          </button>
          <button onClick={handleCreateFile} className="btn" disabled={!currentFolder}>
            ➕ 新建文件
          </button>
          <button onClick={toggleTheme} className="btn btn-theme-toggle">
            {theme === 'light' ? '🌙 暗黑模式' : '☀️ 明亮模式'}
          </button>
        </div>
        <div className="folder-path">
          {currentFolder ? `📁 ${currentFolder}` : '请选择一个文件夹'}
        </div>
        <FileList
          files={files}
          currentFile={currentFile}
          onFileSelect={handleFileSelect}
        />
      </div>
      <div className="main-content">
        <div className="editor-container">
          <div className="editor-header">
            {currentFile ? (
              <span>
                {currentFile.name}
                {!saved && <span className="unsaved-indicator"> ●</span>}
              </span>
            ) : (
              <span>请选择或创建一个文件</span>
            )}
          </div>
          <Editor
            content={content}
            onChange={handleContentChange}
            disabled={!currentFile}
          />
        </div>
        <div className="preview-container">
          <div className="preview-header">预览</div>
          <Preview content={debouncedContent} />
        </div>
      </div>
    </div>
  );
}

export default App;
