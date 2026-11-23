
import React from 'react';
import AddUserInfo from './AddUserInfo';
import DisplayInfo from './DisplayInfo';

class MYComponents extends React.Component {

    state = {
        listUser: [
            {id: 1, name: 'cong.nguyen', age: '35', address: 'HN1'},
            {id: 2, name: 'cong1.nguyen', age: '36', address: 'HN2'},
            {id: 3, name: 'cong2.nguyen', age: '37', address: 'HN3'},
        ]
    }

    handleAddNewUser = (userObj) => {
        this.setState({
            listUser: [userObj, ...this.state.listUser]
        });
    }

    handeDeleteUser = (userId) => {
        let currentListUser = this.state.listUser;
        currentListUser = currentListUser.filter(item => item.id !== userId);
        this.setState({
            listUser: currentListUser
        });
    }   

    render() {
        return (
            <div>
                <AddUserInfo 
                    handleAddNewUser = {this.handleAddNewUser}
                />
                <br />
                <DisplayInfo 
                    handleDeleteUser = {this.handeDeleteUser}
                    listUser={this.state.listUser}
                />
            </div>
        );
    }
}

export default MYComponents;