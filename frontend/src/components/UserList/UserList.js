import Axios from "axios";
import { useEffect, useState } from "react";
import UserListRow from "./UserListRow";
import "./UserList.css";

function UserList() {
    const [arr, setArr] = useState([]);

    useEffect(() => {
        Axios.get("http://localhost:4000/eventRoute/user-list")
            .then((res) => {
                if (res.status === 200) {
                    setArr(res.data);
                }
            })
            .catch((err) => alert(err));
    }, []);

    const ListItems = () => {
        return arr.map((val, ind) => (
            <UserListRow key={ind} obj={val} />
        ));
    };

    return (
        <div className="user-page">
            <h2 className="title">Registered Users</h2>

            <div className="table-wrapper">
                <table className="user-table">
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>{ListItems()}</tbody>
                </table>
            </div>
        </div>
    );
}

export default UserList;