import { useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Card from './weather.jsx'
import './App.css'


function App() {
  const [newId, setNewId] = useState('');

  const handleSearchAndScroll = (e) => {
    const searchedValue = e.target.value;
    setNewId(searchedValue); 

    const targetId = searchedValue.toLowerCase().trim();

    const targetElement = document.getElementById(targetId);

    (targetElement)? targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' }): none ;

  };

  return (

    <>
        <div className="header">
          <h1 style={{ fontSize: '76px' }}>Weather's</h1>
          <input type="text"
          placeholder='search the place' 
          value={newId}
          onChange={handleSearchAndScroll} />
          
        </div>
      <str>
        <div className="container" id="chennai">
          <Card  name="Chennai" lon={76.2602} lat={12.4694} />
        </div>
        <div className="container" id="mumbai">
          <Card  name="Mumbai" lon={72.8777} lat={19.0760} />
        </div>
        <div className="container" id="delhi">
          <Card  name="Delhi" lon={77.1025} lat={28.7041} />
        </div> 
        <div className="container"id="kolkata">
          <Card  name="Kolkata" lon={88.3639} lat={22.5726} />
        </div>  
        <div className="container" id="bangalore"> 
          <Card  name="Bangalore" lon={77.5946} lat={12.9716} />
        </div>
        <div className="container" id="hyderabad">
          <Card  name="Hyderabad" lon={78.4867} lat={17.3850} />
        </div>
        <div className="container" id="pune">
          <Card  name="Pune" lon={73.8567} lat={18.5204} />
        </div>
        <div className="container" id="ahmedabad">
          <Card name="Ahmedabad" lon={72.5714} lat={23.0225} />
        </div>
        <div className="container" id="jaipur">
          <Card name="Jaipur" lon={75.7873} lat={26.9124} />
        </div>
        <div className="container" id="lucknow">
          <Card name="Lucknow" lon={80.9462} lat={26.8467} />
        </div>
        <div className="container" id="kanpur">
          <Card name="Kanpur" lon={80.3319} lat={26.4499} />
        </div>
        <div className="container" id="nagpur">
          <Card name="Nagpur" lon={79.0882} lat={21.1458} />
        </div>
        <div className="container" id="indore">
          <Card name="Indore" lon={75.8577} lat={22.7196} />
        </div>
        <div className="container" id='thane'>
          <Card name="Thane" lon={72.9633} lat={19.2183} />
        </div>
        <div className="container" id="bhopal">
          <Card name="Bhopal" lon={77.4126} lat={23.2599} />
        </div>
        <div className="container" id="visakhapatnam">
          <Card name="Visakhapatnam" lon={83.2185} lat={17.6868} />
        </div>
        <div className="container" id="pimpri-chinchwad">
          <Card name="Pimpri-Chinchwad" lon={73.7900} lat={18.6298} />
        </div>
        <div className="container" id="kochi">
          <Card name="kochi" lon={76.2673} lat={9.9312} />
        </div>
        <div className="container" id="vadodara">
          <Card name="Vadodara" lon={73.1812} lat={22.3072} />
        </div>
        <div className="container" id="coimbatore">
          <Card name="Coimbatore" lon={76.9560} lat={11.0168} />
        </div>
        <div className="container" id="patna">
          <Card name="Patna" lon={85.1376} lat={25.5941} />
        </div>
        <div className="container" id="madurai">
          <Card name="Madurai" lon={78.1198} lat={9.9252} />
        </div>
        <div className="container" id="jamshedpur">
          <Card name="Jamshedpur" lon={86.1890} lat={22.8046} />
        </div>
        <div className="container" id="nashik">
          <Card name="Nashik" lon={73.7898} lat={19.9975} />
        </div>
        <div className="container" id="faridabad">
          <Card name="Faridabad" lon={77.3120} lat={28.4089} />
        </div>
        <div className="container" id="meerut">
          <Card name="Meerut" lon={77.7064} lat={28.9845} />
        </div>
        <div className="container" id="rajkot">
          <Card name="Rajkot" lon={70.8022} lat={22.3039} />
        </div>
        <div className="container" id="kalyan-dombivli">
          <Card name="Kalyan-Dombivli" lon={73.1277} lat={19.2403} />
        </div>
        <div className="container" id="vasai-virar">
          <Card name="Vasai-Virar" lon={72.8397} lat={19.3910} />
        </div>
        <div className="container" id="varanasi">
          <Card name="Varanasi" lon={82.9739} lat={25.3176} />
        </div>
        <div className="container" id="srinagar">
          <Card name="Srinagar" lon={74.7973} lat={34.0837} />
        </div>
        <div className="container" id="aurangabad">
          <Card name="Aurangabad" lon={75.3208} lat={19.8762} />
        </div>
        <div className="container" id="dhanbad">
          <Card name="Dhanbad" lon={86.4304} lat={23.7957} />
        </div>
        <div className="container" id="amritsar">
          <Card name="Amritsar" lon={74.8723} lat={31.6340} />
        </div>
        <div className="container"id="navi-mumbai">
          <Card  name="Navi Mumbai" lon={73.0297} lat={19.0330} />
        </div>
        <div className="container" id="allahabad">
          <Card name="Allahabad" lon={81.8463} lat={25.4358} />
        </div>
        <div className="container" id="ranchi">
          <Card name="Ranchi" lon={85.3096} lat={23.3441} />
        </div>
        <div className="container" id="howrah">
          <Card name="Howrah" lon={88.3294} lat={22.5958} />
        </div>
        <div className="container" id="coimbatore">
          <Card name="Coimbatore" lon={76.9560} lat={11.0168} />
        </div> 
      </str>
    </>
  )
}

export default App
