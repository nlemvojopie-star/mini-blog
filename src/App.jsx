import { useState } from 'react'

function App() {
  const [articles, setArticles] = useState([
    {
      id: 1,
      titre: 'Mon premier article',
      contenu: 'Je me forme au développement web et IA à Melun !',
      date: '22/05/2026'
    },
    {
      id: 2,
      titre: 'Ma progression',
      contenu: 'J\'ai appris HTML, CSS, JavaScript, React, Node.js et MongoDB.',
      date: '22/05/2026'
    }
  ])
  const [titre, setTitre] = useState('')
  const [contenu, setContenu] = useState('')

  const ajouterArticle = () => {
    if (titre.trim() === '' || contenu.trim() === '') return
    setArticles([{
      id: Date.now(),
      titre,
      contenu,
      date: new Date().toLocaleDateString('fr-FR')
    }, ...articles])
    setTitre('')
    setContenu('')
  }

  const supprimerArticle = (id) => {
    setArticles(articles.filter(a => a.id !== id))
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '700px',
        margin: '0 auto'
      }}>

        {/* HEADER */}
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ color: 'white', fontSize: '32px', marginBottom: '8px' }}>
            ✍️ Mon Blog
          </h1>
          <p style={{ color: '#64748b' }}>
            {articles.length} article{articles.length > 1 ? 's' : ''} publié{articles.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* FORMULAIRE */}
        <div style={{
          background: '#1e293b',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '32px',
          border: '1px solid #334155'
        }}>
          <h2 style={{ color: '#60a5fa', fontSize: '16px', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '2px' }}>
            ✏️ Nouvel Article
          </h2>
          <input
            type="text"
            value={titre}
            onChange={e => setTitre(e.target.value)}
            placeholder="Titre de l'article..."
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid #334155',
              background: '#0f172a',
              color: 'white',
              fontSize: '15px',
              marginBottom: '12px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
          <textarea
            value={contenu}
            onChange={e => setContenu(e.target.value)}
            placeholder="Contenu de l'article..."
            rows={4}
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid #334155',
              background: '#0f172a',
              color: 'white',
              fontSize: '15px',
              marginBottom: '16px',
              outline: 'none',
              resize: 'vertical',
              boxSizing: 'border-box'
            }}
          />
          <button
            onClick={ajouterArticle}
            style={{
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            Publier l'article ✍️
          </button>
        </div>

        {/* LISTE ARTICLES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {articles.map(article => (
            <div key={article.id} style={{
              background: '#1e293b',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid #334155',
              borderLeft: '4px solid #2563eb'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h2 style={{ color: 'white', fontSize: '20px', flex: 1 }}>
                  {article.titre}
                </h2>
                <button
                  onClick={() => supprimerArticle(article.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ef4444',
                    cursor: 'pointer',
                    fontSize: '20px',
                    marginLeft: '12px'
                  }}
                >🗑️</button>
              </div>
              <p style={{ color: '#cbd5e1', lineHeight: '1.7', marginBottom: '12px' }}>
                {article.contenu}
              </p>
              <p style={{ color: '#475569', fontSize: '13px' }}>
                📅 {article.date}
              </p>
            </div>
          ))}
        </div>

        {/* MESSAGE SI VIDE */}
        {articles.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px', color: '#475569' }}>
            <p style={{ fontSize: '48px', marginBottom: '16px' }}>📝</p>
            <p>Aucun article — écris le premier !</p>
          </div>
        )}

      </div>
    </div>
  )
}

export default App