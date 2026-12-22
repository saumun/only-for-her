// src/sections/Secret/SecretSearch.tsx
import { useEffect, useMemo, useState } from "react";
import { journeyConfig } from "../../config/journey.config";
import { fetchSecrets, type TasinSecret } from "../../services/secretService";

export function SecretSearch() {
  const cfg = journeyConfig.secret;
  const [secrets, setSecrets] = useState<TasinSecret[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchSecrets()
      .then((list) => {
        if (!cancelled) setSecrets(list);
      })
      .catch((err) => console.error("fetchSecrets:", err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return secrets.filter((s) => {
      if (s.message.toLowerCase().includes(q)) return true;
      if (s.keywords.some((k) => k.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [query, secrets]);

  return (
    <div className="secret-panel">
      <h2 className="secret-panel-title">{cfg.searchHeading}</h2>

      <input
        type="search"
        className="secret-search-input"
        placeholder={cfg.searchPlaceholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
      />

      {loading && <p className="secret-empty">Loading secrets...</p>}

      {!loading && query.trim() && (
        <>
          {results.length === 0 ? (
            <p className="secret-empty">{cfg.searchEmpty}</p>
          ) : (
            <>
              <p className="secret-search-found">
                {cfg.searchFound} {results.length}
              </p>
              <div className="secret-search-results">
                {results.map((s) => (
                  <div key={s.id} className="secret-search-item">
                    <p className="secret-search-text handwritten">{s.message}</p>
                    <div className="secret-search-tags">
                      {s.keywords.map((k) => (
                        <span key={k} className="secret-search-tag">
                          #{k}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}