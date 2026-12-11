import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";
import avatar4 from "../assets/avatar4.png";
import avatar5 from "../assets/avatar5.png";
import "../avatar.css";

const avatarImages = { avatar1, avatar2, avatar3, avatar4, avatar5 };

// export default function Avatar() {
//     return (
//         <img
//             src = {avatar1}
//             alt = "avatar"
//             className = "avatar"
//             />
//     );
// }

export default function Avatar({ avatar }) {
    const image = Object.hasOwn(avatarImages, avatar)
        ? avatarImages[avatar]
        : avatar1;

    return <img src={image} alt="avatar" className="avatar" />;
}