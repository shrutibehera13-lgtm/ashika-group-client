import { FC } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

const Profile: FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="p-4">
      {user ? (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Profile</h2>
          <p className="text-gray-700 mb-2">
            {/* <strong>Name:</strong> {user.name} */}
          </p>
          <p className="text-gray-700">
            <strong>Email:</strong> {user.email}
          </p>
        </div>
      ) : (
        <div className="bg-gray-100 rounded-lg p-6 text-center">
          <p className="text-gray-500">No user logged in</p>
        </div>
      )}
    </div>
  );
};

export default Profile;
