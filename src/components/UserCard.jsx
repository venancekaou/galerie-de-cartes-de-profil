import "../css/style.css";
const UserCard = ({ user, colorMap }) => {
  return (
    <div className="profile-card" key={user.id}>
      <div className="avatar" style={colorMap[user.color]}>
        <span>{user.initials}</span>
      </div>

      <h3 className="text-sm font-bold text-white">{user.name}</h3>

      <p className="text-sm text-[#B4B2A9]">{user.role}</p>

      {user.isOnline ? (
        <div className="flex items-center gap-1">
          <div className="status-dot online"></div>
          <span className="text-[#639922] text-sm">En ligne</span>
        </div>
      ) : (
        <div className="flex items-center gap-1">
          <div className="status-dot offline"></div>
          <span className="text-[#B4B2A9] text-sm">Hors ligne</span>
        </div>
      )}
    </div>
  );
};

export default UserCard;
