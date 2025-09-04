import { useAuth } from "./contexts/AuthContext";
import "./index.css"
import Login from "./pages/Login";
import Home from "./pages/Home";

export default function LoginForm() {
  const user = useAuth().user;
  const loading = useAuth().loading;

  if (loading) {
    return (
      <div className="h-screen w-full flex bg-white items-center justify-center">
        <div
          className="w-28 h-28 border-[16px] border-white rounded-full animate-spin"
          style={{ borderTopColor: '#3498db', borderBottomColor: '#3498db' }}
        />
      </div>
    );
  }
  if (user == null) {
    return (
      <Login />
    );
  }
  else {
    return (
      <Home />
    );
  }
}