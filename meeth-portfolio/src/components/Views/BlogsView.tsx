import { blogs } from '../../data';
import { Panel, ViewShell } from './ViewShell';

/** Blog list accepts URL-only entries; richer metadata is optional. */
export function BlogsView() {
  return (
    <ViewShell catalogNumber="MR-009" title="Blogs">
      {blogs.length === 0 ? (
        <Panel>
          <div className="label-xs" style={{ marginBottom: 8 }}>IN THE WORKS</div>
          <p style={{ fontSize: '0.82rem', color: 'var(--mid)', lineHeight: 1.8 }}>
            Coming soon.
          </p>
        </Panel>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {blogs.map((blog) => (
            <Panel key={blog.url}>
              {blog.date && (
                <div className="catalog" style={{ marginBottom: 8 }}>{blog.date}</div>
              )}
              <a
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: 700 }}
              >
                {blog.title ?? 'Read blog'} ↗
              </a>
              {blog.excerpt && (
                <p style={{ marginTop: 8, fontSize: '0.72rem', color: 'var(--mid)', lineHeight: 1.75 }}>
                  {blog.excerpt}
                </p>
              )}
            </Panel>
          ))}
        </div>
      )}
    </ViewShell>
  );
}
