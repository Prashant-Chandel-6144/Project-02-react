import "./UserId.css";

function UserId({ name, gender, email, thumbnail }) {
  console.log(name, gender, email);

  return (
    <div className="user-info">
      <img src={thumbnail} alt="User Thumbnail" />
      <h1>{name}</h1>
      <h3>{gender}</h3>
      <p>{email}</p>
    </div>
  );
}

export default UserId;
