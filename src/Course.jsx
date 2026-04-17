const course1 = "Course Name"

function Course(props){
    return(
        <div className="card">
            <img src="https://tse2.mm.bing.net/th/id/OIP.iVzYAatqOzIgGyWOtvq9TgHaOp?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />

            <h2>{props.name}</h2>
            <p>{props.price}</p>
        </div>
    );
}
export default Course