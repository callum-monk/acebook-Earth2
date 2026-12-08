import { useParams } from "react-router";

export function ProfilePage() {
    const {userId} = useParams();

    return (
        <main>
            <h1>Profile</h1>
            <p>User ID from the URL: {userId}</p>
        </main>
    )
}