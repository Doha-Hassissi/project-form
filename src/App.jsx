import { useState } from 'react'
import './App.css'

function App() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [result, setResult] = useState("");

  const handleclick = () => {
    setResult(nom + " " + prenom);
  }

  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-body">

                <h3 className="text-center mb-4">Formulaire</h3>

                <form>
                  <div className="mb-3">
                    <label className="form-label">Nom :</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="entre votre nom ..."
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Prenom :</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="entrer votre prenom ..."
                      value={prenom}
                      onChange={(e) => setPrenom(e.target.value)}
                    />
                  </div>

                  <div className="d-grid">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleclick}
                    >
                      Click Me !
                    </button>
                  </div>

                  {result && (
                    <div className="alert alert-success mt-4 text-center">
                      {result}
                    </div>
                  )}
                </form>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
