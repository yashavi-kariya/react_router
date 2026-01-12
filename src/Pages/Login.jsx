import "../styles/login.css";

const Login = () => {
    return (
        <div className="login">
            <div className="login-box">
                <h2>Login</h2>
                <input placeholder="Email" />
                <input type="password" placeholder="Password" />
                <button>Login</button>
            </div>
        </div>
    );
};

export default Login;
