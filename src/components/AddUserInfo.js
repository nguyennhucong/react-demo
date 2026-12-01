import React from "react";
import { useState } from "react";

const UserInfo = (props) => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [address, setAddress] = useState('');

    const handelOnMouseOver = (event) => {
        setName(event.target.value);
    }

    const handelOnsubmit = (event) => {
        console.log('>>> check data: ', name, age, address);
        event.preventDefault();
        props.handleAddNewUser({
            id: Math.floor(Math.random() * 1001),
            name: name,
            age: age,
            address: address
        })
        setName('');
        setAge('');
        setAddress('');
    }

    return (
            <div>
                My name is {name}, I am {age} years old and I live in {address}.

                <form onSubmit={handelOnsubmit}>
                    <input 
                         value={name}
                         type="text" 
                         onChange={handelOnMouseOver} 
                     />
                     <input value={age} type="number" onChange={(e) => setAge(e.target.value)} />
                    <input value={address} type="text" onChange={(e) => setAddress(e.target.value)} />
                    <button>Submit</button>
                 </form>
            </div>
        );
    }


 export default UserInfo;   