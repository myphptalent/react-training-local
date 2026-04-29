import { useState } from "react";
import Modal from "./components/Modal";
import Tabs from "./components/Tabs";
import Table from "./components/Table";
import "./App.css";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Tabs Data
  const tabs = [
    {
      label: "Home",
      content: <p>Welcome to Home Tab</p>,
    },
    {
      label: "Profile",
      content: <p>This is Profile Tab</p>,
    },
    {
      label: "Settings",
      content: <p>This is Settings Tab Content</p>,
    },
  ];

  // Table Data
  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Age", accessor: "age" },
    { header: "Mobile", accessor: "mobile" },
  ];

  const data = [
    { id: 1, name: "John", age: 25 , mobile: "2222221422"},
    { id: 2, name: "Alice", age: 30 , mobile: "2113333233"},
    { id: 3, name: "Bob", age: 28 , mobile: "3333333333"},
  ];

  return (
    <div className="container">
      <h1>Reusable Components Demo</h1>

      {/* Modal */}
      <button onClick={() => setIsModalOpen(true)}>
        Open Modal
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="My Modal"
      >
        <p>This is reusable modal content</p>
        <p>This is reusable modal content</p>
      </Modal>

      {/* Tabs */}
      <h2>Tabs</h2>
      <Tabs tabs={tabs} />

      {/* Table */}
      <h2>Table</h2>
      <Table columns={columns} data={data} />
    </div>
  );
}

export default App;