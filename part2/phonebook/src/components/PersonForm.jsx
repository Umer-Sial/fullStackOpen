const PersonForm = ({
  onSubmit,
  newName,
  handleAddPerson,
  newNumber,
  handleAddNumber,
}) => {
  return (
    <>
      <form onSubmit={onSubmit}>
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
    </>
  );
};

export default PersonForm;
