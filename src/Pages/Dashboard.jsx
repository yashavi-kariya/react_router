import "../styles/dashboard.css";

const Dashboard = () => {
    return (
        <div className="dashboard">
            <h2>Dashboard</h2>
            <p className="welcome">Welcome back! 👋</p>

            <div className="stats">
                <div className="card">
                    <h3>Users</h3>
                    <p>1,248</p>
                </div>

                <div className="card">
                    <h3>Tasks</h3>
                    <p>86</p>
                </div>

                <div className="card">
                    <h3>Messages</h3>
                    <p>12</p>
                </div>
            </div>

            <div className="activity">
                <h3>Recent Activity</h3>
                <ul>
                    <li>✔ User registered</li>
                    <li>✔ Profile updated</li>
                    <li>✔ Logged in successfully</li>
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;
