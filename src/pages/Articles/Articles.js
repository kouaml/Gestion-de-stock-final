import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { serviceArticle } from '../../services/api';
import BoutonAction from '../../components/ActionButton/ActionButton';
import Pagination from '../../components/Pagination/Pagination';
import ImageWithFallback from '../../components/ImageWithFallback/ImageWithFallback';
import './Articles.css';

const URL_BASE_API = 'http://localhost:8081/gestiondestock/v1';

/**
 * Page de gestion des articles
 * Affiche la liste des articles avec possibilité de CRUD
 */
const Articles = () => {
  const naviguer = useNavigate();
  
  // États pour la gestion des articles
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [pageActuelle, setPageActuelle] = useState(1);
  const articlesParPage = 10;

  /**
   * Charge la liste des articles au montage
   */
  useEffect(() => {
    chargerArticles();
  }, []);

  /**
   * Réinitialise la page lors du changement de recherche
   */
  useEffect(() => {
    setPageActuelle(1);
  }, [recherche]);

  /**
   * Récupère tous les articles depuis l'API
   */
  const chargerArticles = async () => {
    try {
      setChargement(true);
      const reponse = await serviceArticle.obtenirTous();
      // Debug: Vérifier si des articles ont des photos
      const articlesAvecPhotos = reponse.data?.filter(a => a.photo) || [];
      console.log(`${articlesAvecPhotos.length} articles avec photos sur ${reponse.data?.length || 0}`);
      setArticles(reponse.data || []);
    } catch (erreur) {
      setErreur('Erreur lors du chargement des articles');
      console.error('Erreur:', erreur);
    } finally {
      setChargement(false);
    }
  };

  /**
   * Supprime un article
   */
  const supprimerArticle = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
      try {
        await serviceArticle.supprimer(id);
        await chargerArticles();
      } catch (erreur) {
        setErreur('Erreur lors de la suppression');
        console.error('Erreur:', erreur);
      }
    }
  };

  /**
   * Navigue vers la modification d'un article
   */
  const modifierArticle = (id) => {
    naviguer(`/dashboard/articles/edit/${id}`);
  };

  /**
   * Filtre les articles selon la recherche (mémorisé pour éviter les recalculs)
   */
  const articlesFiltres = React.useMemo(() => {
    if (!recherche.trim()) return articles;
    return articles.filter(article =>
      article.designation?.toLowerCase().includes(recherche.toLowerCase()) ||
      article.codeArticle?.toLowerCase().includes(recherche.toLowerCase())
    );
  }, [articles, recherche]);

  /**
   * Calcul de la pagination (mémorisé)
   */
  const { articlesAffiches, nombrePages } = React.useMemo(() => {
    const indexDernier = pageActuelle * articlesParPage;
    const indexPremier = indexDernier - articlesParPage;
    return {
      articlesAffiches: articlesFiltres.slice(indexPremier, indexDernier),
      nombrePages: Math.ceil(articlesFiltres.length / articlesParPage)
    };
  }, [articlesFiltres, pageActuelle, articlesParPage]);

  if (chargement) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="page-articles">
      {/* En-tête de la page */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>
            <i className="fas fa-cubes"></i>
            Gestion des articles
          </h2>
          <p className="text-muted">Gérez votre catalogue d'articles</p>
        </div>
        <Link to="/dashboard/articles/new" className="btn btn-primary">
          <i className="fas fa-plus"></i> Nouvel article
        </Link>
      </div>

      {/* Barre de recherche */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <i className="fas fa-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Rechercher un article..."
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-6 text-end">
              <span className="badge bg-info">
                {articlesFiltres.length} article(s) trouvé(s)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages d'erreur */}
      {erreur && (
        <div className="alert alert-danger" role="alert">
          {erreur}
        </div>
      )}

      {/* Liste des articles - Layout identique Angular */}
      <div className="col m-3">
        {articlesAffiches.length === 0 ? (
          <div className="text-center py-5">
            <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
            <p className="text-muted">Aucun article trouvé</p>
            <Link to="/dashboard/articles/new" className="btn btn-primary">
              Créer le premier article
            </Link>
          </div>
        ) : (
          <>
            {articlesAffiches.map((article) => (
              <div key={article.id} className="row mb-1 mr-0 custom-border">
                {/* Photo - identique Angular */}
                <div className="col-md-1 custom-border-right p-1 text-center mb-1 mt-1">
                  <div className="image-container">
                    <ImageWithFallback
                      src={article.photo}
                      alt={article.designation}
                      className="article-image"
                    />
                  </div>
                </div>

                {/* Détails article */}
                <div className="col-md-5 custom-border-right mb-1 mt-1">
                  <div className="col">
                    <div className="row">
                      <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
                      <div className="col-md-11">{article.codeArticle}</div>
                    </div>
                    <div className="row">
                      <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
                      <div className="col-md-11">{article.designation}</div>
                    </div>
                    <div className="row">
                      <div className="col-md-1"><i className="fas fa-dollar-sign blue-color"></i></div>
                      <div className="col-md-11">{article.prixUnitaireHt} €</div>
                    </div>
                    <div className="row">
                      <div className="col-md-1"><i className="fas fa-dollar-sign blue-color"></i></div>
                      <div className="col-md-11">{article.prixUnitaireTtc} €</div>
                    </div>
                  </div>
                </div>

                {/* Détails catégorie */}
                <div className="col-md-3 custom-border-right mb-1 mt-1">
                  <div className="row">
                    <div className="col-md-2">
                      <i className="fas fa-flag-checkered blue-color"></i>
                    </div>
                    <div className="col-md-10">
                      <div className="row">
                        <div className="col-md-12">{article.category?.code}</div>
                        <div className="col-md-12">{article.category?.designation}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Boutons action */}
                <div className="col-md-3 mb-1 mt-1">
                  <div className="row">
                    <div className="col-md-4">
                      <button type="button" className="btn btn-link" onClick={() => modifierArticle(article.id)}>
                        <i className="fas fa-pencil-alt"></i>&nbsp;Modifier
                      </button>
                    </div>
                    <div className="col-md-4">
                      <button type="button" className="btn btn-link text-danger" onClick={() => supprimerArticle(article.id)}>
                        <i className="fas fa-trash-alt"></i>&nbsp;Supprimer
                      </button>
                    </div>
                    <div className="col-md-4">
                      <button type="button" className="btn btn-link" onClick={() => naviguer(`/dashboard/articles/${article.id}/details`)}>
                        <i className="far fa-list-alt"></i>&nbsp;Détails
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {nombrePages > 1 && (
              <div className="row mb-3">
                <div className="col-md-12 text-center">
                  <Pagination
                    pageActuelle={pageActuelle}
                    nombrePages={nombrePages}
                    onChangerPage={setPageActuelle}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Articles;