import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Github, Search, User, LayoutDashboard, Download } from "lucide-react";
import "./styles.css";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

function App() {
  const [view, setView] = useState("dashboard");
  const [profiles, setProfiles] = useState([]);
  const [query, setQuery] = useState("young males from nigeria");
  const [status, setStatus] = useState("Ready");

  const authUrl = useMemo(() => `${API_URL}/auth/github`, []);

  async function fetchProfiles(path = "/api/profiles?page=1&limit=10") {
    setStatus("Loading profiles...");
    try {
      const res = await fetch(`${API_URL}${path}`, {
        credentials: "include",
        headers: { "X-API-Version": "1" },
      });
      const data = await res.json();
      setProfiles(data.data ?? []);
      setStatus(res.ok ? "Ready" : data.message ?? "Request failed");
    } catch {
      setStatus("Unable to reach backend");
    }
  }

  useEffect(() => {
    fetchProfiles();
  }, []);

  async function runSearch() {
    await fetchProfiles(`/api/profiles/search?q=${encodeURIComponent(query)}`);
    setView("search");
  }

  async function exportCsv() {
    window.open(`${API_URL}/api/profiles/export?format=csv`, "_blank");
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <h1>Insighta Labs+</h1>
        <a className="login" href={authUrl}>
          <Github size={18} /> Continue with GitHub
        </a>
        <button onClick={() => setView("dashboard")}><LayoutDashboard size={17} /> Dashboard</button>
        <button onClick={() => setView("profiles")}><User size={17} /> Profiles</button>
        <button onClick={() => setView("search")}><Search size={17} /> Search</button>
        <button onClick={() => setView("account")}><User size={17} /> Account</button>
      </aside>

      <section className="content">
        <div className="topbar">
          <strong>{titleFor(view)}</strong>
          <span>{status}</span>
        </div>

        {view === "dashboard" && (
          <section className="metrics">
            <div><span>Total Loaded</span><strong>{profiles.length}</strong></div>
            <div><span>Backend</span><strong>{API_URL}</strong></div>
            <div><span>Version</span><strong>v1</strong></div>
          </section>
        )}

        {view === "search" && (
          <section className="toolbar">
            <input value={query} onChange={(e) => setQuery(e.target.value)} />
            <button onClick={runSearch}><Search size={17} /> Search</button>
          </section>
        )}

        {(view === "profiles" || view === "search" || view === "dashboard") && (
          <>
            <section className="toolbar">
              <button onClick={() => fetchProfiles()}><User size={17} /> Refresh</button>
              <button onClick={exportCsv}><Download size={17} /> Export CSV</button>
            </section>
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Gender</th><th>Age</th><th>Group</th><th>Country</th>
                </tr>
              </thead>
              <tbody>
                {profiles.map((profile) => (
                  <tr key={profile.id}>
                    <td>{profile.name}</td>
                    <td>{profile.gender}</td>
                    <td>{profile.age}</td>
                    <td>{profile.age_group}</td>
                    <td>{profile.country_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {view === "account" && (
          <section className="account">
            <p>Authenticated sessions use HTTP-only cookies from the backend.</p>
            <p>Role-sensitive actions are enforced server-side.</p>
          </section>
        )}
      </section>
    </main>
  );
}

function titleFor(view) {
  return {
    dashboard: "Dashboard",
    profiles: "Profiles",
    search: "Search",
    account: "Account",
  }[view];
}

createRoot(document.getElementById("root")).render(<App />);

