// import './App.css';
// import DisplayPost from './Components/DisplayPosts';
// import AddPost from './Components/AddPost';
// import {BrowserRouter,Route,Routes} from "react-router-dom"
// import ViewPost from './Components/ViewPosts';

// function App() {
//   return (
//     <div className="App">
      

// <BrowserRouter>

// <Routes>

// <Route path='/' element={<DisplayPost/>}></Route>

// <Route path='/Add' element={<AddPost/>}></Route>
// <Route path='/posts/:id' element={<ViewPost/>}></Route>




// </Routes>



// </BrowserRouter>



//     </div>
//   );
// }

// export default App;



import './App.css';
import DisplayPost from './Components/DisplayPosts';
import AddPost from './Components/AddPost';
import ViewPost from './Components/ViewPosts';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DisplayPost />} />
        <Route path="/add" element={<AddPost />} />
        <Route path="/view/:id" element={<ViewPost />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;



