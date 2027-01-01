import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([]);

  const [newName, setNewName] = useState("");

  const [newNumber, setNewNumber] = useState("");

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
      number: newNumber,
    };

    setPersons(persons.concat(personObject));
    setNewName("");
    setNewNumber("");

    // console.log("button clicked ", event.target);
  };

  const handleAddPerson = (event) => {
    //console.log(event.target.value);
    setNewName(event.target.value);
  };

  const handleAddNumber = (event) => {
    //console.log(event.target.value);
    setNewNumber(event.target.value);
  };

  return (
    <>
      <h2>PhoneBook</h2>
      <form onSubmit={addPerson}>
        <div>
          name:{" "}
          <input
            value={newName}
            onChange={handleAddPerson}
            placeholder="Add a new Person:"
          />
        </div>
        <div>
          number:{" "}
          <input
            value={newNumber}
            onChange={handleAddNumber}
            placeholder="Add a Number:"
          />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map((p) => (
        <p key={p.id}>
          {p.name} {p.number}
        </p>
      ))}
      <div>debug: {newName}</div>
    </>
  );
};

export default App;
