import './App.css';
import avatar from './assets/gaixinh.png';
  const title = ['Welcome to My React App', 'Hello, React!', 'React is Awesome!'];
  const randomIndex = Math.floor(Math.random() * title.length);
function App() {
  const name = 'MinhDQZ';
  const isFriend = true;
  const person = {
    name: 'MinhDQZ',
    age: 30,
    major: 'NodeJS',
    hobbies: ['reading', 'swimming', 'coding']
  };

  return (
    <div className="container">
      <h1>{title[randomIndex]}</h1>
      <p>This is a simple React app. Enjoy <strong>{name}</strong>!</p>
      <p className="text-muted"> {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()} | 2+2 = {2 + 2}</p>
      
      {isFriend ? <p className="text-green">You are a friend!</p> : <p className="text-red">You are not a friend.</p>}
      
      <hr />

      <h2>My Profile</h2>
      <img src={avatar} alt="Profile" className="avatar" />
      
      <p><strong>Name:</strong> {person.name}</p>
      <p><strong>Age:</strong> {person.age}</p>
      <p><strong>Major:</strong> {person.major}</p>
      
      <div className="hobbies-section">
        <strong>Hobbies:</strong>
        <ul className="hobby-list">
          {person.hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>
      
      <button className="btn">Following</button>
    </div>
  );
}

export default App;