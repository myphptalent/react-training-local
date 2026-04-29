import useFetch from "../hooks/useFetch";

function Users() {
  const { data, loading, error } =
    useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading data</p>;
  
  return (
    <div className="card">
      <h2>User List</h2>
      <ol>
        {data.map((user) => (
          <li key={user.id}> <span>Name:</span> {user.name}</li>
        ))}
      </ol>
    </div>
  );
}

export default Users;