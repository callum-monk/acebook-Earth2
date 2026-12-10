import planet from "../assets/planet.png";
import "../avatar.css";

export default function Avatar() {
    return (
        <img
            src={planet} 
            alt="avatar" 
            className="avatar" 
            />
    );
}

//  