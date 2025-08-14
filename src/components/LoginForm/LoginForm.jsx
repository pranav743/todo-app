import React, { useReducer } from "react";
import styles from "./LoginForm.module.css";
import { authApi } from "../../api/authApi";

const initialState = {
  username: "",
  password: "",
  status: "idle", // idle | loading | success | error
  error: null,
  loggedInUsername: "",
};

const handleChange = (state, action) => {
  switch (action.type) {
    case "CHANGE_INPUT":
      return {
        ...state,
        [action.fieldName]: action.value,
      };
    case "SET_ERROR":
      return {
        ...state,
        error: action.error,
        status: "error",
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
      };
    case "SET_STATUS":
      return {
        ...state,
        status: action.status,
      };
    case "SET_USER":
      return {
        ...state,
        loggedInUsername: state.username,
      };
    default:
      return state;
  }
};

const LoginForm = () => {
  const [state, dispatch] = useReducer(handleChange, initialState);

  const handleInputChange = (e) => {
    dispatch({
      type: "CHANGE_INPUT",
      fieldName: e.target.name,
      value: e.target.value,
    });
    dispatch({ type: "CLEAR_ERROR" });
  };

  const handleSubmit = async () => {

    const { username, password } = state;

    if (!username || !password) {
      dispatch({
        type: "SET_ERROR",
        error: "Username and password are required.",
      });
      return;
    }

    dispatch({ type: "SET_STATUS", status: "loading" });

    try {
      const user = await authApi.login({ username, password });
      localStorage.setItem("sessionUser", JSON.stringify(user));
      dispatch({ type: "SET_USER" });
      dispatch({ type: "SET_STATUS", status: "success" });
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        error: error?.message || "Login failed. Please try again.",
      });
    }
  };

  return (
    <div className={styles.loginform}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            name="username"
            id="username"
            value={state.username}
            onChange={handleInputChange}
            className={styles.input}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="password"
            id="password"
            value={state.password}
            onChange={handleInputChange}
            className={styles.input}
          />
        </div>

        {state.error && <p className={styles.error}>{state.error}</p>}

        <button
          type="submit"
          disabled={state.status === "loading"}
          className={styles.button}
        >
          {state.status === "loading" ? "Logging in..." : "Login"}
        </button>

        {state.status === "success" && (
          <p className={styles.success}>Logged in successfully!</p>
        )}
      </form>
    </div>
  );
};

export default LoginForm;
