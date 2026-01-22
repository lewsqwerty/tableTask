import { useState } from "react";
import Form from "./components/form";
import Table from "./components/table";

function App() {
  const [userList, setUserList] = useState([]);
  const [editUser, setEditUser] = useState(null);
  return (
    <div className="w-[75%] max-w-285 mx-auto">
      <Form
        userList={userList}
        setUserList={setUserList}
        editUser={editUser}
        setEditUser={setEditUser}
      />

      <Table
        userList={userList}
        setUserList={setUserList}
        setEditUser={setEditUser}
      />
    </div>
  );
}

export default App;
