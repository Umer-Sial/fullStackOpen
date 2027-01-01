const Filter = ({ value, onChange }) => {
  return (
    <>
      <div>
        Filter:{" "}
        <input
          value={value}
          onChange={onChange}
          placeholder="Search a Person"
        />
      </div>
    </>
  );
};

export default Filter;
