import { signOut } from "firebase/auth";
import { useAuth } from "../contexts/AuthContext"
import { auth } from "../utils/firebase";
import { useSnackbar } from "../contexts/SnackbarContext";
import { useMediaQuery } from "@mui/material";

const Appbar = () => {
  const user = useAuth().user;
  const { showSnackbar } = useSnackbar();
  const isSmallDevice = useMediaQuery('(max-width:830px)');

  const logout = async () => {
    await signOut(auth);
    showSnackbar("You have been logged out succesfully", "success");
  };

  return (
    <header className={`text-center ${isSmallDevice ? "p-2" : "p-4"} bg-[#b5c9ff] items-center justify-between flex`}>
      <h1 className={`${isSmallDevice ? "text-2xl" : "text-4xl"} font-bold`}>Kutnitor</h1>
      <section className="flex items-center space-x-4">
        <p className={`${isSmallDevice ? "text-lg" : "text-2xl"} font-bold`}>{user?.email?.split("@")[0]}</p>
        <i className={`fa ${isSmallDevice ? "fa-lg" : "fa-2x"} fa-sign-out cursor-pointer`} aria-hidden="true" onClick={logout}></i>
      </section>
    </header>
  )
}

export default Appbar;