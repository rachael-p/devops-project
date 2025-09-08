const qEl = document.getElementById("q");
const limitEl = document.getElementById("limit");
const goEl = document.getElementById("go");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

goEl.addEventListener("click", runSearch);
qEl.addEventListener("keydown", (e) => { if (e.key === "Enter") runSearch(); });

async function runSearch() {
  const q = qEl.value.trim();
  const limit = limitEl.value;

  if (q.length < 2) {
    statusEl.textContent = "Type at least 2 characters.";
    resultsEl.innerHTML = "";
    return;
  }

  statusEl.textContent = "Searching…";
  resultsEl.innerHTML = "";

  try {
    const res = await fetch(`/papers/search?q=${encodeURIComponent(q)}&limit=${limit}`);
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try { const err = await res.json(); if (err?.detail) msg = err.detail; } catch {}
      throw new Error(msg);
    }
    const data = await res.json();
    const items = data.items || [];

    statusEl.textContent = `Found ${items.length} result(s).`;
    resultsEl.innerHTML = items.map(renderCard).join("") || `<div class="muted">No results.</div>`;
  } catch (e) {
    statusEl.textContent = `Error: ${e.message}`;
  }
}

function renderCard(p) {
  const title = esc(p.title || "Untitled");
  const authors = Array.isArray(p.authors) && p.authors.length ? p.authors.join(", ") : "—";
  const year = p.year ?? "";
  const url = p.url || p.URL || "";
  const doi = p.doi || p.DOI || "";
  const link = url || (doi ? `https://doi.org/${doi}` : "");

  return `
    <div class="card">
      <div><strong>${title}</strong> ${year ? `(${year})` : ""}</div>
      <div class="muted">${esc(authors)}</div>
      ${link ? `<div><a href="${attr(link)}" target="_blank" rel="noopener">Open</a></div>` : ""}
    </div>
  `;
}

function esc(s = "") { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function attr(s = "") { return String(s).replace(/"/g, "&quot;"); }
