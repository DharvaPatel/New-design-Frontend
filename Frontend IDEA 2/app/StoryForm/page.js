"use client";
import { useState } from "react";

export default function StoryForm() {
  const [form, setForm] = useState({
    title: "",
    setting: "",
    character: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Toast notification function
  const showToast = (message, duration = 2500) => {
    const toast = document.createElement("div");
    toast.className = "toast show";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 500);
    }, duration);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    showToast("✅ Story submitted!");
    setForm({ title: "", setting: "", character: "" });
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "20px",
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      <div className="terminal-border" style={{ maxWidth: "700px" }}>
        <div className="terminal-content">
          <h2 className="terminal-title">CREATE YOUR STORY</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="title">TITLE :</label>
              <input
                id="title"
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Provide the title of the story"
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="setting">SETTING :</label>
              <input
                id="setting"
                type="text"
                name="setting"
                value={form.setting}
                onChange={handleChange}
                placeholder="Describe the scenario"
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="character">CHARACTER :</label>
              <input
                id="character"
                type="text"
                name="character"
                value={form.character}
                onChange={handleChange}
                placeholder="Name the character and give its description"
                required
              />
            </div>

            <button type="submit" className="form-button">
              [ BEGIN QUEST ]
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
