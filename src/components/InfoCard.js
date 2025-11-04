import {useState} from 'react';
import InfoCardItem from "./InfoCardItem";


function InfoCard() {
    const [data, setData] = useState([
        {Id:1, FirstName: 'Mortada', LastName: 'Issa'},
        {Id:2, FirstName: 'Wissam', LastName: 'Ajami'},
        {Id:3, FirstName: 'Ismail', LastName: 'Zein'}]
    );
    
    const [newFirstName, setNewFirstName] = useState('');
    const [newLastName, setNewLastName] = useState('');

    function addNewItem(e)
    {
        console.log(e.target.innerText);
        setData([...data, {FirstName: newFirstName, LastName: newLastName}]);
        setNewFirstName('');
        setNewLastName('');
    }

    return (
        <div>
             <h1>Info Card</h1>

             {data.map((item)=> {
                return (
                    <InfoCardItem 
                        key={item.id}
                        firstName={item.FirstName}
                        lastName={item.LastName} 
                    />
                );
             } )}

             <p>Enter First Name <input value={newFirstName} onChange={(e) => setNewFirstName(e.target.value)}></input></p>
             <p>Enter Last Name <input value={newLastName} onChange={(e) => setNewLastName(e.target.value)}></input></p>
             <button onClick={(e) => addNewItem(e)} >Add New Item</button>
        </div>
    );
}

export default InfoCard;