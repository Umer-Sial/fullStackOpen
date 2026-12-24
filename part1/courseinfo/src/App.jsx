const Header = ({ courseTitle }) => {
  console.log("header component working");

  return (
    <>
      <h1>{courseTitle}</h1>
    </>
  );
};

const Part = ({ partNo }) => {
  return (
    <>
      <p>
        {partNo.name} {partNo.exercises}
      </p>
    </>
  );
};

const Content = ({ part1, part2, part3 }) => {
  console.log("content comp working properly");

  return (
    <>
      <Part partNo={part1} />

      <Part partNo={part2} />

      <Part partNo={part3} />
    </>
  );
};

const Total = ({ exerciseNo1, exerciseNo2, exerciseNo3 }) => {
  console.log("total comp working properly");

  return (
    <>
      <p> Number of exercises: {exerciseNo1 + exerciseNo2 + exerciseNo3} </p>
    </>
  );
};

const App = () => {
  const course = "Half Stack application development";
  const part1 = {
    name: "Fundamentals of React",
    exercises: 10,
  };

  const part2 = {
    name: "Using props to pass data",
    exercises: 7,
  };

  const part3 = {
    name: "State of a component",
    exercises: 14,
  };

  return (
    <>
      <Header courseTitle={course} />
      <Content part1={part1} part2={part2} part3={part3} />

      <Total
        exerciseNo1={part1.exercises}
        exerciseNo2={part2.exercises}
        exerciseNo3={part3.exercises}
      />
    </>
  );
};

export default App;

