import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { serviceArticle } from '../../services/api';
import StockCorrectionModal from '../../components/StockCorrectionModal/StockCorrectionModal';
import ImageWithFallback from '../../components/ImageWithFallback/ImageWithFallback';
import './ArticleDetails.css';

const URL_BASE_API = 'http://localhost:8081/gestiondestock/v1';

const ArticleDetails = () => {
  const { id } = useParams();
  const naviguer = useNavigate();
  
  const [article, setArticle] = useState(null);
  const [historiqueVentes, setHistoriqueVentes] = useState([]);
  const [historiqueCommandesClient, setHistoriqueCommandesClient] = useState([]);
  const [historiqueCommandesFournisseur, setHistoriqueCommandesFournisseur] = useState([]);
  const [ongletActif, setOngletActif] = useState('ventes');
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [afficherModalCorrection, setAfficherModalCorrection] = useState(false);

  useEffect(() => {
    chargerDonnees();
  }, [id]);

  const chargerDonnees = async () => {
    try {
      setChargement(true);
      const [articleRes, ventesRes, commandesClientRes, commandesFournisseurRes] = await Promise.all([
        serviceArticle.obtenirParId(id),
        serviceArticle.obtenirHistoriqueVentes(id),
        serviceArticle.obtenirHistoriqueCommandesClient(id),
        serviceArticle.obtenirHistoriqueCommandesFournisseur(id)
      ]);
      
      setArticle(articleRes.data);
      setHistoriqueVentes(ventesRes.data || []);
      setHistoriqueCommandesClient(commandesClientRes.data || []);
      setHistoriqueCommandesFournisseur(commandesFournisseurRes.data || []);
    } catch (erreur) {
      setErreur('Erreur lors du chargement des détails');
      console.error('Erreur:', erreur);
    } finally {
      setChargement(false);
    }
  };

  const formaterDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  if (chargement) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="alert alert-danger">
        Article non trouvé
      </div>
    );
  }

  return (
    <div className="page-article-details">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>
            <i className="fas fa-cube"></i>
            Détails de l'article
          </h2>
          <p className="text-muted">Informations complètes et historiques</p>
        </div>
        <button
          className="btn btn-outline-secondary"
          onClick={() => window.history.length > 1 ? window.history.back() : naviguer('/dashboard/articles')}
        >
          <i className="fas fa-arrow-left"></i> Retour
        </button>
      </div>

      {erreur && (
        <div className="alert alert-danger" role="alert">
          {erreur}
        </div>
      )}

      {/* Informations de l'article */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-3 text-center">
              <ImageWithFallback
                src={article.photo}
                alt={article.designation}
                className="img-fluid rounded"
                style={{ maxHeight: '200px', objectFit: 'cover' }}
              />
            </div>
            <div className="col-md-6">
              <h4>{article.designation}</h4>
              <p><strong>Code:</strong> {article.codeArticle}</p>
              <p><strong>Prix HT:</strong> {article.prixUnitaireHt?.toFixed(2)} €</p>
              <p><strong>Prix TTC:</strong> {article.prixUnitaireTtc?.toFixed(2)} €</p>
              <p><strong>TVA:</strong> {article.tauxTva}%</p>
              <p><strong>Catégorie:</strong> {article.category?.designation}</p>
            </div>
            <div className="col-md-3 text-center">
              <h5>Stock actuel</h5>
              <h3 className="text-primary">{article.quantite || 0}</h3>
              <button
                className="btn btn-outline-primary"
                onClick={() => setAfficherModalCorrection(true)}
              >
                <i className="fas fa-edit"></i> Correction de stock
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets d'historique */}
      <div className="card">
        <div className="card-header">
          <ul className="nav nav-tabs card-header-tabs">
            <li className="nav-item">
              <button
                className={`nav-link ${ongletActif === 'ventes' ? 'active' : ''}`}
                onClick={() => setOngletActif('ventes')}
              >
                Historique des ventes ({historiqueVentes.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${ongletActif === 'commandesClient' ? 'active' : ''}`}
                onClick={() => setOngletActif('commandesClient')}
              >
                Commandes clients ({historiqueCommandesClient.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${ongletActif === 'commandesFournisseur' ? 'active' : ''}`}
                onClick={() => setOngletActif('commandesFournisseur')}
              >
                Commandes fournisseurs ({historiqueCommandesFournisseur.length})
              </button>
            </li>
          </ul>
        </div>
        <div className="card-body">
          {ongletActif === 'ventes' && (
            <div className="table-responsive">
              {historiqueVentes.length === 0 ? (
                <p className="text-muted">Aucune vente enregistrée</p>
              ) : (
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Quantité</th>
                      <th>Prix unitaire</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historiqueVentes.map((vente, index) => (
                      <tr key={index}>
                        <td>{formaterDate(vente.dateVente)}</td>
                        <td>{vente.quantite}</td>
                        <td>{vente.prixUnitaire?.toFixed(2)} €</td>
                        <td>{(vente.quantite * vente.prixUnitaire)?.toFixed(2)} €</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {ongletActif === 'commandesClient' && (
            <div className="table-responsive">
              {historiqueCommandesClient.length === 0 ? (
                <p className="text-muted">Aucune commande client</p>
              ) : (
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Client</th>
                      <th>Quantité</th>
                      <th>Prix unitaire</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historiqueCommandesClient.map((commande, index) => (
                      <tr key={index}>
                        <td>{formaterDate(commande.dateCommande)}</td>
                        <td>{commande.client?.nom}</td>
                        <td>{commande.quantite}</td>
                        <td>{commande.prixUnitaire?.toFixed(2)} €</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {ongletActif === 'commandesFournisseur' && (
            <div className="table-responsive">
              {historiqueCommandesFournisseur.length === 0 ? (
                <p className="text-muted">Aucune commande fournisseur</p>
              ) : (
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Fournisseur</th>
                      <th>Quantité</th>
                      <th>Prix unitaire</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historiqueCommandesFournisseur.map((commande, index) => (
                      <tr key={index}>
                        <td>{formaterDate(commande.dateCommande)}</td>
                        <td>{commande.fournisseur?.nom}</td>
                        <td>{commande.quantite}</td>
                        <td>{commande.prixUnitaire?.toFixed(2)} €</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal de correction de stock */}
      <StockCorrectionModal
        show={afficherModalCorrection}
        onHide={() => setAfficherModalCorrection(false)}
        article={article}
        onSuccess={chargerDonnees}
      />
    </div>
  );
};

export default ArticleDetails;