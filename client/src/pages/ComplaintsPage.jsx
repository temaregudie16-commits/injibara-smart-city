import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client.js";
import { useAuth } from "../auth/useAuth.js";
import { ClipboardList, RefreshCw, Send } from "lucide-react";
import "../styles/complaints-page.css";

const statuses = ["SUBMITTED","IN_REVIEW","IN_PROGRESS","RESOLVED","REJECTED"];
const categories = ["Roads","Waste management","Water supply","Electricity","Street lighting","Environment","Traffic","Other"];
const label = (s) => String(s || "").replaceAll("_"," ");
const date = (v) => v ? new Date(v).toLocaleString() : "â€”";

export default function ComplaintsPage() {
  const { user } = useAuth();
  const isCitizen = user?.role === "CITIZEN";
  const [items,setItems] = useState([]);
  const [loading,setLoading] = useState(true);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [filter,setFilter] = useState("");
  const [search,setSearch] = useState("");
  const [updates,setUpdates] = useState({});
  const [form,setForm] = useState({title:"",category:"Roads",location:"",description:""});

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const r = await api.get("/complaints",{params:{...(filter?{status:filter}:{}),...(search.trim()?{search:search.trim()}:{})}});
      setItems(r.data?.data?.items || []);
    } catch(e) { setError(e.response?.data?.message || e.message || "Could not load complaints."); }
    finally { setLoading(false); }
  },[filter,search]);

  useEffect(() => { load(); },[load]);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      await api.post("/complaints",form);
      setForm({title:"",category:"Roads",location:"",description:""});
      setNotice("Complaint submitted successfully."); await load();
    } catch(e) { setError(e.response?.data?.message || e.message || "Submission failed."); }
    finally { setBusy(false); }
  }

  async function update(item) {
    const v = updates[item.id] || {};
    setError(""); setNotice("");
    try {
      await api.patch(`/complaints/${item.id}/status`,{status:v.status || item.status,staffNote:v.staffNote ?? item.staffNote ?? ""});
      setNotice("Complaint status updated."); await load();
    } catch(e) { setError(e.response?.data?.message || e.message || "Update failed."); }
  }

  return <main className="complaints-page">
    <header className="complaints-head">
      <div><small>INJIBARA SMART CITY</small><h1>Citizen Complaints</h1>
      <p>{isCitizen ? "Submit a complaint and track its progress." : "Review and manage citizen complaints."}</p></div>
      <button type="button" onClick={load} disabled={loading}><RefreshCw size={16}/> Refresh</button>
    </header>
    {error && <div className="complaints-message error">{error}</div>}
    {notice && <div className="complaints-message success">{notice}</div>}
    {isCitizen && <section className="complaints-panel">
      <h2><Send size={18}/> Submit a complaint</h2>
      <form className="complaints-form" onSubmit={submit}>
        <label>Title<input required maxLength={160} value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Example: Damaged road near the market"/></label>
        <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
        <label className="wide">Location<input required maxLength={240} value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Where did it happen?"/></label>
        <label className="wide">Description<textarea required maxLength={10000} rows={4} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the problem..."/></label>
        <div className="wide"><button className="primary" disabled={busy}><Send size={16}/>{busy?"Submitting...":"Submit complaint"}</button></div>
      </form>
    </section>}
    <section className="complaints-panel">
      <div className="complaints-tools"><h2><ClipboardList size={19}/>{isCitizen?"My complaints":"All complaints"}</h2>
        <div><input aria-label="Search complaints" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <select aria-label="Filter status" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All statuses</option>{statuses.map(s=><option key={s} value={s}>{label(s)}</option>)}</select></div>
      </div>
      {loading?<p className="empty">Loading...</p>:items.length===0?<p className="empty">No complaints found.</p>:
      <div className="complaints-list">{items.map(item=><article className="complaint-item" key={item.id}>
        <div className="item-top"><div><small>{item.category}</small><h3>{item.title}</h3></div><span className={"status status-"+item.status.toLowerCase()}>{label(item.status)}</span></div>
        <p>{item.description}</p><div className="item-meta"><span><b>Location:</b> {item.location}</span>{!isCitizen&&<span><b>Citizen:</b> {item.citizenName}</span>}<span><b>Date:</b> {date(item.createdAt)}</span></div>
        {item.staffNote&&<div className="staff-note"><b>Staff response:</b> {item.staffNote}</div>}
        {!isCitizen&&<div className="staff-controls">
          <select aria-label="Complaint status" value={updates[item.id]?.status ?? item.status} onChange={e=>setUpdates(p=>({...p,[item.id]:{...p[item.id],status:e.target.value}}))}>{statuses.map(s=><option key={s} value={s}>{label(s)}</option>)}</select>
          <input aria-label="Staff response" placeholder="Staff response (optional)" value={updates[item.id]?.staffNote ?? item.staffNote ?? ""} onChange={e=>setUpdates(p=>({...p,[item.id]:{...p[item.id],staffNote:e.target.value}}))}/>
          <button className="primary" type="button" onClick={()=>update(item)}>Update</button>
        </div>}
      </article>)}</div>}
    </section>
  </main>;
}