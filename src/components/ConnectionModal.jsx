import React, { useState } from 'react';
import { X, Database, Key, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { getStoredConfig, saveStoredConfig, testSupabaseConnection } from '../lib/supabase';

export const ConnectionModal = ({ isOpen, onClose, onConfigSaved }) => {
  const currentConfig = getStoredConfig();
  const [url, setUrl] = useState(currentConfig.url);
  const [key, setKey] = useState(currentConfig.key);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  if (!isOpen) return null;

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const res = await testSupabaseConnection(url, key);
    setTestResult(res);
    setTesting(false);
  };

  const handleSave = () => {
    saveStoredConfig(url, key);
    if (onConfigSaved) onConfigSaved();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Database style={{ color: 'var(--accent-cyan)' }} size={22} />
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Supabase Connection Settings</h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Connect directly to your live Supabase database instance (<code style={{ color: 'var(--accent-cyan)' }}>vdowvazcpkargmkzvsph.supabase.co</code>) or use the embedded fallback dataset.
          </p>

          <div className="form-group">
            <label className="form-label">Supabase URL</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="form-input"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://your-project.supabase.co"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Supabase Anon Public Key</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-input"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              />
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
              You can find your anon key in Supabase Console &gt; Project Settings &gt; API.
            </span>
          </div>

          {testResult && (
            <div style={{
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.875rem',
              background: testResult.success ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)',
              border: `1px solid ${testResult.success ? 'rgba(16, 185, 129, 0.3)' : 'rgba(244, 63, 94, 0.3)'}`,
              color: testResult.success ? '#34d399' : '#f87171'
            }}>
              {testResult.success ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              <span>{testResult.message || testResult.error}</span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleTest}
              disabled={testing}
            >
              {testing ? <RefreshCw className="spin" size={16} /> : null}
              Test Connection
            </button>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSave}>
                Save &amp; Reconnect
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
