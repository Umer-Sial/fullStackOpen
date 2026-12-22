const Header = ({courseTitle}) => {
  
    
      console.log('header component working')
    
  return(
    <>
    <h1>{courseTitle}</h1>

    </>
  )
} 

const Part = ({partNo}) => {
  return(
    <>

    <p>
        {partNo.name} {partNo.exc}
    </p>

    </>
  )
}

const Content = ({partNo1, exerciseNo1, partNo2, exerciseNo2, partNo3, exerciseNo3}) => {
      
        console.log('content comp working properly')
      
  return(
    <>
      
    <Part
    
      partNo = {{
        name: partNo1,
        exc: exerciseNo1
      }}

    />
    <Part
    
      partNo = {{
        name: partNo2,
        exc: exerciseNo2
      }}
    
    />
    <Part
    
      partNo = {{
        name: partNo3,
        exc: exerciseNo3
      }}
    
    />

    </>
  )
}

const Total = ({exerciseNo1, exerciseNo2, exerciseNo3} ) => {

    
      console.log('total comp working properly')
    

  return(
    <>
    
    <p> Number of exercises: { exerciseNo1 + exerciseNo2 + exerciseNo3} </p>

    </>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of component'
  const exercises3 = 14

  return(
    <>
      <Header
      
        courseTitle = {course}

      />
      <Content

        partNo1 = {part1}
        partNo2 = {part2}
        partNo3 = {part3}
        exerciseNo1 = {exercises1}
        exerciseNo2 = {exercises2}
        exerciseNo3 = {exercises3}

      />

      <Total
        exerciseNo1 = {exercises1}
        exerciseNo2 = {exercises2}
        exerciseNo3 = {exercises3}
      />

    </>
  )
}

export default App