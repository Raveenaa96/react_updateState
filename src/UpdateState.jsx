import {useState} from "react"

export function UpdateState () {
    const [count, setIncrement] = useState(0);
    const [decrementCount, setDecrementCount] = useState(100);
    const [candidateName, setCandidateName] = useState(["Mahee","Alan"]);
    const [studentTable, setStudentTable] = useState([
        {
            studentId: '1',
            studentName: 'Mahee',
            department: 'BCA'
        },
        {
            studentId: '2',
            studentName: 'Alan',
            department: 'BSc'
        }
    ]);
    const handleClick = () => {
        setIncrement (count + 1);
    }
    const parameterizedIncrement = (input) => {
        setIncrement(count + input);
    }
    const parameterizedDecrement = (input) => {
        setDecrementCount(decrementCount - input);
    }
    return <div>
        <h1> State Update using Setter Function</h1>
        <p>Increment Count: {count}</p>
        <button onClick= {handleClick}>Increase Count by 1</button>
         {" "}
        <button onClick= {() => parameterizedIncrement(5)}>Increase Count by 5</button>
        <p>Decrement Count: {decrementCount}</p>
        <button onClick= {() => setDecrementCount(decrementCount - 1)}>Decrease Count by 1</button>
         {" "}
        <button onClick= {() => parameterizedDecrement(10)}>Decrease Count by 10</button>
        <div>
            <h1>Add & Update Array of students list</h1>
            <ul>
                {candidateName && candidateName.length !=0 ? (
                    candidateName.map((value,index) => {
                        return <li key={index}>{value}</li>
                    })
                )
                : 
                (
                    <li>No Records Found</li>
                )
            }
            </ul>
            <button onClick={() => setCandidateName([...candidateName, "Iniya"])}>Add Student</button>
        </div>
        <div>
            <h1>Add and Update Object in Student Table</h1>
            <table border={2}>
                <thead>
                    <tr>
                        <th>STUDENT ID</th>
                        <th>STUDENT NAME</th>
                        <th>DEPARTMENT</th>
                    </tr>
                </thead>
                <tbody>
                    {(studentTable && studentTable.length !=0) ? (
                        studentTable.map((value,index) => {
                            const { studentId,studentName,department } = value;
                          return <tr key={index}>
                                    <td>{studentId}</td>
                                    <td>{studentName}</td>
                                    <td>{department}</td>
                                </tr>

                        })
                    ) :
                    (
                        <tr>
                            <td colSpan={3}>No Records Found</td>
                        </tr>
                    )
                }
                </tbody>
            </table>
            <button style={{marginTop: "10px"}} onClick={() => setStudentTable([...studentTable, {studentId:"3", studentName:"Iniya",department:"ECE"}])}>Add Student</button>
        </div>
    </div>
}