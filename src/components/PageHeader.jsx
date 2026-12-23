/** Opening block for every page except the homepage. `visual` fills the right-hand side. */
export default function PageHeader({ title, lead, visual, children }) {
  return (
    <header className={`page-header${visual ? " page-header--visual" : ""}`}>
      <div className="container page-header__inner">
        <div>
          {children}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {visual && <div className="page-header__visual">{visual}</div>}
      </div>
    </header>
  );
}
