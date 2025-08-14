import React from 'react';
import styles from './Todos.module.css';

const Todos = () => {
  const isLoggedIn = localStorage.getItem("sessionUser");

  const handleLogout = () => {
    localStorage.removeItem("sessionUser");
    window.location.reload();
  };

  return (
    <div className={styles.todos}>
      <h1>Todos Component</h1>

      {isLoggedIn && (
        <button className={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      )}
    </div>
  );
};

export default Todos;
