import type { RetrievedScheme } from "../lib/api";

type Props = {
  schemes: RetrievedScheme[];
};

export default function SchemesPanel({ schemes }: Props) {
  if (!schemes?.length) {
    return (
      <aside className="schemes-panel empty">No schemes retrieved yet.</aside>
    );
  }
  return (
    <aside className="schemes-panel">
      <h3>Retrieved Schemes</h3>
      <ul>
        {schemes.map((s, idx) => (
          <li key={idx} className="scheme-item">
            <div className="scheme-header">
              <strong>{s.scheme_name ?? "Unnamed Scheme"}</strong>
              {s.score !== undefined && (
                <span className="score">Score: {s.score.toFixed(3)}</span>
              )}
            </div>
            {s.scheme_type && <div>Type: {s.scheme_type}</div>}
            {s.year && <div>Year: {s.year}</div>}
            {s.description && <p>{s.description}</p>}
            {s.eligibility && (
              <details>
                <summary>Eligibility</summary>
                <p>{s.eligibility}</p>
              </details>
            )}
            {s.benefits && s.benefits.length > 0 && (
              <details>
                <summary>Benefits</summary>
                <ul>
                  {s.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </details>
            )}
            {s.application_procedure && (
              <details>
                <summary>Application Procedure</summary>
                <p>{s.application_procedure}</p>
              </details>
            )}
            {s.application_link && (
              <div>
                <a href={s.application_link} target="_blank" rel="noreferrer">
                  Application Link
                </a>
              </div>
            )}
            {s.page_number !== undefined && (
              <div>Page: {s.page_number}</div>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}
