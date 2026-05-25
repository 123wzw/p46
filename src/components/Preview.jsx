import React, { memo, useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({
  breaks: true,
  gfm: true
});

function Preview({ content }) {
  const sanitizedHtml = useMemo(() => {
    if (!content) return '';
    const html = marked.parse(content);
    return DOMPurify.sanitize(html);
  }, [content]);

  return (
    <div className="preview-wrapper">
      <div
        className="preview-content"
        dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
      />
    </div>
  );
}

export default memo(Preview);
