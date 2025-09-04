import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useState } from "react";
import { useSnackbar } from "../contexts/SnackbarContext";

const Login = () => {
  const { showSnackbar } = useSnackbar();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const login = async (event: React.FormEvent) => {
    event.preventDefault();

    let hasError = false;
    setUsernameError("");
    setPasswordError("");

    if (!username) {
      setUsernameError("Please enter your username.");
      hasError = true;
    }

    if (!password) {
      setPasswordError("Please enter your password.");
      hasError = true;
    }

    if (hasError) return;
    try {
      await signInWithEmailAndPassword(auth, username + "@email.com", password); // Firebase requires email to be in a valid format
      showSnackbar("You have been logged in succesfully", "success");
    } catch (error) {
      console.log("Login error:", error);
      showSnackbar("Error while logging in", "error");
    }
  };

  return (
    <div className="h-screen w-full flex bg-white items-center justify-around">
      <section className="font-bold bg-[#b5c9ff] flex flex-col rounded-2xl items-center justify-center p-10 space-y-6">
        <p className="text-4xl">Kutnitor</p>
        <form className="flex flex-col space-y-6 items-center w-full">
          <div>
            <input placeholder="Username" className="border-black border-2 rounded-lg p-2" value={username} onChange={(e) => setUsername(e.target.value)} />
            {usernameError && <p className="text-red-600 text-sm mt-1">{usernameError}</p>}
          </div>
          <div>
            <input placeholder="Password" className="border-black border-2 rounded-lg p-2" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
            {passwordError && <p className="text-red-600 text-sm mt-1">{passwordError}</p>}
          </div>
          <button className="bg-black text-white rounded-lg p-2 cursor-pointer w-1/2" onClick={login}>Log in</button>
        </form>
      </section>
    </div>
  );
}

export default Login;