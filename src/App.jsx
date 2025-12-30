import React, { useReducer, useState } from "react";
import { Plus, Trash2, Edit2, Check, X, Calendar } from "lucide-react";

/* ---------------- Reducer ---------------- */
const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "DELETE":
      return state.filter((t) => t.id !== action.payload);
    case "TOGGLE":
      return state.map((t) =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      );
    case "UPDATE":
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
      );
    default:
      return state;
  }
};

/* ---------------- App ---------------- */
export default function App() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("personal");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const categories = {
    personal: { color: "from-purple-500 to-pink-500", icon: "🎯" },
    work: { color: "from-blue-500 to-cyan-500", icon: "💼" },
    shopping: { color: "from-green-500 to-emerald-500", icon: "🛒" },
    health: { color: "from-orange-500 to-red-500", icon: "❤️" },
  };

  const addTodo = () => {
    if (!text.trim()) return;
    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        text,
        completed: false,
        category,
        createdAt: new Date().toISOString(),
      },
    });
    setText("");
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = todos.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 px-4 py-10">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-white">

        {/* -------- Header -------- */}
        <div className="text-center mb-10">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
            ✨ Todo
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
              Magic
            </span>
          </h1>
          <p className="text-purple-200 mt-3 text-lg">
            Organize your life with style
          </p>
        </div>

        {/* -------- Main Glass Card -------- */}
        <div className="w-full bg-white/10 backdrop-blur-xl rounded-[32px] p-8 border border-white/20">

          {/* Add Todo */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="What's on your mind?"
              className="flex-1 px-6 py-5 rounded-2xl bg-white/20 placeholder-purple-200 text-white border border-white/30 outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-6 py-5 rounded-2xl bg-white/20 border border-white/30 text-white"
            >
              {Object.entries(categories).map(([key, val]) => (
                <option key={key} value={key} className="bg-purple-900">
                  {val.icon} {key}
                </option>
              ))}
            </select>

            <button
              onClick={addTodo}
              className="px-8 py-5 rounded-2xl bg-gradient-to-r from-yellow-400 to-pink-500 font-semibold flex items-center gap-2 hover:scale-105 transition"
            >
              <Plus /> Add
            </button>
          </div>

          {/* Filters */}
          <div className="flex justify-center gap-4 mb-10">
            {["all", "active", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-8 py-3 rounded-full font-semibold transition ${
                  filter === f
                    ? "bg-gradient-to-r from-yellow-400 to-pink-500"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <StatCard title="Total" value={total} colors="from-blue-500 to-cyan-500" />
            <StatCard title="Completed" value={completed} colors="from-green-500 to-emerald-500" />
            <StatCard title="Active" value={active} colors="from-orange-500 to-red-500" />
          </div>

          {/* Todo List */}
          {filteredTodos.length === 0 ? (
            <div className="text-center py-20 text-purple-200 text-xl">
              📝 No tasks yet. Add one above!
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTodos.map((todo) => (
                <div
                  key={todo.id}
                  className={`flex items-start gap-4 p-5 rounded-2xl border backdrop-blur-lg bg-white/10 ${
                    todo.completed ? "border-green-400/50" : "border-white/20"
                  }`}
                >
                  <button
                    onClick={() =>
                      dispatch({ type: "TOGGLE", payload: todo.id })
                    }
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      todo.completed
                        ? "bg-gradient-to-r from-green-400 to-emerald-500"
                        : "border border-white/40"
                    }`}
                  >
                    {todo.completed && <Check size={18} />}
                  </button>

                  <div className="flex-1">
                    {editingId === todo.id ? (
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" &&
                          dispatch({
                            type: "UPDATE",
                            payload: { id: todo.id, updates: { text: editText } },
                          }) &&
                          setEditingId(null)
                        }
                        className="w-full px-4 py-2 rounded-xl bg-white/20 border border-yellow-400 outline-none"
                      />
                    ) : (
                      <>
                        <p
                          className={`text-lg ${
                            todo.completed ? "line-through opacity-60" : ""
                          }`}
                        >
                          {todo.text}
                        </p>

                        <div className="flex items-center gap-3 mt-2 text-sm text-purple-200">
                          <span
                            className={`px-3 py-1 rounded-full bg-gradient-to-r ${categories[todo.category].color}`}
                          >
                            {categories[todo.category].icon} {todo.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(todo.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {editingId === todo.id ? (
                      <>
                        <button
                          onClick={() => {
                            dispatch({
                              type: "UPDATE",
                              payload: {
                                id: todo.id,
                                updates: { text: editText },
                              },
                            });
                            setEditingId(null);
                          }}
                          className="p-2 bg-green-500 rounded-xl"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="p-2 bg-red-500 rounded-xl"
                        >
                          <X size={18} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(todo.id);
                            setEditText(todo.text);
                          }}
                          className="p-2 bg-blue-500 rounded-xl"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() =>
                            dispatch({ type: "DELETE", payload: todo.id })
                          }
                          className="p-2 bg-red-500 rounded-xl"
                        >
                          <Trash2 size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Stats Card ---------------- */
function StatCard({ title, value, colors }) {
  return (
    <div
      className={`rounded-3xl p-8 text-center bg-gradient-to-br ${colors}`}
    >
      <div className="text-4xl font-bold">{value}</div>
      <div className="opacity-90 mt-1">{title}</div>
    </div>
  );
}
