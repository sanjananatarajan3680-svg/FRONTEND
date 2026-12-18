
import {
  FileText,
  Download,
  LockKeyhole,
  Send,
  CalendarDays
} from 'lucide-react';

import StatusBadge from './StatusBadge';

export default function DocumentCard({
  doc,
  onRequest,
  onDownload,
  admin = false,
  onDelete
}) {
  const size = doc.fileSize
    ? `${(doc.fileSize / 1024 / 1024).toFixed(2)} MB`
    : 'File';

  return (
    <article className="document-card">

      <div className="doc-icon">
        <FileText size={22} />
      </div>

      <div className="doc-info">

        <div className="doc-title-row">
          <h3>{doc.title}</h3>
          <StatusBadge status={admin ? 'ADMIN' : doc.accessStatus} />
        </div>

        <p>
          {doc.description || 'No description provided.'}
        </p>

        <div className="doc-meta">
          <span>{doc.category || 'General'}</span>
          <span>·</span>
          <span>{size}</span>
          <span>·</span>

          <span>
            <CalendarDays size={13} />
            {doc.uploadedAt
              ? new Date(doc.uploadedAt).toLocaleDateString()
              : 'Recently added'}
          </span>
        </div>

      </div>

      <div className="doc-actions">

        {admin ? (
          <>
            <button
              className="button button-dark small"
              onClick={() => onDownload(doc)}
            >
              <Download size={15} />
              Download
            </button>

            {onDelete && (
              <button
                className="icon-button danger"
                title="Delete document"
                onClick={() => onDelete(doc.id)}
              >
                Remove
              </button>
            )}
          </>
        ) : doc.downloadable ? (
          <button
            className="button button-dark small"
            onClick={() => onDownload(doc)}
          >
            <Download size={15} />
            Download
          </button>
        ) : doc.accessStatus === 'PENDING' ? (
          <button
            className="button button-muted small"
            disabled
          >
            <LockKeyhole size={15} />
            Awaiting
          </button>
        ) : (
          <button
            className="button button-outline small"
            onClick={() => onRequest(doc.id)}
          >
            <Send size={15} />
            {doc.accessStatus === 'REJECTED'
              ? 'Request again'
              : 'Request access'}
          </button>
        )}

      </div>

    </article>
  );
}
