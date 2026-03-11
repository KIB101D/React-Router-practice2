import { useLocation } from "react-router-dom";

function HomePage() {
  const { state } = useLocation();
  return (
    <div>
      <h1>Home Page</h1>
      {state ? <p>You are logged in</p> : <p>Not logged in</p>}
    </div>
  );
}

export default HomePage;
