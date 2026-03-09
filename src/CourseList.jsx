import Course from './Course'
import { useEffect, useState } from 'react'

function CouseList() {

    const [courses, setCourses] = useState(null);

    const [dummy, setDummy] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {
        setTimeout(() => {  
        fetch('http://localhost:3000/coursess')
        .then(response => {
            if(!response.ok){
                throw Error("couldn't retrive data");
            }

            console.log(response);
            return response.json()    
        }).then(data => setCourses(data))
        .catch((error)=>{
            console.log(error.message);
            setError(error.message);
        })
    }, 1000)
    },[]);

    function handleDelete(id) {
        console.log(id);
        const newCourses = courses.filter((course) => course.id != id)
        setCourses(newCourses);
    }

    //courses.sort((x, y) => y.rating - x.rating)

    //const vfmCourses = courses.filter((course) => course.price<200)

    if(!courses){
        return (
        <>
            {!error && <p>Loading....</p>}
            {error && <p>{error}</p>}
        </>
    )
    }

    const coursesList = courses.map(
        (course) =>
            <Course key={course.id} name={course.name}
                image={course.image}
                price={course.price} rating={course.rating} delete={handleDelete} id={course.id}/>)

    return (
        <>
            {coursesList}
            <button onClick={()=>{setDummy(false)}}>Dummy Button</button>
        </>
    );
}

//npx json-server --watch data/dummyData.json --port 3000 --static ./data

export default CouseList