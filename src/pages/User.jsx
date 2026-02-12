import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";


function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  
  /* 🔄 Loading */
  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-600 text-lg font-medium">
          Loading user data...
        </p>
      </div>
    );
  }

  /* Error */
  if (error || !user) {
    return (
      <div className="text-center mt-6">
        <p className="text-red-500 text-lg font-semibold">
          User not found
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">
        User Details
      </h2>

      {/* User Info */}
      <ul className="list-group mb-5 shadow rounded">
        <li className="list-group-item">
          <strong>Name:</strong> {user.name}
        </li>
        <li className="list-group-item">
          <strong>Email:</strong> {user.email}
        </li>
        <li className="list-group-item">
          <strong>Phone:</strong> {user.phone}
        </li>
      </ul>

      {/* Company Info */}
      <h3 className="text-xl font-semibold mb-3 text-center">
        Company Details
      </h3>

      <ul className="list-group shadow rounded">
        <li className="list-group-item">
          <strong>Company Name:</strong> {user.company?.name}
        </li>
        <li className="list-group-item">
          <strong>Catch Phrase:</strong> {user.company?.catchPhrase}
        </li>
        <li className="list-group-item">
          <strong>Business:</strong> {user.company?.bs}
        </li>
      </ul>
    </div>
  );
}

export default User;
