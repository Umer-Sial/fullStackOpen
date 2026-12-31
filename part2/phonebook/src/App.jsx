import { useState } from "react";

const App = () => {
  const [person, setPerson] = useState([]);

  const [newName, setNewName] = useState("add a new person");

  const addPerson = (event) => {
    event.preventDefault();

    const personObject = {
      name: newName,
      id: String(person.length + 1),
    };

    setPerson(person.concat(personObject));
    setNewName("");

    // console.log("button clicked ", event.target);
  };

  const handleAddPerson = (event) => {
    //console.log(event.target.value);
    setNewName(event.target.value);
  };

  return (
    <>
      <h2>PhoneBook</h2>
      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleAddPerson} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {person.map((p) => (
        <p key={p.id}>{p.name}</p>
      ))}
      <div>debug: {newName}</div>
    </>
  );
};

export default App;
