import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import SmoothScroll from "./components/SmoothScroll";
import AuthContext from "./Context/AuthContext.jsx";
import UserContext from "./Context/UserContext.jsx";
import ListingContext from "./Context/ListingContext.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
    <BrowserRouter>
    <AuthContext >
      <UserContext>
        <ListingContext>
          <App />
        </ListingContext>
      
      </UserContext>
      </AuthContext>
    </BrowserRouter>
 
);
