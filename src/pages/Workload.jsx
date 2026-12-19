
import { useState } from "react";
import { Cloud, Server, Users, Database } from "lucide-react";
import "./Workload.css";

function Workload() {
  const [form, setForm] = useState({
    name: "",
    users: 100,
    template: "College ERP",
    storage: 100,
    transfer: 50,
    osControl: "No",
    campusData: "No"
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let service = form.osControl === "Yes" ? "IaaS" : "PaaS";
    let deployment = form.campusData === "Yes" ? "Private Cloud" : "Public Cloud";

    if (form.campusData === "Yes" && form.osControl === "No") {
      deployment = "Hybrid Cloud";
    }

    setResult({ service, deployment });
  };

  return (
    <div className="workload-page">
      <div className="workload-header">
        <div>
          <p className="eyebrow">CLOUD CONFIGURATION</p>
          <h1>Create New Workload</h1>
          <p>Enter your workload details to get a cloud recommendation.</p>
        </div>
        <div className="workload-icon"><Cloud size={32} /></div>
      </div>

      <form className="workload-form" onSubmit={handleSubmit}>
        <h3>01. Workload Information</h3>

        <div className="form-grid">
          <div className="field full">
            <label>Workload Name</label>
            <input
              name="name"
              placeholder="e.g. College ERP System"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Number of Users</label>
            <input type="number" name="users" min="1" value={form.users} onChange={handleChange} required />
          </div>

          <div className="field">
            <label>Traffic Template</label>
            <select name="template" value={form.template} onChange={handleChange}>
              <option>College ERP</option>
              <option>Food Delivery</option>
            </select>
          </div>

          <div className="field">
            <label>Storage (GB)</label>
            <input type="number" name="storage" min="0" value={form.storage} onChange={handleChange} required />
          </div>

          <div className="field">
            <label>Data Transfer Out (GB)</label>
            <input type="number" name="transfer" min="0" value={form.transfer} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-divider"></div>

        <h3>02. Infrastructure Requirements</h3>

        <div className="form-grid">
          <div className="field">
            <label>Do you need OS-level control?</label>
            <select name="osControl" value={form.osControl} onChange={handleChange}>
              <option>No</option>
              <option>Yes</option>
            </select>
          </div>

          <div className="field">
            <label>Must data stay on campus?</label>
            <select name="campusData" value={form.campusData} onChange={handleChange}>
              <option>No</option>
              <option>Yes</option>
            </select>
          </div>
        </div>

        <button className="primary-btn submit-btn" type="submit">
          Generate Recommendation →
        </button>
      </form>

      {result && (
        <div className="result-card">
          <h3>CloudWise Recommendation</h3>
          <p>Workload: <strong>{form.name}</strong></p>
          <div className="result-grid">
            <div>
              <Server size={23} />
              <span>Service Model</span>
              <h2>{result.service}</h2>
            </div>
            <div>
              <Cloud size={23} />
              <span>Deployment Model</span>
              <h2>{result.deployment}</h2>
            </div>
          </div>
          <p className="result-reason">
            {result.service === "IaaS"
              ? "IaaS is recommended because OS-level control is required."
              : "PaaS is recommended because managed infrastructure is sufficient."}
            {" "}
            {form.campusData === "Yes"
              ? "Campus data residency requirements influence the deployment choice."
              : "No campus-only data restriction was specified."}
          </p>
        </div>
      )}
    </div>
  );
}

export default Workload;
