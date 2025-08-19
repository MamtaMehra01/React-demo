import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Auth0Provider } from '@auth0/auth0-react';
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './Redux/Store.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Auth0Provider
      domain="dev-mazbfmwaclgyz02r.us.auth0.com"
      clientId="2qqp0kMeVQO4vCBkykte2V9CtlrzPwTG"
      authorizationParams={{ redirect_uri: window.location.origin }}>
      <Provider store={store}>
        <App />
      </Provider>
    </Auth0Provider>
  </BrowserRouter>
)
