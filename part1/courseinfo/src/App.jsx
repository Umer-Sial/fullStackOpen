const Header = ({ courseTitle }) => {
  console.log("header component working");

  return (
    <>
      <h1>{courseTitle}</h1>
    </>
  );
};

const Part = ({ part }) => {
  return (
    <>
      <p>
        {part.name} {part.exercises}
      </p>
    </>
  );
};

const Content = ({ parts }) => {
  console.log("content comp working properly");
  console.log(parts[0]);
  return (
    <>
      <Part part={parts[0]} />

      <Part part={parts[1]} />

      <Part part={parts[2]} />
    </>
  );
};

const Total = ({ parts }) => {
  console.log("total comp working properly");

  return (
    <>
      <p>
        Number of exercises:{" "}
        {parts[0].exercises + parts[1].exercises + parts[2].exercises}{" "}
      </p>
    </>
  );
};

const App = () => {
  const course = "Half Stack application development";

  const parts = [
    {
      name: "Fundamentals of React",
      exercises: 10,
    },

    {
      name: "Using props to pass data",
      exercises: 7,
    },

    {
      name: "State of a component",
      exercises: 14,
    },
  ];

  return (
    <>
      <Header courseTitle={course} />

      <Content parts={parts} />

      <Total parts={parts} />
    </>
  );
};

export default App;
