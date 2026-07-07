import UserCard from "./UserCard";
import { colorMap } from "../datas/users";
const UserGallery = ({ users }) => {
  return (
    <div className="flex gap-4 flex-wrap max-w-200 justify-center m-auto py-5">
      {users.map((user) => (
        <UserCard user={user} colorMap={colorMap} />
      ))}
    </div>
  );
};

export default UserGallery;
