const Register = () => {

    return (
        <div className="auth-container">

            <form className="auth-form">

                <h1>Register</h1>

                <input
                    type="text"
                    placeholder="Enter Name"
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
};

export default Register;