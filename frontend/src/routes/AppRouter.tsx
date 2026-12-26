import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../dashboard/Home";
import SignIn from "../auth/SignIn";
import SignUp from "../auth/SignUp";
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}
export default AppRouter;
