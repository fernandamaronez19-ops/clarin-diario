import{stricmode} from"react"
import {createRoot } from'<react-do /m/client>'
import App from 'App.JSX'
import '/styles/global.css'
import '/styles/variables.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
