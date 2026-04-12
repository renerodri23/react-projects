interface Course {
    id: number;
    title: string;
    description: string;
    duration: string;
}

const CourseList: React.FC< {courses: Course[]}> = ({courses}) => {
    return(
        <ul>
            {
                courses.map(course =>(
                    <li>
                        <h2>{course.title}</h2>
                        <p>{course.description}</p>
                        <p>{course.duration}</p>
                    </li>
                ))
            }
        </ul>
    )
}

export default CourseList;