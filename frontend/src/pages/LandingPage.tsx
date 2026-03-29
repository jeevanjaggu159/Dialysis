import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ShieldAlert, CalendarClock, TrendingUp, MonitorSmartphone } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#0f172a', color: '#f8fafc', overflowX: 'hidden' }}>

      {/* Navbar Minimal */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
          <Activity color="#38bdf8" size={28} />
          RenalTrack OS
        </div>


      </nav>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem', textAlign: 'center' }}>

        <div style={{ display: 'inline-block', padding: '0.5rem 1rem', backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', borderRadius: '99px', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
          Clinical Grade 2.0 Now Live
        </div>

        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, maxWidth: '800px', lineHeight: 1.1, marginBottom: '1.5rem', background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          Next-Generation Dialysis Patient Tracking
        </h1>

        <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '600px', marginBottom: '3rem', lineHeight: 1.6 }}>
          Transform your dialysis center with real-time predictive monitoring, intelligent scheduling, and full historical trend visualization in one unified operating system.
        </p>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn" onClick={() => navigate('/login')} style={{ fontSize: '1.1rem', padding: '0.75rem 2rem', boxShadow: '0 10px 25px -5px rgba(56, 189, 248, 0.4)' }}>
            Enter Clinical Dashboard &rarr;
          </button>
          <button className="btn" style={{ fontSize: '1.1rem', padding: '0.75rem 2rem', backgroundColor: 'transparent', color: '#f8fafc', border: '1px solid rgba(255,255,255,0.2)' }}>
            View Documentation
          </button>
        </div>

        {/* High-Fidelity Dashboard Preview */}
        <div style={{ marginTop: '5rem', position: 'relative', width: '100%', maxWidth: '1000px', height: '420px', WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(10px)' }}>

          {/* Mock Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#f8fafc', margin: 0 }}>Dialysis Tracking</h2>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ padding: '0.4rem 1rem', backgroundColor: '#38bdf8', color: '#fff', borderRadius: '6px', fontSize: '0.875rem', fontWeight: 500 }}>+ Add Patient</div>
              <div style={{ padding: '0.4rem 1rem', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '6px', fontSize: '0.875rem', fontWeight: 500 }}>Refresh</div>
            </div>
          </div>

          {/* Mock Table */}
          <div style={{ width: '100%', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(150px, 1.5fr) 1fr 1.5fr 1fr 1.5fr', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#94a3b8', fontSize: '0.875rem', fontWeight: 600, backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <div>Patient Target</div>
              <div>Status</div>
              <div>Session Vitals</div>
              <div>Risk Level</div>
              <div>Anomalies</div>
            </div>

            {/* Row 1 */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(150px, 1.5fr) 1fr 1.5fr 1fr 1.5fr', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.02)', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#f8fafc' }}>Robert Chen</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Dry Wt: 72.5 kg</div>
              </div>
              <div>
                <span style={{ padding: '0.25rem 0.5rem', backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#fcd34d', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>In Progress</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                <div>Pre Wt: 74.8</div>
                <div style={{ color: '#64748b' }}>Started: 09:15 AM</div>
              </div>
              <div><span style={{ padding: '0.25rem 0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 600 }}>🟢 Low Risk</span></div>
              <div><span style={{ color: '#10b981', fontWeight: 500, fontSize: '0.875rem' }}>✔ Normal</span></div>
            </div>

            {/* Row 2 */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(150px, 1.5fr) 1fr 1.5fr 1fr 1.5fr', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.02)', alignItems: 'center', backgroundColor: 'rgba(244, 63, 94, 0.05)' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#f8fafc' }}>Eleanor Vance</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Dry Wt: 61.0 kg</div>
              </div>
              <div>
                <span style={{ padding: '0.25rem 0.5rem', backgroundColor: 'rgba(56, 189, 248, 0.15)', color: '#7dd3fc', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Completed</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                <div>Pre: 65.2 ➔ Post: 62.5</div>
                <div>Post BP: 155/95</div>
              </div>
              <div><span style={{ padding: '0.25rem 0.5rem', backgroundColor: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 600 }}>🔴 High Risk</span></div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                <span style={{ padding: '0.2rem 0.4rem', backgroundColor: 'rgba(244, 63, 94, 0.2)', color: '#fecdd3', borderRadius: '4px', fontSize: '0.7rem' }}>High BP</span>
                <span style={{ padding: '0.2rem 0.4rem', backgroundColor: 'rgba(244, 63, 94, 0.2)', color: '#fecdd3', borderRadius: '4px', fontSize: '0.7rem' }}>Excess Weight</span>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Feature Grid */}
      <section style={{ backgroundColor: '#0b1120', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Smarter Dialysis Management</h2>
            <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Designed specifically for the fast-paced environment of clinical care setups.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>

            <div style={{ backgroundColor: '#1e293b', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.2s', cursor: 'default' }} className="feature-card">
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', fill: '#f43f5e', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <ShieldAlert size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>Automated Anomaly Scoring</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.5 }}>
                Our proprietary logic immediately classifies weight gain deviations, duration mismatches, and BP instability into visually striking visual risk metrics.
              </p>
            </div>

            <div style={{ backgroundColor: '#1e293b', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.2s', cursor: 'default' }} className="feature-card">
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <TrendingUp size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>Patient Trend Visuals</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.5 }}>
                Instantly map patient vitals on lush, animated Area Charts with gradient overlays. Track Pre/Post weight metrics naturally through time.
              </p>
            </div>

            <div style={{ backgroundColor: '#1e293b', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.2s', cursor: 'default' }} className="feature-card">
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <CalendarClock size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>Interactive UI Calendar</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.5 }}>
                Review machine loads and historical sessions in unparalleled clarity using the custom responsive CSS-Grid Time table view.
              </p>
            </div>

            <div style={{ backgroundColor: '#1e293b', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.2s', cursor: 'default' }} className="feature-card">
              <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <MonitorSmartphone size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>Responsive Glass UI</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.5 }}>
                Crafted using completely custom CSS components that bring the beloved "Dark Glassmorphism" into clinical enterprise healthcare settings.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', color: '#64748b' }}>
        <p>© 2026 RenalTrack OS. Designed with precision for rigorous clinical workflow handling.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
