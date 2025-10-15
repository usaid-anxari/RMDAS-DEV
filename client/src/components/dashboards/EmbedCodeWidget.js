import React, { useState } from "react";

const EmbedCodeWidget = () => {
  const embedCode = `<script src="https://cdn.credentialflow.com/embed.js" data-user-id="USER_UNIQUE_ID" async></script>`;
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card h-100">
      <div className="card-header">
        <h5 className="mb-0">Add to Your Website</h5>
      </div>
      <div className="card-body">
        <p className="text-muted small">Copy and paste this code into your website's HTML.</p>
        <pre className="bg-light p-2 rounded" style={{fontSize: '0.8em'}}>
          {embedCode}
        </pre>
        <button 
          onClick={copyToClipboard} 
          className="btn btn-primary w-100"
        >
          {copied ? '✓ Copied!' : 'Copy Embed Code'}
        </button>
      </div>
    </div>
  );
};

export default EmbedCodeWidget;