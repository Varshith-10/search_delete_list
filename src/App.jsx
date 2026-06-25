import { useState } from 'react';
import './index.css';
const destinationsList = [
  {
    id: 1,
    name: 'Melaka Mosque',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/melaka-mosque-img.png',
  },
  {
    id: 2,
    name: 'Shrubland',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/shrubland-img.png',
  },
  {
    id: 3,
    name: 'New York',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/new-york-img.png',
  },
  {
    id: 4,
    name: 'Escarpment',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/escarpment-img.png',
  },
  {
    id: 5,
    name: 'Westminster Abbey',
    imgUrl:
      'https://assets.ccbp.in/frontend/react-js/westminster-abbey-img.png',
  },
  {
    id: 6,
    name: 'South Downs National Park',
    imgUrl:
      'https://assets.ccbp.in/frontend/react-js/south-downs-national-park-img.png',
  },
  {
    id: 7,
    name: 'National Historic Site',
    imgUrl:
      'https://assets.ccbp.in/frontend/react-js/national-historic-site-img.png',
  },
  {
    id: 8,
    name: 'Tower Bridge',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/tower-bridge-img.png',
  },
  {
    id: 9,
    name: 'Arc Here',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/arc-here-img.png',
  },
  {
    id: 10,
    name: 'Steeple',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/steeple-img.png',
  },
  {
    id: 11,
    name: 'Glaciokarst',
    imgUrl: 'https://assets.ccbp.in/frontend/react-js/glaciokarst-img.png',
  },
  {
    id: 12,
    name: 'Parco Nazionale delle Cinque Terre',
    imgUrl:
      'https://assets.ccbp.in/frontend/react-js/parco-nazionale-delle-cinque-terre-img.png',
  },
]
const App = () => {
  const [name, setName] = useState("");
  const [destinations, setDestinations] = useState(destinationsList)
  const onSearch = (event) =>{
    event.preventDefault();
    setName(event.target.value);
  }
  const filteredList = destinations.filter((eachName)=>
   eachName.name.toLowerCase().includes(name.toLocaleLowerCase())
  )
  const onDelete = (id) => {
    const updatedList = destinations.filter((eachName)=>
      eachName.id !== id
    )
    setDestinations(updatedList)
  }
  return (
   <div>
    <form>
      <input type="search" placeholder="Search" value={name} onChange={onSearch}/>
    </form>
     <ul>
      {filteredList.map((eachItem) =>(
        <li key={eachItem.id}>
          <img src={eachItem.imgUrl} alt={eachItem.name} />
          <p>{eachItem.name}</p>
          <button onClick={()=> onDelete(eachItem.id)}>Delete </button>
        </li>
      ))}
     </ul>
   </div>
  );
}

export default App