import{ useEffect } from "react";
import { getPostImage } from "../services/posts";

function PostImage ({postId, contentType, setImageUrl, imageUrl}) {
    useEffect(() => {
            let objectUrl; 
    
            const fetchImage = async () => {
                try {
                    const token = localStorage.getItem("token");
                    const imageBlob = await getPostImage(postId, token)

                    objectUrl = URL.createObjectURL(imageBlob);
                    setImageUrl(objectUrl);

                } catch (error) {
                    console.error(error)
                }
            };

            if (contentType) {
                fetchImage();
            }
    
            return () => {
                if (objectUrl) {
                    URL.revokeObjectURL(objectUrl);
                }
            };
        }, [postId, contentType, setImageUrl])

        if (!imageUrl) return null;

        return (
            <div className="post-photo">
                <img className="post-photo-backdrop" src={imageUrl} alt="" aria-hidden="true" />
                <img className="post-photo-image" src={imageUrl} alt="Post attachment" />
            </div>
        );

}

export default PostImage
