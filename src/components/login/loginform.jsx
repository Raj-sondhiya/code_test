import { useState } from "react";
import { Input, Button, OtpInput, Footer } from "@cloudstrytech/ui-components";

import "./loginform.css";

function LoginForm({
    title = "Welcome",
    subtitle = "Sign in to continue",
    buttonLabel = "Login",
    onSubmit = () => { },
}) {
    const [form, setForm] = useState({
        pid: "",
        email: "",
    });

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <div className="login-container">
            <div className="main-container">
                <form onSubmit={handleSubmit}>
                    <img src="./images/cs logo.jpg" alt="Vite Logo" className="logo" />
                    <h2 className="login-title">{"Welcome to BadgeConnect Earner Login"}</h2>
                    <p className="login-subtitle">{subtitle}</p>

                    <div className="login-fields">
                        <Input
                            label="Profile ID"
                            placeholder="Enter your profile id"
                            type="text"
                            value={form.pid}
                            onChange={(v) => handleChange("pid", v)}
                            className="login-fields"
                        />

                        <Input
                            label="Email"
                            placeholder="Enter your email"
                            type="email"
                            value={form.email}
                            onChange={(v) => handleChange("email", v)}
                            className="login-fields"
                        />
                    </div>

                    <Button label="Send OTP" variant="filled" className="login-button" />
                </form>

                {/* <OtpInput
                    length={6}                 // or 4
                    initialSeconds={59}        // default, can override
                    description="Didn’t get the code?"
                    timerPrefix="Resend in: "
                    onChange={(otp) => console.log("OTP:", otp)}
                    onResend={() => console.log("Resend clicked")}
                /> */}

            </div>
        </div>
    );
}

export default LoginForm;
