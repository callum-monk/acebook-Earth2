const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function getComments(post_id, token){
    const requestOptions = {
        method: "GET", 
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await fetch(`${BACKEND_URL}/comments`, requestOptions);

    if (response.status !== 200) {
    throw new Error("Unable to fetch comments");
}
    const data = await response.json();
    return data;
}