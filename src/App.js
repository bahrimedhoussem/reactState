import React from "react";

class App extends React.Component {
  // 1️⃣ Définir le state
  state = {
    person: {
      fullName: "Arya Stark",
      bio: "Je suis une apprentie dans React.",
      imgSrc: "https://upload.wikimedia.org/wikipedia/en/3/39/Arya_Stark-Maisie_Williams.jpg",
      profession: "Développeuse Front-end",
    },
    shows: false,
    interval: 0, // pour le timer
  };

  // 2️⃣ Toggle show/hide
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  // 3️⃣ Lifecycle - timer
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({ interval: prevState.interval + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // 4️⃣ Render JSX
  render() {
    const { person, shows, interval } = this.state;

    return (
      <div style={{ textAlign: "center", fontFamily: "Arial" }}>
        <h1>Mon Premier Composant Class avec State</h1>
        <button onClick={this.toggleShow}>
          {shows ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <h2>{person.fullName}</h2>
            <img src={person.imgSrc} alt={person.fullName} width="150" />
            <p>{person.bio}</p>
            <p>Profession: {person.profession}</p>
            <p>Temps depuis le montage : {interval} secondes</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;