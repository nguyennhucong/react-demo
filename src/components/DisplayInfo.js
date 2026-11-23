import React, {useState} from "react";
import './DisplayInfo.scss';
import logo from '../logo.svg';

// class DisplayInfo extends React.Component {

//     state = {
//         isShowListUser: true
//     }
    


//     render() {
//         const { listUser} = this.props;

//         return (
//             <div className="display-info-container">
                
//                 { true &&
//                     <>
//                         {listUser.map((user, index) => {
//                             return (
//                                     <div key={user.id} className={+user.age > 35 ? 'red' : 'green'}>
//                                         <div>
//                                             My name is {user.name}, I am {user.age} years old and I live in {user.address}.
//                                         </div>
//                                         <div>
//                                             <button onClick={() => this.props.handleDeleteUser(user.id)}>Delete</button>
//                                         </div>
//                                     </div>
//                                 );
//                         })}
//                     </>
//                 }
                  
//             </div>
            
//         )    
//         }
//     }


const DisplayInfo = (props) => {
    const { listUser } = props;

    const [isShowListUser, setIsShowListUser] = useState(true);

    const handleShowHideListUser = () => {
        setIsShowListUser(!isShowListUser);
    }

    return (
        <div className="display-info-container">
            <div>
                <button onClick={handleShowHideListUser}>
                    {isShowListUser ? 'Hide list user' : 'Show list user'}
                </button>
            </div>
            { isShowListUser &&
                <>
                    {listUser.map((user, index) => {
                        return (
                            <div key={user.id} className={+user.age > 35 ? 'red' : 'green'}>
                                <div>
                                    My name is {user.name}, I am {user.age} years old and I live in {user.address}.
                                </div>
                                <div>
                                    <button onClick={() => props.handleDeleteUser(user.id)}>Delete</button>
                                </div>
                            </div>
                        );
                    })}
                </>
            }
        </div>
    );
};

export default DisplayInfo;