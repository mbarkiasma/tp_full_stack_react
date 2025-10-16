import { useState } from "react";

function Exercice4() {
  const [articles, setArticles] = useState([]); // tableau pour la liste
  const [nouvelArticle, setNouvelArticle] = useState(""); // champ de saisie

  const handleChange = (e) => {
    setNouvelArticle(e.target.value);
  };

  const handleAdd = () => {
    if (nouvelArticle.trim() !== "") {
      setArticles([...articles, nouvelArticle]);
      setNouvelArticle(""); // vide le champ après ajout
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Liste de courses</h3>
      <input
        type="text"
        placeholder="Ajouter un article"
        value={nouvelArticle}
        onChange={handleChange}
        style={{ padding: "5px", borderRadius: "5px" }}
      />
      <button
        onClick={handleAdd}
        style={{
          marginLeft: "10px",
          padding: "5px 10px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Ajouter
      </button>

      <ul style={{ marginTop: "10px" }}>
        {articles.map((article, index) => (
          <li key={index}>{article}</li>
        ))}
      </ul>
    </div>
  );
}

export default Exercice4;
