import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snack"];
const CATEGORIES = ["Protein", "Grain", "Veggie", "Fruit", "Dairy", "Other"];

const CAT_COLORS = {
  Protein: "#c8b8a2",
  Grain: "#e8d5b7",
  Veggie: "#b5c9b0",
  Fruit: "#f0c4b0",
  Dairy: "#c4d4e0",
  Other: "#d4c4d4",
};

const SAMPLE_MEALS = [
  { id: 1, name: "Overnight Oats", category: "Grain", servings: 4, prepTime: 10, calories: 320, day: "Mon", mealType: "Breakfast", done: true },
  { id: 2, name: "Grilled Chicken", category: "Protein", servings: 5, prepTime: 30, calories: 280, day: "Mon", mealType: "Lunch", done: true },
  { id: 3, name: "Roasted Veggies", category: "Veggie", servings: 6, prepTime: 25, calories: 120, day: "Tue", mealType: "Dinner", done: false },
];

export default function MealPrepTracker() {
  const [meals, setMeals] = useState(SAMPLE_MEALS);
  const [view, setView] = useState("week"); // week | list | add
  const [form, setForm] = useState({ name: "", category: "Protein", servings: 2, prepTime: 20, calories: 300, day: "Mon", mealType: "Lunch" });
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);

  const totalCalories = meals.reduce((s, m) => s + m.calories * m.servings, 0);
  const totalPrepTime = meals.reduce((s, m) => s + m.prepTime, 0);
  const doneMeals = meals.filter((m) => m.done).length;

  function handleSubmit() {
    if (!form.name.trim()) return;
    if (editId !== null) {
      setMeals(meals.map((m) => (m.id === editId ? { ...form, id: editId, done: m.done } : m)));
      setEditId(null);
    } else {
      setMeals([...meals, { ...form, id: Date.now(), done: false }]);
    }
    setForm({ name: "", category: "Protein", servings: 2, prepTime: 20, calories: 300, day: "Mon", mealType: "Lunch" });
    setView("list");
  }

  function toggleDone(id) {
    setMeals(meals.map((m) => (m.id === id ? { ...m, done: !m.done } : m)));
  }

  function deleteMeal(id) {
    setMeals(meals.filter((m) => m.id !== id));
  }

  function startEdit(meal) {
    setForm({ name: meal.name, category: meal.category, servings: meal.servings, prepTime: meal.prepTime, calories: meal.calories, day: meal.day, mealType: meal.mealType });
    setEditId(meal.id);
    setView("add");
  }

  const filteredMeals = filter === "All" ? meals : meals.filter((m) => m.category === filter);

  return (
    <div style={{ fontFamily: "'Georgia', serif", minHeight: "100vh", background: "#f5f0e8", color: "#3a3020" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lato:wght@300;400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f5f0e8; }
        .btn { cursor: pointer; border: none; border-radius: 4px; font-family: 'Lato', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 10px 20px; transition: all 0.2s; }
        .btn-primary { background: #7a6540; color: #fff; }
        .btn-primary:hover { background: #5e4d30; }
        .btn-light { background: #ede5d5; color: #7a6540; }
        .btn-light:hover { background: #ddd5c5; }
        .btn-sm { padding: 6px 12px; font-size: 11px; }
        input, select { font-family: 'Lato', sans-serif; font-size: 14px; border: 1.5px solid #d5c9b0; border-radius: 4px; padding: 8px 12px; background: #faf7f2; color: #3a3020; outline: none; width: 100%; }
        input:focus, select:focus { border-color: #7a6540; }
        .card { background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(90,70,30,0.07); padding: 20px; }
        .meal-tag { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.5px; font-family: 'Lato', sans-serif; }
        .check-circle { width: 24px; height: 24px; border-radius: 50%; border: 2px solid #c5b99a; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; flex-shrink: 0; }
        .check-circle.done { background: #7a6540; border-color: #7a6540; }
        .nav-btn { cursor: pointer; background: none; border: none; font-family: 'Lato', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 8px 16px; color: #9a8a6a; transition: all 0.2s; border-bottom: 2px solid transparent; }
        .nav-btn.active { color: #7a6540; border-bottom-color: #7a6540; }
        .grid-cell { background: white; border-radius: 8px; padding: 10px; min-height: 80px; border: 1.5px solid #ede5d5; transition: border-color 0.2s; }
        .grid-cell:hover { border-color: #c5b99a; }
        .progress-bar { height: 6px; background: #ede5d5; border-radius: 3px; overflow: hidden; margin-top: 6px; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #7a6540, #b5935a); border-radius: 3px; transition: width 0.5s; }
      `}</style>

      <div style={{ background: "white", borderBottom: "1px solid #ede5d5", padding: "0 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, paddingBottom: 12 }}>
            <div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#3a3020", lineHeight: 1 }}>Meal Prep</h1>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: "#9a8a6a", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 4 }}>Weekly Kitchen Planner</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-light" onClick={() => { setEditId(null); setForm({ name: "", category: "Protein", servings: 2, prepTime: 20, calories: 300, day: "Mon", mealType: "Lunch" }); setView("add"); }}>+ Add Meal</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, borderTop: "1px solid #ede5d5" }}>
            {["week", "list"].map((v) => (
              <button key={v} className={`nav-btn ${view === v || (view === "add" && v === "list") ? "active" : ""}`} onClick={() => setView(v)}>
                {v === "week" ? "📅 Week View" : "📋 All Meals"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Total Meals", value: meals.length, icon: "🍽" },
            { label: "Prepped", value: `${doneMeals}/${meals.length}`, icon: "✅" },
            { label: "Total Calories", value: totalCalories.toLocaleString(), icon: "🔥" },
            { label: "Prep Time", value: `${totalPrepTime}m`, icon: "⏱" },
          ].map((s) => (
            <div key={s.label} className="card" style={{ textAlign: "center", padding: "16px 12px" }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#3a3020" }}>{s.value}</div>
              <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, color: "#9a8a6a", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{s.label}</div>
              {s.label === "Prepped" && (
                <div className="progress-bar"><div className="progress-fill" style={{ width: `${meals.length ? (doneMeals / meals.length) * 100 : 0}%` }} /></div>
              )}
            </div>
          ))}
        </div>

        {view === "week" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "80px repeat(7, 1fr)", gap: 8 }}>
              <div />
              {DAYS.map((d) => (
                <div key={d} style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", textAlign: "center", paddingBottom: 8 }}>{d}</div>
              ))}
              {MEAL_TYPES.map((type) => (
                <div key={type} style={{ display: "contents" }}>
                  <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, color: "#9a8a6a", display: "flex", alignItems: "flex-start", paddingTop: 12, paddingRight: 8 }}>{type}</div>
                  {DAYS.map((day) => {
                    const cell = meals.filter((m) => m.day === day && m.mealType === type);
                    return (
                      <div key={day} className="grid-cell">
                        {cell.map((m) => (
                          <div key={m.id} onClick={() => toggleDone(m.id)} style={{ cursor: "pointer", marginBottom: 4, padding: "4px 8px", borderRadius: 6, background: CAT_COLORS[m.category], opacity: m.done ? 0.5 : 1, textDecoration: m.done ? "line-through" : "none", fontSize: 12, fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#3a3020", lineHeight: 1.3 }}>
                            {m.name}
                            <span style={{ display: "block", fontSize: 10, fontWeight: 400, color: "#6a5a3a", marginTop: 1 }}>{m.servings} srv · {m.calories} cal</span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "list" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {["All", ...CATEGORIES].map((c) => (
                <button key={c} className={`btn btn-sm ${filter === c ? "btn-primary" : "btn-light"}`} onClick={() => setFilter(c)}>{c}</button>
              ))}
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {filteredMeals.length === 0 && <div className="card" style={{ textAlign: "center", color: "#9a8a6a", fontFamily: "'Lato', sans-serif", padding: 40 }}>No meals yet. Add one!</div>}
              {filteredMeals.map((meal) => (
                <div key={meal.id} className="card" style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 20px" }}>
                  <div className={`check-circle ${meal.done ? "done" : ""}`} onClick={() => toggleDone(meal.id)}>
                    {meal.done && <span style={{ color: "white", fontSize: 13 }}>✓</span>}
                  </div>
                  <div style={{ flex: 1, opacity: meal.done ? 0.5 : 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, textDecoration: meal.done ? "line-through" : "none" }}>{meal.name}</span>
                      <span className="meal-tag" style={{ background: CAT_COLORS[meal.category], color: "#3a3020" }}>{meal.category}</span>
                      <span className="meal-tag" style={{ background: "#ede5d5", color: "#7a6540" }}>{meal.day} · {meal.mealType}</span>
                    </div>
                    <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: "#9a8a6a", marginTop: 4, display: "flex", gap: 16 }}>
                      <span>🍴 {meal.servings} servings</span>
                      <span>⏱ {meal.prepTime} min</span>
                      <span>🔥 {meal.calories} cal/serving</span>
                      <span style={{ color: "#7a6540", fontWeight: 700 }}>Total: {meal.calories * meal.servings} cal</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-light btn-sm" onClick={() => startEdit(meal)}>Edit</button>
                    <button className="btn btn-sm" style={{ background: "#fde8e8", color: "#c05050", fontWeight: 700, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", padding: "6px 12px", cursor: "pointer", border: "none", borderRadius: 4 }} onClick={() => deleteMeal(meal.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "add" && (
          <div className="card" style={{ maxWidth: 560 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 20, color: "#3a3020" }}>{editId ? "Edit Meal" : "Add New Meal"}</h2>
            <div style={{ display: "grid", gap: 14 }}>
              <div>
                <label style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", display: "block", marginBottom: 5 }}>Meal Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Overnight Oats" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", display: "block", marginBottom: 5 }}>Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", display: "block", marginBottom: 5 }}>Meal Type</label>
                  <select value={form.mealType} onChange={(e) => setForm({ ...form, mealType: e.target.value })}>
                    {MEAL_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", display: "block", marginBottom: 5 }}>Day</label>
                  <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })}>
                    {DAYS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", display: "block", marginBottom: 5 }}>Servings</label>
                  <input type="number" min="1" value={form.servings} onChange={(e) => setForm({ ...form, servings: Number(e.target.value) })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", display: "block", marginBottom: 5 }}>Prep Time (min)</label>
                  <input type="number" min="1" value={form.prepTime} onChange={(e) => setForm({ ...form, prepTime: Number(e.target.value) })} />
                </div>
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "#9a8a6a", display: "block", marginBottom: 5 }}>Calories / Serving</label>
                  <input type="number" min="0" value={form.calories} onChange={(e) => setForm({ ...form, calories: Number(e.target.value) })} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSubmit}>{editId ? "Save Changes" : "Add Meal"}</button>
                <button className="btn btn-light" onClick={() => { setView("list"); setEditId(null); }}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
