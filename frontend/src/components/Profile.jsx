import { useAuth0 } from "@auth0/auth0-react";
import React from "react";
import { useSelector } from "react-redux";

const Profile = () => {
  const {
    user: auth0User,
    isAuthenticated: isAuth0,
    isLoading: isAuth0Loading,
  } = useAuth0();
  const {
    user: localUser,
    isAuth: isLocalAuth,
    isLoading: isLocalLoading,
  } = useSelector((state) => state.auth);

  if (isAuth0Loading || isLocalLoading) {
    return <div>Loading ...</div>;
  }

  const user = isAuth0 ? auth0User : isLocalAuth ? localUser : null;

  if (!user) {
    return (
      <div className="h-screen w-full flex justify-center items-center text-xl">
        No user logged in
      </div>
    );
  }

  return (
    <div className="bg-purple-500/10 h-screen w-full flex justify-center items-center flex-col">
      {user.picture && (
        <img
          src={user.picture}
          alt={user.name}
          className="rounded-full w-40 sm:w-70"
        />
      )}
      <h2 className="text-3xl sm:text-5xl font-bold">{user.name}</h2>
      {user.email && <p className="text-lg">{user.email}</p>}
    </div>
  );
};

export default Profile;
