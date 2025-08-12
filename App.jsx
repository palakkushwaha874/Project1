import React from 'react';
import ToggleTheme from './Hooks/UseState/ToggleTheme';

function Student() {
  return `Student Component`
}

function StudentDetail(data) {
  console.log(data);
  return <>
    <h1>Name : {data.name}</h1>
    <h3>Batch : {data.Batch}</h3>
    <h3>Branch : {data.Branch}</h3>
    <h3>Year : {data.year}</h3>
  </>
}

const College = () => {
  return (
    <>
      <h1>Chitkara University</h1>
    </>
  )
}
const CollegetDetail = ({ coll_code, coll_name, Location }) => {
  console.log(coll_code, Location);
  return <>
    <h3>College_code : {coll_code}</h3>
    <h3>College_name : {coll_name}</h3>
    <h3>Location : {Location}</h3>
  </>
}

const Courses = (course_details) => {
  // console.log(course_details.course);

  // for(let i =0;i<course_details.course.length;i++){
  //   console.log(course_details.course[i])
  // }
  

  return (
    <>
      <h1>Course Details</h1>
      {
        course_details.course.map((item) => (
          <tr>
            <td>{item.course_id}</td>
            <td>{item.course_name}</td>
            <td>{item.duration}</td>
            <td>{item.mode_of_course}</td>
          </tr>
        ))
      }
    </>
  )
}



function App() {

  const course = [
    { course_id: 100, course_name: 'AI/ML', duration: '40 hrs', mode_of_course: 'online' },
    { course_id: 200, course_name: 'Cyber Security', duration: '45 hrs', mode_of_course: 'offline' },
    { course_id: 300, course_name: 'Cloud Computing', duration: '50 hrs', mode_of_course: 'offline' },
    { course_id: 400, course_name: 'Block Chain', duration: '20 hrs', mode_of_course: 'online' },
    { course_id: 500, course_name: 'ADSL', duration: '98 hrs', mode_of_course: 'online' }
  ]
  return (
    <div>
      <h1>This is a App Component.....</h1>
      <Student />
      <StudentDetail name='Mohan' Batch='B.Tech' Branch='CSE' year='2025' />
      <College />
      <CollegetDetail coll_name='Chitkara University' coll_code='0157' Location='Bhopal' />
      <Courses course={course} />


      <ToggleTheme/>
    </div>
  )
}

export default App