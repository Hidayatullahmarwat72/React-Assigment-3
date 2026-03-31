import "./index.css";

function Card(props) {
  return (
    <div className="card">
      <img src={props.image} alt="card" className="card-image" />
      <h2 className="card-title">{props.title}</h2>
      <p className="card-description">{props.description}</p>
      <button className="card-button">Read More</button>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1 className="heading">My Card System</h1>

      <div className="card-container">
        <Card
          image="https://via.placeholder.com/150"
          title="Web Development"
          description="Learn HTML, CSS and JavaScript"
        />

        <Card
          image="https://via.placeholder.com/150"
          title="Mobile Development"
          description="Build Android and iOS apps"
        />

        <Card
          image="https://via.placeholder.com/150"
          title="UI/UX Design"
          description="Design modern UI/UX"
        />
      </div>
    </div>
  );
}

export default App;