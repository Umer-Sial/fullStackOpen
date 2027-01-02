import { useState, useEffect } from "react";
import axios from "axios";

import Filter from "./components/Filter";
import PersonForm from "./components/PersonForm";
import ListDisplay from "./components/ListDisplay";

const App = () => {
  const [persons, setPersons] = useState([]);

  const [newName, setNewName] = useState("");

  const [newNumber, setNewNumber] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    console.log("effect");
    axios.get("http://localhost:3001/persons").then((response) => {
      console.log("promise fullfilled");
      setPersons(response.data);
    });
  }, []);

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

      <Filter value={searchQuery} onChange={handleSearchPerson} />

      <h2>Add new Entries:</h2>

      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        handleAddPerson={handleAddPerson}
        newNumber={newNumber}
        handleAddNumber={handleAddNumber}
      />

      <h2>Numbers</h2>
      <ListDisplay filteredPersons={filteredPersons} />
    </>
  );
};

export default App;
