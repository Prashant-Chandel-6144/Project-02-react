import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import UserId from "./Components/UserId";

function App() {
  const [users, setUsers] = useState(null);
  const [num, setNum] = useState(1);
  useEffect(() => {
    fetch(`https://api.freeapi.app/api/v1/public/randomusers/${num}`)
      .then((res) => res.json())
      .then((result) => {
        console.log(result.data);
        setUsers(result.data);
        
      })
      .catch((err) => console.log(err));
  }, [num]);
  if (!users) return <div className="app-header"><h1>Loading...</h1></div>;
  console.log(users);

  return (
    <>
      <div className="app-header">
        <h1>☕ User Data by Id</h1>
      </div>
      <div className="user-container">
        <UserId 
          thumbnail={users?.picture?.large}
          name={users?.name?.first} 
          gender={users?.gender} 
          email={users?.email} 
        />
      </div>
      <div className="button-group">
        <button className="btn-increase" onClick={() => setNum(num + 1)}>
          → Increase
        </button>
        <button 
          className="btn-decrease" 
          onClick={() => setNum(num - 1)}
          disabled={num === 1}
        >
          ← Decrease
        </button>
      </div>
    </>
  );
}

export default App;
