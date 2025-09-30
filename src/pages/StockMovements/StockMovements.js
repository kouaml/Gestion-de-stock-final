import React, { useState, useEffect } from 'react';
import { serviceMouvementStock, serviceArticle } from '../../services/api';
import Pagination from '../../components/Pagination/Pagination';
import ArticleStockCard from '../../components/ArticleStockCard/ArticleStockCard';
import './StockMovements.css';

/**
 * Page de gestion des mouvements de stock
 * Affiche l'historique et permet d'ajouter des mouvements
 */
const MouvementsStock = () => {
  // États pour la gestion des mouvements
  const [mouvements, setMouvements] = useState([]);
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [pageActuelle, setPageActuelle] = useState(1);

  const [mouvementsParArticle, setMouvementsParArticle] = useState({});
  const mouvementsParPage = 15;



  /**
   * Charge les données au montage
   */
  useEffect(() => {
    chargerMouvements();
    chargerArticles();
  }, []);

  useEffect(() => {
    organiserMouvementsParArticle();
  }, [mouvements]);

  /**
   * Récupère tous les mouvements de stock
   */
  const chargerMouvements = async () => {
    try {
      setChargement(true);
      const reponse = await serviceMouvementStock.obtenirTous();
      setMouvements(reponse.data || []);
    } catch (erreur) {
      setErreur('Erreur lors du chargement des mouvements');
      console.error('Erreur:', erreur);
    } finally {
      setChargement(false);
    }
  };

  /**
   * Récupère tous les articles
   */
  const chargerArticles = async () => {
    try {
      const reponse = await serviceArticle.obtenirTous();
      setArticles(reponse.data || []);
    } catch (erreur) {
      console.error('Erreur lors du chargement des articles:', erreur);
    }
  };

  /**
   * Organise les mouvements par article
   */
  const organiserMouvementsParArticle = () => {
    const mouvementsGroupes = {};
    
    mouvements.forEach(mouvement => {
      const articleId = mouvement.article?.id;
      if (articleId) {
        if (!mouvementsGroupes[articleId]) {
          mouvementsGroupes[articleId] = [];
        }
        mouvementsGroupes[articleId].push(mouvement);
      }
    });
    
    setMouvementsParArticle(mouvementsGroupes);
  };



  /**
   * Formate la date pour l'affichage
   */
  const formaterDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };



  if (chargement && mouvements.length === 0) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  const calculerStatsGlobales = () => {
    const totalArticles = articles.length;
    const totalStock = articles.reduce((sum, article) => sum + (article.quantite || 0), 0);
    const totalMouvements = mouvements.length;
    return { totalArticles, totalStock, totalMouvements };
  };

  const stats = calculerStatsGlobales();

  return (
    <div className="col stock-movements">
      {/* En-tête identique Angular */}
      <div className="row m-3">
        <div className="col-md-8 p-0">
          <h1>Mouvements du stock</h1>
        </div>
        <div className="col-md-4 p-0 text-right">
          {/* Pas de bouton nouveau dans Angular */}
        </div>
      </div>

      {/* Messages d'erreur */}
      {erreur && (
        <div className="alert alert-danger" role="alert">
          {erreur}
        </div>
      )}

      {/* Interface accordéon identique Angular */}
      <div className="col">
        {chargement && articles.length === 0 ? (
          <div className="d-flex justify-content-center mt-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Chargement...</span>
            </div>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-5">
            <i className="fas fa-boxes fa-3x text-muted mb-3"></i>
            <p className="text-muted">Aucun article trouvé</p>
          </div>
        ) : (
          <div className="accordion" id="mvtStkDetails">
            {articles.map(article => (
              <ArticleStockCard
                key={article.id}
                article={article}
                mouvements={mouvementsParArticle[article.id] || []}
                onRefresh={chargerMouvements}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="row mb-3">
        <div className="col-md-12 text-center">
          <Pagination
            pageActuelle={pageActuelle}
            nombrePages={Math.ceil(articles.length / 10)}
            onChangerPage={setPageActuelle}
          />
        </div>
      </div>
    </div>
  );
};

export default MouvementsStock;