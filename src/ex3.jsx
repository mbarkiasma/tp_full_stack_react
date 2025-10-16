import { useState } from "react";

function Exercice3() {
  const [nom, setNom] = useState("");

  const handleChange = (e) => {
    setNom(e.target.value);
  };

  const handleClick = () => {
    if (nom.trim() === "") {
      alert("Veuillez entrer un nom !");
    } else {
      alert(`Bonjour, ${nom} !`);
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Formulaire de salutation</h3>
      <input
        type="text"
        placeholder="Entrez votre nom"
        value={nom}
        onChange={handleChange}
        style={{ padding: "5px", borderRadius: "5px" }}
      />
      <button
        onClick={handleClick}
        style={{
          marginLeft: "10px",
          padding: "5px 10px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
     salut 
      </button>
    </div>
  );
}

export default Exercice3;
