
import { useState } from "react";
import {
  LayoutDashboard, Cloud, Server, Database, Settings,
  Bell, Search, TrendingUp, Users, Cpu, Activity,
  Zap, Menu, Calculator, Save, Trash2
} from "lucide-react";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

import "./index.css";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Workload", icon: Activity },
  { name: "Recommendations", icon: Zap },
  { name: "Cost Estimator", icon: Calculator },
  { name: "Scaling Simulator", icon: Server },
  { name: "Saved Scenarios", icon: Database }
];

const traffic = [
  { time: "00:00", requests: 30 },
  { time: "02:00", requests: 20 },
  { time: "04:00", requests: 15 },
  { time: "06:00", requests: 40 },
  { time: "08:00", requests: 120 },
  { time: "10:00", requests: 180 },
  { time: "12:00", requests: 150 },
  { time: "14:00", requests: 230 },
  { time: "16:00", requests: 190 },
  { time: "18:00", requests: 280 },
  { time: "20:00", requests: 160 },
  { time: "22:00", requests: 80 }
];

// DEMO CLOUD PRICING
const calculateCosts = (users, storage, transfer) => {
  const u = Number(users);
  const s = Number(storage);
  const t = Number(transfer);

  return [
    {
      name: "IaaS",
      cost: u * 8 + s * 2 + t * 3,
      description: "Flexible infrastructure"
    },
    {
      name: "Reserved",
      cost: u * 6 + s * 2 + t * 3,
      description: "Reserved computing capacity"
    },
    {
      name: "PaaS",
      cost: u * 10 + s * 1.5 + t * 2,
      description: "Managed cloud platform"
    },
    {
      name: "SaaS",
      cost: u * 12 + s * 1 + t * 1,
      description: "Ready-to-use software"
    },
    {
      name: "On-Premise",
      cost: u * 15 + s * 3 + t * 1 + 3000,
      description: "Locally managed infrastructure"
    }
  ];
};

const initialForm = {
  name: "",
  users: 100,
  template: "College ERP",
  storage: 100,
  transfer: 50,
  osControl: "No",
  campusData: "No"
};

