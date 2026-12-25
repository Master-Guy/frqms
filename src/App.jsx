import "./App.css"

import React from "react"
import {
    Text,
} from "react-native"
import {
    BrowserRouter,
    Route,
    Routes,
} from "react-router-dom"

import BrandSvg from "./brand.svg?react"
import ClientForm from "./ClientForm.jsx"
import CreateRequest from "./CreateRequest.jsx"
import Welcome from "./Welcome.jsx"

function NonActive() {
    return (
        <Text>Please complete the form on the right</Text>
    )
}

function App() {
    return (
        <BrowserRouter>
            <div className='root'>
                <div className='menu'>
                    <div className='menuLogo'>
                        <BrandSvg />
                    </div>
                    <div className='menuContent' id='menuContent'>
                        <NonActive />
                    </div>
                </div>
                <div className='mainContent'>
                    <Routes>
                        <Route path="/" element={<Welcome />} />
                        <Route path="/client" element={<ClientForm />} />
                    </Routes>
                    <CreateRequest />
                </div>
            </div>
        </BrowserRouter>
    )
}

export default App
