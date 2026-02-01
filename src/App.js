import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading,setLoading]= useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users')
      .then((res) => res.json())
      .then((data) =>{
        console.log(data);
        setUsers(data);
        setLoading(false);
      } );
  }, []);

  return (
    <div>
      <h1>GitHub Users</h1>
      <div className="container">
        {users.map((user) => (
          <div className="card" key={user.id}>
            <img src={user.avatar_url} alt="avatar" />
            <h3>{user.login}</h3>
            <a href={user.html_url} target="_blank" rel="noreferrer">
              View profile
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;



