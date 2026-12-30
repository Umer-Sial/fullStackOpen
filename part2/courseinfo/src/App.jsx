const Course = ({ course }) => {
  return (
    <>
      <Header courseTitle={course.name} />
      <Content course={course} />
    </>
  );
};

const Header = ({ courseTitle }) => {
  console.log("header component working");

  return (
    <>
      <h1>{courseTitle}</h1>
    </>
  );
};

const Part = ({ part }) => {
  console.log("part working?");
  console.log(part);
  console.log(part.name);
  return (
    <>
      <p>
        {part.name} {part.exercises}
      </p>
    </>
  );
};

const Total = ({ course }) => {
  let totalExercises = 0;
  course.parts?.forEach((part) => {
    totalExercises += part.exercises;
  });
  return (
    <>
      <p>
        {" "}
        <strong> Total Exercises: {totalExercises} </strong>{" "}
      </p>
    </>
  );
};

const Content = ({ course }) => {
  return (
    <>
      {course.parts.map((part) => (
        <Part key={part.id} part={part} />
      ))}
      <Total course={course} />
    </>
  );
};

const App = () => {
  const course = {
    id: 1,
    name: "Half Stack application development",
    parts: [
      {
        name: "Fundamentals of React",
        exercises: 10,
        id: 1,
      },
      {
        name: "Using props to pass data",
        exercises: 7,
        id: 2,
      },
      {
        name: "State of a component",
        exercises: 14,
        id: 3,
      },
    ],
  };
  return (
    <>
      <Course course={course} />
    </>
  );
};

export default App;
