import React from 'react';

function Editor({ content, onChange, disabled }) {
  return (
    <div className="editor-wrapper">
      <textarea
        className="editor"
        value={content}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={disabled ? '请先选择或创建一个文件' : '在此输入 Markdown 内容...'}
        spellCheck={false}
      />
    </div>
  );
}

export default Editor;
