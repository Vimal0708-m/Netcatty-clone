import { Link } from 'react-router-dom';
import icon from '../assets/img/icon.png'

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-1">
      <img src={icon} alt="kitty" className="w-8 bottom-0"  />
      <h1 className="text-white font-bold text-lg md:text-xl">
        Netcatty
      </h1>
    </Link>
  );
};

export default Logo;