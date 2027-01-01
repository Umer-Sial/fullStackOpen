import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([]);

  const [newName, setNewName] = useState("add a new person");

  const addPerson = (event) => {
    event.preventDefault();

    const nameExists = persons.some(
      (p) => p.name.toLowerCase() === newName.trim().toLowerCase(),
    );
    // console.log(nameExists);
    if (nameExists) {
      alert(`${newName} is already added to phonebook`);
      return;
    }
    const personObject = {
      name: newName,
      id: String(persons.length + 1),
    };

    setPersons(persons.concat(personObject));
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
      {persons.map((p) => (
        <p key={p.id}>{p.name}</p>
      ))}
      <div>debug: {newName}</div>
    </>
  );
};

export default App;
