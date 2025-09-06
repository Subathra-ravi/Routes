import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const Course = () => {
  return (
    <div>
      <h1>You're in the Course Page</h1>
      <div>
        <h2>Nested Pages</h2>

        <Link style={{ padding: "8px" }} to="search">Search</Link>
        <Link style={{ padding: "8px" }} to="list">List</Link>
      </div>
      <Outlet />
    </div>
  );
};

export default Course;