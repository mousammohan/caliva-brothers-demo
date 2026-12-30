export const metadata = { title: 'Journal – Caliva Brothers' };
const posts = ['How to style a chronograph', 'Sneaker care, the short version', 'Everyday carry essentials'];
export default function Journal() {
  return (
    <div className="page">
      <h1 className="display">Journal</h1>
      <div className="journal-grid" style={{ marginTop: '2rem' }}>
        {posts.map((t, i) => (
          <article key={t}>
            <div className="wide-media display" style={{ margin: 0, aspectRatio: '4/3' }}>Journal</div>
            <p className="mono grey" style={{ marginTop: '1rem' }}>2026 · Guide</p>
            <h3 className="display" style={{ fontSize: '1.7rem', marginTop: '.4rem' }}>{t}</h3>
          </article>
        ))}
      </div>
    </div>
  );
}
