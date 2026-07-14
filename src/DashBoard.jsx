import "./assets/App.css";

function Dashboard({ username }) {
  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        <h1 className="dashboard-heading">
          Welcome, <span>{username}</span> 👋
        </h1>

        <p className="dashboard-text">
          You have successfully logged in.
          <br />
          Welcome to your dashboard.
        </p>

        <div className="dashboard-box">

          <h3>Your Profile Summary</h3>

          <div className="profile-row">
            <span>👤 Username</span>
            <span>{username}</span>
          </div>

          <div className="profile-row">
            <span>📌 Status</span>
            <span className="status">Logged In</span>
          </div>

          <div className="profile-row">
            <span>💻 Role</span>
            <span>Java Full Stack Developer</span>
          </div>

          <div className="profile-row">
            <span>📅 Last Login</span>
            <span>Today</span>
          </div>

        </div>

        <button className="dashboard-button">
          Explore Dashboard
        </button>

      </div>
    </div>
  );
}

export default Dashboard;