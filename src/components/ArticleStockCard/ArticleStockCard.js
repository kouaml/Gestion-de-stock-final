import React, { useState, useEffect } from 'react';
import { serviceMouvementStock } from '../../services/api';
import ImageWithFallback from '../ImageWithFallback/ImageWithFallback';
import './ArticleStockCard.css';

const ArticleStockCard = ({ article, mouvements, onRefresh }) => {
  const [stockActuel, setStockActuel] = useState(article.quantite || 0);
  const [afficherModal, setAfficherModal] = useState(false);
  const [afficherModalEntree, setAfficherModalEntree] = useState(false);
  const [afficherModalSortie, setAfficherModalSortie] = useState(false);
  const [quantiteCorrection, setQuantiteCorrection] = useState('');
  const [quantiteEntree, setQuantiteEntree] = useState('');
  const [quantiteSortie, setQuantiteSortie] = useState('');
  const [typeCorrection, setTypeCorrection] = useState('CORRECTION_POS');
  const [chargement, setChargement] = useState(false);

  useEffect(() => {
    chargerStockReel();
  }, [article.id]);

  const chargerStockReel = async () => {
    try {
      const reponse = await serviceMouvementStock.stockReelArticle(article.id);
      setStockActuel(reponse.data || article.quantite || 0);
    } catch (erreur) {
      setStockActuel(article.quantite || 0);
    }
  };

  const effectuerCorrection = async () => {
    if (!quantiteCorrection || quantiteCorrection <= 0) return;

    try {
      setChargement(true);
      const mouvement = {
        quantite: parseInt(quantiteCorrection),
        article: { id: article.id }
      };

      if (typeCorrection === 'CORRECTION_POS') {
        await serviceMouvementStock.correctionStockPos(mouvement);
      } else {
        await serviceMouvementStock.correctionStockNeg(mouvement);
      }

      setAfficherModal(false);
      setQuantiteCorrection('');
      await chargerStockReel();
      onRefresh();
    } catch (erreur) {
      console.error('Erreur correction:', erreur);
    } finally {
      setChargement(false);
    }
  };

  const effectuerEntree = async () => {
    if (!quantiteEntree || quantiteEntree <= 0) return;

    try {
      setChargement(true);
      const mouvement = {
        quantite: parseInt(quantiteEntree),
        article: { id: article.id },
        sourceMouvement: 'COMMANDE_FOURNISSEUR'
      };

      await serviceMouvementStock.entreeStock(mouvement);
      setAfficherModalEntree(false);
      setQuantiteEntree('');
      await chargerStockReel();
      onRefresh();
    } catch (erreur) {
      console.error('Erreur entrée:', erreur);
    } finally {
      setChargement(false);
    }
  };

  const effectuerSortie = async () => {
    if (!quantiteSortie || quantiteSortie <= 0) return;

    try {
      setChargement(true);
      const mouvement = {
        quantite: parseInt(quantiteSortie),
        article: { id: article.id },
        sourceMouvement: 'COMMANDE_CLIENT'
      };

      await serviceMouvementStock.sortieStock(mouvement);
      setAfficherModalSortie(false);
      setQuantiteSortie('');
      await chargerStockReel();
      onRefresh();
    } catch (erreur) {
      console.error('Erreur sortie:', erreur);
    } finally {
      setChargement(false);
    }
  };

  const formaterDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const getTypeMouvement = (type) => {
    switch(type) {
      case 'ENTREE': return 'Entrée';
      case 'SORTIE': return 'Sortie';
      case 'CORRECTION_POS': return 'Correction positive';
      case 'CORRECTION_NEG': return 'Correction négative';
      default: return type;
    }
  };

  const getSourceMouvement = (source) => {
    switch(source) {
      case 'COMMANDE_CLIENT': return 'COMMANDE_CLIENT';
      case 'COMMANDE_FOURNISSEUR': return 'COMMANDE_FOURNISSEUR';
      case 'VENTE': return 'VENTE';
      default: return source || 'CORRECTION';
    }
  };

  return (
    <div className="card">
      <div className="card-body" id={`heading-${article.id}`}>
        <div 
          className="btn btn-block text-left p-0" 
          data-bs-toggle="collapse" 
          data-bs-target={`#collapse-${article.id}`}
          aria-expanded="false"
          style={{ cursor: 'pointer', background: 'none', border: 'none' }}
        >
          {/* Interface identique Angular */}
          <div className="row mb-1 mr-0 custom-border">
            <div className="col-md-1 custom-border-right p-1 text-center mb-1 mt-1">
              <ImageWithFallback
                src={article.photo}
                alt={article.designation}
                width="100px"
                height="100px"
                className="article-image"
              />
            </div>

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

            <div className="col-md-3 custom-border-right mb-1 mt-1">
              <div className="col-md-10 text-center">
                <div className="row">
                  <div className="col-md-12">
                    <h3>Stock actuel</h3>
                  </div>
                  <div className="col-md-12">
                    <h3>{stockActuel}</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-1 mt-1">
              <div className="row">
                <div className="col-md-4 text-center">
                  <button 
                    type="button" 
                    className="btn btn-success btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAfficherModalEntree(true);
                    }}
                  >
                    <i className="fas fa-plus"></i>&nbsp;Entrée
                  </button>
                </div>
                <div className="col-md-4 text-center">
                  <button 
                    type="button" 
                    className="btn btn-warning btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAfficherModalSortie(true);
                    }}
                  >
                    <i className="fas fa-minus"></i>&nbsp;Sortie
                  </button>
                </div>
                <div className="col-md-4 text-center">
                  <button 
                    type="button" 
                    className="btn btn-link btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAfficherModal(true);
                    }}
                  >
                    <i className="fab fa-stack-overflow blue-color"></i>&nbsp;Correction
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div 
        id={`collapse-${article.id}`} 
        className="collapse" 
        data-bs-parent="#mvtStkDetails"
      >
        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'scroll' }}>
          {mouvements.length === 0 ? (
            <p className="text-muted text-center">Aucun mouvement enregistré</p>
          ) : (
            mouvements.map((mouvement, index) => (
              <div key={index} className="row mb-1 mr-0 custom-border movement-row">
                <div className="col-md-3 custom-border-right mb-1 mt-1">
                  <div className="row text-center">
                    <div className="col-md-11">{formaterDate(mouvement.dateMouvement)}</div>
                  </div>
                </div>

                <div className="col-md-3 custom-border-right mb-1 mt-1">
                  <div className="row">
                    <div className="col-md-12 text-center">
                      <h5>{mouvement.quantite}</h5>
                    </div>
                  </div>
                </div>

                <div className="col-md-3 custom-border-right mb-1 mt-1">
                  <div className="row">
                    <div className="col-md-12 text-center">
                      <h5>{getTypeMouvement(mouvement.typeMouvement)}</h5>
                    </div>
                  </div>
                </div>

                <div className="col-md-3 mb-1 mt-1">
                  <div className="row text-center">
                    <h5>{getSourceMouvement(mouvement.sourceMouvement)}</h5>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal d'entrée de stock */}
      {afficherModalEntree && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Entrée de stock</h5>
                <button 
                  type="button" 
                  className="close"
                  onClick={() => setAfficherModalEntree(false)}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group mb-3">
                  <label className="form-label">Quantité à ajouter</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="Quantité"
                    value={quantiteEntree}
                    onChange={(e) => setQuantiteEntree(e.target.value)}
                    min="1"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-danger"
                  onClick={() => setAfficherModalEntree(false)}
                >
                  <i className="fas fa-ban"></i>&nbsp;Annuler
                </button>
                <button 
                  type="button" 
                  className="btn btn-success"
                  onClick={effectuerEntree}
                  disabled={chargement || !quantiteEntree}
                >
                  <i className="fas fa-plus"></i>&nbsp;{chargement ? 'Ajout...' : 'Ajouter'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de sortie de stock */}
      {afficherModalSortie && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Sortie de stock</h5>
                <button 
                  type="button" 
                  className="close"
                  onClick={() => setAfficherModalSortie(false)}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group mb-3">
                  <label className="form-label">Quantité à retirer</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="Quantité"
                    value={quantiteSortie}
                    onChange={(e) => setQuantiteSortie(e.target.value)}
                    min="1"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-danger"
                  onClick={() => setAfficherModalSortie(false)}
                >
                  <i className="fas fa-ban"></i>&nbsp;Annuler
                </button>
                <button 
                  type="button" 
                  className="btn btn-warning"
                  onClick={effectuerSortie}
                  disabled={chargement || !quantiteSortie}
                >
                  <i className="fas fa-minus"></i>&nbsp;{chargement ? 'Retrait...' : 'Retirer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal correction - identique Angular */}
      {afficherModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Correction de stock</h5>
                <button 
                  type="button" 
                  className="close"
                  onClick={() => setAfficherModal(false)}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="form-group mb-3">
                    <input 
                      type="number" 
                      className="form-control" 
                      placeholder="Quantité"
                      value={quantiteCorrection}
                      onChange={(e) => setQuantiteCorrection(e.target.value)}
                      min="1"
                    />
                  </div>
                  <div className="form-group mb-3">
                    <select 
                      className="form-control"
                      value={typeCorrection}
                      onChange={(e) => setTypeCorrection(e.target.value)}
                    >
                      <option value="CORRECTION_POS">Correction positive</option>
                      <option value="CORRECTION_NEG">Correction négative</option>
                    </select>
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-danger"
                  onClick={() => setAfficherModal(false)}
                >
                  <i className="fas fa-ban"></i>&nbsp;Annuler
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={effectuerCorrection}
                  disabled={chargement || !quantiteCorrection}
                >
                  <i className="fas fa-save"></i>&nbsp;{chargement ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleStockCard;