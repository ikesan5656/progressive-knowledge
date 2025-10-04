import "./App.css";
import { AppFooter } from "./components/AppFooter";
import { AppHeader } from "./components/AppHeader";
import { MainBox } from "./components/common/Containers";
import { BrowserRouter as Router } from "react-router";
import AppRoutes from "./AppRoutes";

function App() {
  return (
    <Router>
      <MainBox>
        <AppHeader />
        <AppRoutes />

        <AppFooter />
      </MainBox>
    </Router>
  );
}

export default App;
