import React, { lazy, Suspense, useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import LayoutA from "./components/Admin/Layout";
import TribalEducation from "./components/Project/TribalEducation";
import DisasterRelief from "./components/Project/Naturaldisaster";
import EnvironmentalProtection from "./components/Project/EnvironmentalProtection";
import WomenEmpowerment from "./components/Project/WomenEmpowerment";
import Project from "./pages/Project";
import Donate from "./pages/Donate";
import Food from "./components/Project/Food";
import CheckoutAdvanced from "./pages/Checkout";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Dashboard from "./components/Admin/Dashboard";
import ListingPage from "./pages/ListingPage";
import DailyActivity from "./pages/DailyActivity";
import { userDataContext } from "./Context/UserContext";
import DailyAct from "./components/Admin/DailyAct";
import Success from "./pages/Success";



const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Testimonial = lazy(() => import("./pages/Testimonial"));
const Media = lazy(() => import("./pages/Media"));
const YouthEmpowerment = lazy(() => import("./components/Project/Youthempowerment"));



const Loader = () => (
  <div className="h-screen flex items-center justify-center">
    <span className="animate-pulse text-primary text-xl">Enjoying...</span>
  </div>
);

export default function App() {

  let {userData, loading} =useContext(userDataContext)
  
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<Layout />}>

          {/* Main Routes */}

          <Route path="/" element={<Home />} />
          
          
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonials" element={<Testimonial />} />
          <Route path="/media" element={<Media />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/checkout" element={<CheckoutAdvanced />} />

          <Route path="/dailyactivity" element={ <DailyActivity /> } />
          <Route path="/success" element={ <Success /> } />


         

          {/*Projects Route - To be added in future*/}
          <Route path="/projects/youth-empowerment" element={<YouthEmpowerment />} />
          <Route path="/projects/tribal-education" element={<TribalEducation />} />
          <Route path="/projects/essentials" element={<Food />} />
          <Route path="/projects/women-empowerment" element={<WomenEmpowerment />} />
          <Route path="/projects/disaster-relief" element={<DisasterRelief />} />
          <Route path="/projects/environment" element={<EnvironmentalProtection />} />
          



        </Route>

        <Route element={<LayoutA />}>


         {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />

           {/* Admin Route */}
          <Route path="/admin/logIn" element={<Login />} />
          <Route path="/admin/signUpharekrishna@108" element={<SignUp />} />
          <Route path="/admin/listingpage" element={<ListingPage />} />
          

          <Route path="/dailyact" element={<DailyAct />}  />

        </Route>
      </Routes>
    </Suspense>
  );
}
