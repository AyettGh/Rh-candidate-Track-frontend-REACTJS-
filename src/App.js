import {BrowserRouter as Router , Routes , Route } from "react-router-dom";



//import class
import Home from "./views/Home";
import Categoory from "./views/Categoory";
import About from "./views/About";
import JobDetail from "./views/JobDetail";
import JobList from "./views/JobList";
import Layout from "./views/Layout";
import Login from "./views/Login";
import Register from "./views/Register";
import Forget from "./views/Forget";
import Reset from "./views/Reset";
import OfferByCategory from "./views/OfferByCategory";
import CandidateList from "./views/CandidateList";
import InterviewList from "./views/InterviewList";
import Account from "./views/Account";




function App() {
  return (
    <Router>
     <Routes>
      <Route path="/" element={<Home/>}>
       <Route path="/" element={<Layout/>}/>
        <Route path="/category" element={<Categoory/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/job-detail/:id" element={<JobDetail/>}/>
            <Route path="/category/:id" element={<OfferByCategory/>}/>

      <Route path="/job-list" element={<JobList/>}/>
      <Route path="/myPosts" element={<CandidateList/>}/>
      <Route path="/interview" element={<InterviewList/>}/>
      <Route path="/account" element={<Account/>}/>


      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/forget" element={<Forget/>}/>
      <Route path="auth/reset/:token" element={<Reset/>}/>


      
      </Route>
     


     
     </Routes>
    </Router>

  );
}

export default App;
