import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import AppName from './components/AppName'
import ClockSlogan from './components/ClockSlogan'
import ClockTime from './components/ClockTime'

const App = () => {
  return (
    <center>
      <AppName/>
      <ClockSlogan/>
      <ClockTime/>
    </center>

  )
}

export default App

