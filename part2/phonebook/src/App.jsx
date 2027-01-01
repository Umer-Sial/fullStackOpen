import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "040-123456", id: 1 },
    { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
    { name: "Dan Abramov", number: "12-43-234345", id: 3 },
    { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
  ]);

  const [newName, setNewName] = useState("");

  const [newNumber, setNewNumber] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const filteredPersons = persons.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.number.includes(searchQuery),
  );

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

  const handleSearchPerson = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <>
      <h2>PhoneBook</h2>
      <div>
        Filter:{" "}
        <input
          value={searchQuery}
          onChange={handleSearchPerson}
          placeholder="Search a Person"
        />
      </div>
      <h2>Add new Entries:</h2>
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
      <ul>
        {filteredPersons.map((p) => (
          <li key={p.id}>
            {p.name} {p.number}
          </li>
        ))}
      </ul>
    </>
  );
};

export default App;
