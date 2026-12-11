
const formatDate = (isoString) =>
    new Date(isoString).toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
    });

export default formatDate