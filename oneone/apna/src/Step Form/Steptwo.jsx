import React from "react";
import { useNavigate } from "react-router-dom";
import "./Step.css";

function Steptwo({ data, onChange }) {
    const navigate = useNavigate();

    return (
        <main className="step-page">
            <section className="step-card">
                <p className="step-count">Step 2 of 3</p>
               

                <div className="step-progress" aria-label="Step 2 of 3">
                    <span className="active" />
                    <span className="active" />
                    <span />
                </div>

                <form onSubmit={(event) => { event.preventDefault(); navigate("/Stepthree"); }}>
                    <div className="step-field">
                        <label htmlFor="address">Street address</label>
                        <input id="address" name="address" value={data.address || ""} onChange={onChange} required />
                    </div>
                    <div className="step-field">
                        <label htmlFor="city">City</label>
                        <input id="city" name="city" value={data.city || ""} onChange={onChange} required />
                    </div>
                    <div className="step-field">
                        <label htmlFor="postalCode">Postal code</label>
                        <input id="postalCode" name="postalCode" value={data.postalCode || ""} onChange={onChange} required />
                    </div>
                    <div className="step-buttons">
                        <button className="step-secondary-button" type="button" onClick={() => navigate("/Step")}>Back</button>
                        <button className="step-primary-button" type="submit">Next step</button>
                    </div>
                </form>
            </section>
        </main>
    );
}

export { Steptwo };
