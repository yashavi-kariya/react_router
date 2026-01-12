import "../styles/register.css";

const Register = () => {
    return (
        <div className="register">
            <div className="register-box">
                <h2>Register</h2>
                <input placeholder="Name" />
                <input placeholder="Email" />
                <input type="password" placeholder="Password" />
                <button>Create Account</button>
            </div>
        </div>
    );
};

export default Register;
