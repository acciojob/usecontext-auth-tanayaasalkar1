import { useContext } from 'react';
import AuthContext from './AuthContext.jsx';

function Auth() {
  const { isAuth, setIsAuth } = useContext(AuthContext);

  function handleChange(e) {
    setIsAuth(e.target.checked);
  }

  return (
    <div>
      <h2>Verify you are not a robot</h2>

      <input
        type="checkbox"
        onChange={handleChange}
      />

      <label> I am not a robot</label>

      <h3>
        {isAuth
          ? "You are authenticated"
          : "You are not authenticated"}
      </h3>
    </div>
  );
}

export default Auth;
