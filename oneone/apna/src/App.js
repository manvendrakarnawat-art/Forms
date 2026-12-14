import React, { useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { Home } from "./Home";
import { Step } from "./Step Form/Step";
import { Steptwo } from "./Step Form/Steptwo";
import { Stepthree } from "./Step Form/Stepthree";
import "./App.css";

const STORAGE_KEY = "stepFormData";
const EMPTY_DATA = { users: [], draft: {}, editingId: null };

function readSavedData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return EMPTY_DATA;

    const parsed = JSON.parse(saved);
    return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        draft: parsed.draft || {},
        editingId: parsed.editingId || null,
    };
}

function FormFlow() {
    const [savedData, setSavedData] = useState(readSavedData);
    const navigate = useNavigate();

    function saveData(nextData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
        setSavedData(nextData);
    }

    function updateDraft(event) {
        saveData({
            ...savedData,
            draft: { ...savedData.draft, [event.target.name]: event.target.value },
        });
    }

    function finishForm(event) {
        event.preventDefault();
        const user = { ...savedData.draft };
        const existingUser = savedData.users.some((item) => item.id === savedData.editingId);
        const users = savedData.editingId && existingUser
            ? savedData.users.map((item) => item.id === savedData.editingId ? { ...user, id: item.id } : item)
            : [...savedData.users, { ...user, id: Date.now() }];

        saveData({ users, draft: {}, editingId: null });
    }

    function editUser(user) {
        saveData({ ...savedData, draft: { ...user }, editingId: user.id });
        navigate("/Step");
    }

    function deleteUser(userId) {
        if (!window.confirm("Delete this user?")) return;
        const isEditingDeletedUser = savedData.editingId === userId;
        saveData({
            ...savedData,
            users: savedData.users.filter((user) => user.id !== userId),
            ...(isEditingDeletedUser ? { draft: {}, editingId: null } : {}),
        });
    }

    return (
        <>
            <nav className="app-navigation">
                <Link to="/Home">Home</Link>
                <Link to="/Step">Step form</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Navigate to="/Step" replace />} />
                <Route path="/Home" element={<Home />} />
                <Route path="/Step" element={<Step data={savedData.draft} onChange={updateDraft} />} />
                <Route path="/Steptwo" element={<Steptwo data={savedData.draft} onChange={updateDraft} />} />
                <Route
                    path="/Stepthree"
                    element={
                        <Stepthree
                            data={savedData.draft}
                            users={savedData.users}
                            onChange={updateDraft}
                            onFinish={finishForm}
                            onEdit={editUser}
                            onDelete={deleteUser}
                        />
                    }
                />
            </Routes>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <FormFlow />
        </BrowserRouter>
    );
}

export default App;