function App() {
  const [active, setActive] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);

  const [scenarios, setScenarios] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cloudwise_scenarios")) || [];
    } catch {
      return [];
    }
  });

  const [instances, setInstances] = useState(2);
  const [load, setLoad] = useState(65);
  const [estimate, setEstimate] = useState(false);

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const getRecommendation = () => {
    return {
      service: form.osControl === "Yes" ? "IaaS" : "PaaS",
      deployment: form.campusData === "Yes"
        ? "Private Cloud"
        : "Public Cloud"
    };
  };

  const submitWorkload = (e) => {
    e.preventDefault();
    setResult(getRecommendation());
    setActive("Recommendations");
  };

  const saveScenario = () => {
    if (!form.name.trim()) {
      alert("Please enter a workload name first.");
      return;
    }

    const newScenario = {
      id: Date.now(),
      ...form,
      cost: calculateCosts(
        form.users,
        form.storage,
        form.transfer
      )[0].cost,
      recommendation: getRecommendation()
    };

    const updated = [...scenarios, newScenario];

    setScenarios(updated);
    localStorage.setItem("cloudwise_scenarios", JSON.stringify(updated));

    alert("Scenario saved successfully!");
  };

  const deleteScenario = (id) => {
    const updated = scenarios.filter(item => item.id !== id);
    setScenarios(updated);
    localStorage.setItem("cloudwise_scenarios", JSON.stringify(updated));
  };

  const resetForm = () => {
    setForm(initialForm);
    setResult(null);
  };

  const costs = calculateCosts(
    form.users,
    form.storage,
    form.transfer
  );

  const cheapest = [...costs].sort((a, b) => a.cost - b.cost)[0];

  const scalingDecision =
    load > 70 ? "Scale Up" :
    load < 30 && instances > 1 ? "Scale Down" :
    "Maintain Resources";

  const suggestedInstances =
    load > 70 ? Math.min(20, instances + 1) :
    load < 30 ? Math.max(1, instances - 1) :
    instances;

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className={`sidebar ${mobileMenu ? "show" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Cloud size={25}/>
          </div>
          <div>
            <h2>CloudWise</h2>
            <span>SMART CLOUD ADVISOR</span>
          </div>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <nav>
          {menu.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMobileMenu(false);
                }}
              >
                <Icon size={19}/>
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <Settings size={18}/> Settings
        </div>

        <div className="profile">
          <div className="avatar">HC</div>
          <div>
            <strong>CloudWise User</strong>
            <span>Student Account</span>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main">

        <header className="topbar">

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu/>
          </button>

          <div className="breadcrumb">
            Pages / <strong>{active}</strong>
          </div>

          <div className="top-actions">

            <div className="search-box">
              <Search size={17}/>
              <input placeholder="Search anything..."/>
            </div>

            <button className="icon-button">
              <Bell size={19}/>
            </button>

            <div className="avatar">HC</div>

          </div>
        </header>

        <section className="content">

          {/* 1. DASHBOARD */}

          {active === "Dashboard" && (
            <>
              <div className="welcome">

                <div>
                  <p className="eyebrow">
                    CLOUD MANAGEMENT PLATFORM
                  </p>

                  <h1>Cloud Overview</h1>

                  <p className="subheading">
                    Monitor your cloud workload, costs and resource utilization.
                  </p>
                </div>

                <button
                  className="primary-btn"
                  onClick={() => setActive("Workload")}
                >
                  + New Workload
                </button>

              </div>

              <div className="stats-grid">

                {[
                  ["Estimated Monthly Cost", "₹5,760", TrendingUp, "Simulated estimate"],
                  ["Active Instances", "04", Server, "Minimum 1 instance"],
                  ["Target Utilization", "70%", Cpu, "Configured target"],
                  ["Workload Users", "800", Users, "Example workload"]
                ].map(([title, value, Icon, desc]) => (

                  <div className="stat-card" key={title}>

                    <div className="stat-top">
                      <span>{title}</span>

                      <div className="stat-icon purple">
                        <Icon/>
                      </div>
                    </div>

                    <h2>{value}</h2>
                    <p className="muted">{desc}</p>

                  </div>
                ))}

              </div>

              <div className="charts-grid">

                <div className="panel">

                  <div className="panel-heading">

                    <div>
                      <h3>Traffic Overview</h3>
                      <p>Requests per second throughout the day</p>
                    </div>

                    <span className="live-label">24 HOURS</span>

                  </div>

                  <div className="chart">

                    <ResponsiveContainer width="100%" height="100%">

                      <AreaChart data={traffic}>

                        <defs>
                          <linearGradient
                            id="trafficColor"
                            x1="0" y1="0" x2="0" y2="1"
                          >
                            <stop offset="0%" stopColor="#6558e8" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6558e8" stopOpacity={0}/>
                          </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" stroke="#edf0f5"/>

                        <XAxis dataKey="time"/>
                        <YAxis/>
                        <Tooltip/>

                        <Area
                          type="monotone"
                          dataKey="requests"
                          stroke="#6558e8"
                          strokeWidth={3}
                          fill="url(#trafficColor)"
                        />

                      </AreaChart>

                    </ResponsiveContainer>

                  </div>
                </div>

                <div className="panel recommendation">

                  <h3>AI Recommendation</h3>
                  <p className="subheading">Suggested cloud architecture</p>

                  <div className="recommendation-box">

                    <span>RECOMMENDED SERVICE MODEL</span>

                    <h2>{result?.service || "PaaS"}</h2>

                    <p>Platform as a Service</p>

                  </div>

                  <div className="recommendation-detail">
                    <span>Deployment Model</span>
                    <strong>{result?.deployment || "Public Cloud"}</strong>
                  </div>

                  <button
                    className="outline-btn"
                    onClick={() => setActive("Recommendations")}
                  >
                    View Recommendation →
                  </button>

                </div>

              </div>
            </>
          )}

          {/* 2. WORKLOAD */}

          {active === "Workload" && (
            <>

              <div className="welcome">

                <div>
                  <p className="eyebrow">CLOUD CONFIGURATION</p>
                  <h1>Create New Workload</h1>

                  <p className="subheading">
                    Enter your workload details to get a cloud recommendation.
                  </p>
                </div>

                <div className="workload-icon">
                  <Cloud size={32}/>
                </div>

              </div>

              <form className="workload-form" onSubmit={submitWorkload}>

                <h3>01. Workload Information</h3>

                <div className="form-grid">

                  <div className="field full">
                    <label>Workload Name</label>

                    <input
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="e.g. College ERP System"
                      required
                    />
                  </div>

                  <div className="field">
                    <label>Number of Users</label>

                    <input
                      type="number"
                      min="1"
                      name="users"
                      value={form.users}
                      onChange={change}
                      required
                    />
                  </div>

                  <div className="field">
                    <label>Traffic Template</label>

                    <select
                      name="template"
                      value={form.template}
                      onChange={change}
                    >
                      <option>College ERP</option>
                      <option>Food Delivery</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>Storage (GB)</label>

                    <input
                      type="number"
                      min="0"
                      name="storage"
                      value={form.storage}
                      onChange={change}
                      required
                    />
                  </div>

                  <div className="field">
                    <label>Data Transfer Out (GB)</label>

                    <input
                      type="number"
                      min="0"
                      name="transfer"
                      value={form.transfer}
                      onChange={change}
                      required
                    />
                  </div>

                </div>

                <div className="form-divider"></div>

                <h3>02. Infrastructure Requirements</h3>

                <div className="form-grid">

                  <div className="field">
                    <label>Do you need OS-level control?</label>

                    <select
                      name="osControl"
                      value={form.osControl}
                      onChange={change}
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>Must data stay on campus?</label>

                    <select
                      name="campusData"
                      value={form.campusData}
                      onChange={change}
                    >
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>

                </div>

                <div className="form-actions">

                  <button
                    type="button"
                    className="outline-btn"
                    onClick={resetForm}
                  >
                    Reset Form
                  </button>

                  <button className="primary-btn" type="submit">
                    Generate Recommendation →
                  </button>

                </div>

              </form>

            </>
          )}

          {/* 3. RECOMMENDATIONS */}

          {active === "Recommendations" && (
            <>

              <div className="welcome">
                <div>
                  <p className="eyebrow">SMART CLOUD ADVISOR</p>
                  <h1>Cloud Recommendations</h1>
                  <p className="subheading">
                    Review your suggested cloud architecture.
                  </p>
                </div>
              </div>

              {!result ? (

                <div className="panel empty-state">

                  <Zap size={40}/>

                  <h3>No workload recommendation yet</h3>

                  <p>Create a workload to generate your recommendation.</p>

                  <button
                    className="primary-btn"
                    onClick={() => setActive("Workload")}
                  >
                    Create Workload
                  </button>

                </div>

              ) : (

                <div className="panel">

                  <h3>Recommendation for {form.name}</h3>

                  <div className="result-grid">

                    <div>
                      <Cloud size={25}/>
                      <span>Service Model</span>
                      <h2>{result.service}</h2>
                    </div>

                    <div>
                      <Server size={25}/>
                      <span>Deployment Model</span>
                      <h2>{result.deployment}</h2>
                    </div>

                  </div>

                  <h3>Why this recommendation?</h3>

                  <p className="subheading">
                    {result.service === "IaaS"
                      ? "OS-level control is required, so Infrastructure as a Service is suggested."
                      : "OS-level control is not required, so a managed platform is suggested."}
                  </p>

                  <p className="subheading">
                    {form.campusData === "Yes"
                      ? "Campus data residency is required."
                      : "No campus-only data restriction was specified."}
                  </p>

                  <button className="primary-btn" onClick={saveScenario}>
                    <Save size={16}/> Save Scenario
                  </button>

                </div>

              )}

            </>
          )}

          {/* 4. COST ESTIMATOR */}

          {active === "Cost Estimator" && (
            <>

              <div className="welcome">

                <div>
                  <p className="eyebrow">CLOUD FINANCIAL PLANNING</p>

                  <h1>Cost Estimator</h1>

                  <p className="subheading">
                    Compare costs across five cloud infrastructure models.
                  </p>
                </div>

                <div className="workload-icon">
                  <Calculator size={30}/>
                </div>

              </div>

              <div className="panel">

                <h3>01. Workload Configuration</h3>

                <p className="subheading">
                  Enter your resource requirements to calculate monthly costs.
                </p>

                <div className="form-grid cost-inputs">

                  <div className="field">
                    <label>Number of Users</label>

                    <input
                      type="number"
                      min="1"
                      value={form.users}
                      onChange={e => {
                        setForm({...form, users: e.target.value});
                        setEstimate(false);
                      }}
                    />
                  </div>

                  <div className="field">
                    <label>Storage (GB)</label>

                    <input
                      type="number"
                      min="0"
                      value={form.storage}
                      onChange={e => {
                        setForm({...form, storage: e.target.value});
                        setEstimate(false);
                      }}
                    />
                  </div>

                  <div className="field">
                    <label>Data Transfer (GB)</label>

                    <input
                      type="number"
                      min="0"
                      value={form.transfer}
                      onChange={e => {
                        setForm({...form, transfer: e.target.value});
                        setEstimate(false);
                      }}
                    />
                  </div>

                </div>

                <button
                  className="primary-btn submit-btn"
                  onClick={() => {
                    if (
                      Number(form.users) < 1 ||
                      Number(form.storage) < 0 ||
                      Number(form.transfer) < 0
                    ) {
                      alert("Please enter valid positive values.");
                      return;
                    }
                    setEstimate(true);
                  }}
                >
                  Compare Cloud Costs →
                </button>

              </div>

              {estimate && (

                <>

                  <div className="panel cost-result">

                    <p className="eyebrow">MOST ECONOMICAL OPTION</p>

                    <h1>{cheapest.name}</h1>

                    <h2>
                      ₹{cheapest.cost.toLocaleString("en-IN")}/month
                    </h2>

                    <p className="subheading">
                      {cheapest.description}
                    </p>

                  </div>

                  <div className="panel">

                    <div className="panel-heading">

                      <div>
                        <h3>Monthly Cost Comparison</h3>
                        <p>Estimated costs for your workload</p>
                      </div>

                      <span className="live-label">5 MODELS</span>

                    </div>

                    <div className="comparison-list">

                      {costs.map(item => (

                        <div className="comparison-row" key={item.name}>

                          <div>
                            <strong>{item.name}</strong>
                            <p>{item.description}</p>
                          </div>

                          <div className="comparison-price">

                            <strong>
                              ₹{item.cost.toLocaleString("en-IN")}
                            </strong>

                            {item.name === cheapest.name && (
                              <span className="best-label">
                                LOWEST COST
                              </span>
                            )}

                          </div>

                        </div>

                      ))}

                    </div>

                    <p className="cost-note">
                      Note: These are illustrative demo rates, not official
                      cloud provider prices or an ABES-approved rate card.
                    </p>

                  </div>

                </>

              )}

            </>
          )}

          {/* 5. SCALING SIMULATOR */}

          {active === "Scaling Simulator" && (
            <>

              <div className="welcome">

                <div>
                  <p className="eyebrow">RESOURCE OPTIMIZATION</p>

                  <h1>Auto Scaling Simulator</h1>

                  <p className="subheading">
                    Simulate resource changes based on CPU utilization.
                  </p>
                </div>

                <div className="workload-icon">
                  <Activity size={30}/>
                </div>

              </div>

              <div className="panel">

                <h3>01. Configure Scaling Parameters</h3>

                <div className="field scaling-field">

                  <label>Current Instances: {instances}</label>

                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={instances}
                    onChange={e => setInstances(Number(e.target.value))}
                  />

                </div>

                <div className="field scaling-field">

                  <label>CPU Utilization: {load}%</label>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={load}
                    onChange={e => setLoad(Number(e.target.value))}
                  />

                </div>

                <div className="scaling-status">

                  <span>SCALING DECISION</span>

                  <h2>{scalingDecision}</h2>

                  <p className="subheading">
                    {load > 70
                      ? "CPU utilization is above 70%. An additional instance is recommended."
                      : load < 30 && instances > 1
                      ? "CPU utilization is below 30%. One instance can be reduced."
                      : "Resources are within the configured utilization range."}
                  </p>

                </div>

                <div className="stats-grid">

                  <div className="stat-card">
                    <span>Current Instances</span>
                    <h2>{instances}</h2>
                  </div>

                  <div className="stat-card">
                    <span>Suggested Instances</span>
                    <h2>{suggestedInstances}</h2>
                  </div>

                </div>

                <p className="cost-note">
                  This is a simplified simulation. It does not launch or
                  terminate real cloud servers.
                </p>

              </div>

            </>
          )}

          {/* 6. SAVED SCENARIOS */}

          {active === "Saved Scenarios" && (
            <>

              <div className="welcome">

                <div>
                  <p className="eyebrow">YOUR CLOUD CONFIGURATIONS</p>

                  <h1>Saved Scenarios</h1>

                  <p className="subheading">
                    View and manage your saved workload scenarios.
                  </p>
                </div>

                <button
                  className="primary-btn"
                  onClick={() => setActive("Workload")}
                >
                  + New Scenario
                </button>

              </div>

              {scenarios.length === 0 ? (

                <div className="panel empty-state">

                  <Database size={40}/>

                  <h3>No saved scenarios</h3>

                  <p>Generate a recommendation and save it here.</p>

                  <button
                    className="primary-btn"
                    onClick={() => setActive("Workload")}
                  >
                    Create Scenario
                  </button>

                </div>

              ) : (

                <div className="panel">

                  <h3>Your Saved Workloads</h3>

                  {scenarios.map(item => (

                    <div className="scenario-row" key={item.id}>

                      <div>

                        <strong>{item.name}</strong>

                        <p>
                          {item.recommendation.service} ·
                          {item.recommendation.deployment}
                        </p>

                        <span>
                          {item.users} users · {item.storage} GB storage
                        </span>

                      </div>

                      <button
                        className="delete-btn"
                        onClick={() => deleteScenario(item.id)}
                      >
                        <Trash2 size={18}/>
                      </button>

                    </div>

                  ))}

                </div>

              )}

            </>
          )}

          <footer>
            <span>© 2026 CloudWise | ABES Cloud Project</span>
            <span>Smart Cloud Advisor</span>
          </footer>

        </section>

      </main>

    </div>
  );
}

export default App;
