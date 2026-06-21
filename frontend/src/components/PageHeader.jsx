export default function PageHeader({ title, subtitle }) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {subtitle ? <p>{subtitle}</p> : null}
    </header>
  );
}

export function PageError({ message }) {
  if (!message) return null;
  return <div className="page-error">{message}</div>;
}
