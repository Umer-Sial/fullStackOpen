const Total = ({ course }) => {
  const result = course.parts?.reduce((acc, obj) => {
    return acc + obj.exercises;
  }, 0);

  return (
    <>
      <p>
        <strong>Total Exercises: {result}</strong>
      </p>
    </>
  );
};

export default Total;
