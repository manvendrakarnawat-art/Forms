import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Step.css";

function Stepthree({ data, users, onChange, onFinish, onEdit, onDelete }) {
    const navigate = useNavigate();
    const [viewingUser, setViewingUser] = useState(null);
    const columns = [
        ["fullName", "Name"],
        ["email", "Email"],
        ["phone", "Phone"],
        ["address", "Address"],
        ["city", "City"],
        ["postalCode", "Postal code"],
        ["occupation", "Occupation"],
        ["company", "Company"],
    ];

    return (
        <main className="step-page step-page-wide">
            <section className="step-card">
                <p className="step-count">Step 3 of 3</p>

                <div className="step-progress" aria-label="Step 3 of 3">
                    <span className="active" />
                    <span className="active" />
                    <span className="active" />
                </div>

                <form onSubmit={onFinish}>
                    <div className="step-field">
                        <label htmlFor="occupation">Occupation</label>
                        <input id="occupation" name="occupation" value={data.occupation || ""} onChange={onChange} required />
                    </div>
                    <div className="step-field">
                        <label htmlFor="company">Company (optional)</label>
                        <input id="company" name="company" value={data.company || ""} onChange={onChange} />
                    </div>
                    <div className="step-buttons">
                        <button className="step-secondary-button" type="button" onClick={() => navigate("/Steptwo")}>Back</button>
                        <button className="step-primary-button" type="submit">Submit details</button>
                    </div>
                </form>
            </section>

            <section className="step-table-card">
                <h2>Submitted users</h2>
                <p className="step-subtitle">Your saved form details appear here.</p>
                <div className="step-table-scroll">
                    <table className="step-table">
                        <thead>
                            <tr>
                                {columns.map(([, label]) => <th key={label}>{label}</th>)}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <tr><td className="step-empty" colSpan={columns.length + 1}>No users submitted yet.</td></tr>
                            ) : users.map((user) => (
                                <tr key={user.id}>
                                    {columns.map(([key]) => <td key={key}>{user[key] || "-"}</td>)}
                                    <td className="step-actions">
                                        <button type="button" onClick={() => setViewingUser(user)}>View</button>
                                        <button type="button" onClick={() => onEdit(user)}>Edit</button>
                                        <button type="button" onClick={() => onDelete(user.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {viewingUser && (
                <div className="step-modal-backdrop" onClick={() => setViewingUser(null)}>
                    <section className="step-modal" role="dialog" aria-modal="true" aria-labelledby="step-modal-title" onClick={(event) => event.stopPropagation()}>
                        <h2 id="step-modal-title">User details</h2>
                        <dl>
                            {columns.map(([key, label]) => (
                                <div className="step-detail-row" key={key}>
                                    <dt>{label}</dt>
                                    <dd>{viewingUser[key] || "-"}</dd>
                                </div>
                            ))}
                            <div className="step-detail-row">
                                <dt>Company</dt>
                                <dd>{viewingUser.company || "-"}</dd>
                            </div>
                        </dl>
                        <button className="step-primary-button" type="button" onClick={() => setViewingUser(null)}>Close</button>
                    </section>
                </div>
            )}
        </main>
    );
}

export { Stepthree };
