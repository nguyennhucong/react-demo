
import React from 'react';
import AddUserInfo from './AddUserInfo';
import DisplayInfo from './DisplayInfo';
import { useState } from 'react';

const MYComponents = (props) => {
    const [listUser, setListUser] = useState([
        { id: 1, name: "Công", age: 35, address: "HN" },
        { id: 2, name: "Lan", age: 28, address: "HCM" },
    ]);

    const handleAddNewUser = (userObj) => {
        console.log('>>> check data parent: ', userObj);
        setListUser([userObj, ...listUser]);
    }

    const handeDeleteUser = (userId) => {
        let currentListUser = listUser;
        currentListUser = currentListUser.filter(item => item.id !== userId);
        setListUser(currentListUser);
    }   

    return (
        <div>
            <AddUserInfo handleAddNewUser={handleAddNewUser} />
            <br />
            <DisplayInfo handleDeleteUser={handeDeleteUser} listUser={listUser} />
        </div>
    );
}

export default MYComponents;