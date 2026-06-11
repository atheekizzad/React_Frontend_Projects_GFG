import "./App.css";
import Ip from "./Components/IPAddress/Ip";
import LocationTracker from "./Components/Location Updater/LocationTracker";
import Mapshow from "./Components/Location Updater/Mapshow";
import LocationName from "./Components/LocationFinder/LocationName";

function App() {
  return (
    <div className="App">
      <Ip></Ip>
      <LocationTracker></LocationTracker>
      <LocationName></LocationName>
    </div>
  );
}

export default App;
