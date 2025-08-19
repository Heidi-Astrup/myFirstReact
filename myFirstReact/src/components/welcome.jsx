export default function Welcome({ name, mail, image, title }) {
  return (
    <div className="user-card">
      <img src={image} alt={name} />
      <h4>Hello {name}</h4>
      <p>
        Your mail is {mail} + {title}
      </p>
    </div>
  );
}
