export default function Avatar({ username, imageUrl, size = 48 }) {
  const style = { width: size, height: size, fontSize: size * 0.45 };

  if (imageUrl) {
    return (
      <img
        className="home-avatar"
        src={imageUrl}
        alt={`${username}'s avatar`}
        style={style}
      />
    );
  }
}
