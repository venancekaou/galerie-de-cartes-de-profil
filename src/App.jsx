import UserGallery from "./components/UserGallery";
import { users } from "./datas/users";

const App = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-white text-2xl font-bold uppercase">
        Galerie de cartes de profil
      </h1>
      <UserGallery users={users} />
    </div>
  );
};

export default App;
