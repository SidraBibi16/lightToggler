import React, { useReducer } from "react";

// Initial state
const initialState = { theme: "light" };

// Reducer function
const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        theme: state.theme === "light" ? "dark" : "light",
      };
    default:
      return state;
  }
};

const ThemeToggle = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const isDark = state.theme === "dark";

  const styles = {
    backgroundColor: isDark ? "#222" : "#f9f9f9",
    color: isDark ? "#fff" : "#000",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease",
  };

  return (
    <div style={styles}>
      <h1>{isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}</h1>
      <button
        onClick={() => dispatch({ type: "TOGGLE_THEME" })}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          marginTop: "20px",
          cursor: "pointer",
          border: "none",
          backgroundColor: "#4f46e5",
          color: "#fff",
          borderRadius: "5px",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeToggle;
