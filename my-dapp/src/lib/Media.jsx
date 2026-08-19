const Media = ({ media, id, onDelete, account }) => {

    const imageUrl = `https://ipfs.io/ipfs/${media.cid}`;

    const isCreator =
        media.creator.toLowerCase() === account.toLowerCase();

    return (
        <div className="media-card">

            <img
                src={imageUrl}
                alt={media.name}
                className="media-image"
            />

            <h3>{media.name}</h3>

            <p>
                Creator:
                <br />
                {media.creator}
            </p>

            <p>
                Date:
                <br />
                {new Date(
                    Number(media.timestamp) * 1000
                ).toLocaleString()}
            </p>

            {isCreator && (
                <button onClick={() => onDelete(id)}>
                    Delete
                </button>
            )}

        </div>
    );
};

export default Media;