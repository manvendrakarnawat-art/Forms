import { useState } from "react";
import "./Home.css"

function Home() {
    const emptyRecord = {
        fullname: "",
        email: "",
        Phonenumber: "",
        dob: "",
        course: "",
        Address: "",
    };
    let [get, setget] = useState(emptyRecord);
    let [records, setRecords] = useState(() => {
        let savedRecords = JSON.parse(localStorage.getItem("information") || "[]");
        return Array.isArray(savedRecords) ? savedRecords : [];
    });
    let [editingIndex, setEditingIndex] = useState(null);
    let [viewingRecord, setViewingRecord] = useState(null);


    function take(e) {
        setget({ ...get, [e.target.name]: e.target.value });
    }

    function save(e) {
        e.preventDefault();
        let updatedRecords = [...records];
        if (editingIndex === null) {
            updatedRecords.push(get);
        } else {
            updatedRecords[editingIndex] = get;
        }
        localStorage.setItem("information", JSON.stringify(updatedRecords));
        setRecords(updatedRecords);
        setget(emptyRecord);
        setEditingIndex(null);
    }

    function editRecord(index) {
        setget({ ...emptyRecord, ...records[index] });
        setEditingIndex(index);
    }

    function deleteRecord(index) {
        if (alert("You want to delete???")) {
            return;
        }
        let updatedRecords = records.filter((_, recordIndex) => recordIndex !== index);
        localStorage.setItem("information", JSON.stringify(updatedRecords));
        setRecords(updatedRecords);
        if (editingIndex === index) {
            setget(emptyRecord);
            setEditingIndex("");
        } else if (editingIndex !== null && editingIndex > index) {
            setEditingIndex(editingIndex - 1);
        }
    }

    let columns = [
        { key: "fullname", label: "Full Name" },
        { key: "email", label: "Email Address" },
        { key: "Phonenumber", label: "Phone Number" },
        { key: "dob", label: "Date of Birth" },
        { key: "course", label: "Course" },
        { key: "Address", label: "Address" },
    ];

    return (
        <>
            <div className="page-container">
                <div className="form-container">
                    <h1>Student Registration</h1>
                    <p className="subtitle">Fill in your details below</p>

                    <form onSubmit={save}>
                        <div className="input-group">
                            <label>Full Name</label>
                            <input type="text" onChange={take} name="fullname" value={get.fullname} placeholder="Enter your full name" />
                        </div>

                        <div className="input-group">
                            <label>Email Address</label>
                            <input type="email" onChange={take} name="email" value={get.email} placeholder="Enter your email" />
                        </div>

                        <div className="input-group">
                            <label>Phone Number</label>
                            <input type="tel" onChange={take} name="Phonenumber" value={get.Phonenumber} placeholder="Enter your phone number" />
                        </div>

                        <div className="input-group">
                            <label>Date of Birth</label>
                            <input onChange={take} name="dob" value={get.dob} type="date" />
                        </div>

                        <div className="input-group">
                            <label>Your course</label>

                            <input onChange={take} name="course" value={get.course} type="text" placeholder="Enter your course" />

                        </div>


                        <div className="input-group">
                            <label>Address</label>
                            <textarea onChange={take} name="Address" value={get.Address} placeholder="Enter your address"></textarea>
                        </div>

                        <button type="submit" className="submit-btn">
                            {editingIndex === null ? "Add Student" : "Update Student"}
                        </button>
                        {editingIndex !== null && (
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => {
                                    setget(emptyRecord);
                                    setEditingIndex(null);
                                }}
                            >
                                Cancel Edit
                            </button>
                        )}
                    </form>
                </div>
                <section className="records-container" >
                    <h2>Student Records</h2>
                 
                    <div className="table-scroll">
                        <table className="records-table">
                            <thead>
                                <tr>
                                    {columns.map((column) => (
                                        <th key={column.key} >{column.label}</th>
                                    ))}
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.length === 0 ? (
                                    <tr>
                                        <td className="empty-records" colSpan={columns.length + 1}>
                                            PLease Submit the form to add one.
                                        </td>
                                    </tr>
                                ) : (
                                    records.map((record, index) => (
                                        <tr key={index}>
                                            {columns.map((column) => (
                                                <td key={column.key}>{record[column.key] || ""}</td>
                                            ))}
                                            <td className="row-actions">
                                                <button type="button" className="action-btn view-btn" onClick={() => setViewingRecord(record)}>View</button>
                                                <button type="button" className="action-btn edit-btn" onClick={() => editRecord(index)}>Edit</button>
                                                <button type="button" className="action-btn delete-btn" onClick={() => deleteRecord(index)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
                {viewingRecord && (
                    <div className="modal-backdrop" onClick={() => setViewingRecord(null)}>
                        <section
                            className="record-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="record-modal-title"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <h2 id="record-modal-title">Student Details</h2>
                            <dl>
                                {columns.map((column) => (
                                    <div key={column.key} className="detail-row">
                                        <dt>{column.label}</dt>
                                        <dd>{viewingRecord[column.key] }</dd>
                                    </div>
                                ))}
                            </dl>
                            <button type="button" className="submit-btn" onClick={() => setViewingRecord(null)}>Close</button>
                        </section>
                    </div>
                )}
            </div>
        </>
    )
}

export { Home }