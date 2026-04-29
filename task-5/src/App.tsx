
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Layout from "./layout/Layout";
import Home from "./pages/Home"
import About from "./pages/About"
import Login from "./pages/Login"
import LoginReactHookForm from "./pages/LoginHook"
import SignUp from "./pages/SignUp";
import FormBuilder from "./components/formbuilder/FormBuilder";
import ShopFeature from "./features/ShopFeature";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Contact from "./pages/Contact";


function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login/>} />
              <Route path="/login-react-hook-form" element={<LoginReactHookForm/>} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/form-builder" element={ <FormBuilder/> } />
              <Route path="/shop/*" element={<ShopFeature />} />
              <Route path="/contact" element={<Contact />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
