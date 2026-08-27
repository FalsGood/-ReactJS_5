import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import { useCounter } from '../context/CounterContext';

export default function MainContent() {
  const { theme, toggleTheme } = useTheme();
  const { user, login, logout } = useUser();
  const { state, dispatch } = useCounter();

  return (
    <div className="app-container">
      {/* Top Bar Header */}
      <div className="app-header">
        <div>
          <h1 className="app-title">Dashboard Pro</h1>
          <p className="app-subtitle">React Context & Reducer State</p>
        </div>
        <button type="button" onClick={toggleTheme} className="btn btn-theme">
          {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>

      {/* User Section */}
      <div className="card-box">
        {!user ? (
          <div>
            <h3 style={{ marginBottom: '8px' }}>User Session</h3>
            <p className="app-subtitle" style={{ marginBottom: '16px' }}>Status: Disconnected</p>
            <button 
              type="button" 
              onClick={() => login({ name: 'Naufal Aziz', role: 'Administrator' })} 
              className="btn btn-primary"
            >
              Sign In System
            </button>
          </div>
        ) : (
          <div>
            <div className="user-badge">
              <div className="user-avatar">{user.name.charAt(0)}</div>
              <div>
                <h3 style={{ fontSize: '16px' }}>{user.name}</h3>
                <span className="role-chip">{user.role}</span>
              </div>
            </div>
            <button type="button" onClick={logout} className="btn btn-danger-outline">
              Terminate Session
            </button>
          </div>
        )}
      </div>

      {/* Counter Section */}
      <div className="card-box">
        <div className="counter-display-wrapper">
          <div>
            <h3 style={{ fontSize: '16px' }}>Counter Metrics</h3>
            <p className="app-subtitle">Global State Reducer</p>
          </div>
          <div className="counter-value">{state.count}</div>
        </div>
        <div className="btn-group">
          <button type="button" onClick={() => dispatch({ type: 'DECREMENT' })} className="btn btn-action">-</button>
          <button type="button" onClick={() => dispatch({ type: 'INCREMENT' })} className="btn btn-action">+</button>
          <button type="button" onClick={() => dispatch({ type: 'RESET' })} className="btn btn-action">Reset</button>
        </div>
      </div>
    </div>
  );
}