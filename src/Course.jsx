import PropTypes from 'prop-types'
import { useEffect, useState } from 'react';

function Course(props) {


    const [purchased, setPurchased] = useState('false');

    function BuyCourse(discount) {
        console.log(props.name, "purchased with", discount, "% discount");
        setPurchased('true');
    }


    return (
        props.name && <div className="card">
            <img src={props.image} alt="" />
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <button onClick={() => BuyCourse(20)}>Buy Now</button>
            <button onClick={()=> props.delete(props.id)}>Delete</button>
            <p>{purchased}</p>
        </div>
    );
}

Course.PropTypes = {
    name : PropTypes.string,
    rating : PropTypes.number,
    show : PropTypes.bool
}

export default Course;  