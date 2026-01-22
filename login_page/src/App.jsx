import Button from "./components/button";
import Header from "./components/header";
import LoginPage from "./pages/login";

export const App = () => (
  <div className="container">
    <Header />
    <LoginPage />
    <Button text={"Limpar"} />
  </div>
);
