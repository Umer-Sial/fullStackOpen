import { useState } from "react";

const App = () => {
  const [person, setPerson] = useState([{ name: "Umer Sial" }]);

  const [newName, setNewName] = useState("");

  return (
    <>
      <h2>PhoneBook</h2>
      <form>
        <div>
          name: <input />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
    </>
  );
};

export default App;
