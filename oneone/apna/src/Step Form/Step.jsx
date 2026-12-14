import React from "react";
import { useNavigate } from "react-router-dom";
import "./Step.css";

function Step({ data, onChange }) {
    const navigate = useNavigate();

    return (
        <main className="step-page">
            <section className="step-card">
                <p className="step-count">Step 1 of 3</p>

                <div className="step-progress" aria-label="Step 1 of 3">
                    <span className="active" />
                    <span />
                    <span />
                </div>

                <form onSubmit={(event) => { event.preventDefault(); navigate("/Steptwo"); }}>
                    <div className="step-field">
                        <label htmlFor="fullName">Full name</label>
                        <input id="fullName" name="fullName" value={data.fullName || ""} onChange={onChange} required />
                    </div>
                    <div className="step-field">
                        <label htmlFor="email">Email address</label>
                        <input id="email" name="email" type="email" value={data.email || ""} onChange={onChange} required />
                    </div>
                    <div className="step-field">
                        <label htmlFor="phone">Phone number</label>
                        <input id="phone" name="phone" type="tel" value={data.phone || ""} onChange={onChange} required />
                    </div>
                    <button className="step-primary-button" type="submit">Next step</button>
                </form>
            </section>
        </main>
    );
}

export { Step };
