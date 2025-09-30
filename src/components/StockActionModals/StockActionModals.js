import React, { useState } from 'react';
import { serviceMouvementStock } from '../../services/api';

const StockActionModals = ({ article, onRefresh }) => {
  const [showEntreeModal, setShowEntreeModal] = useState(false);
  const [showSortieModal, setShowSortieModal] = useState(false);
  const [quantite, setQuantite] = useState('');
  const [loading, setLoading] = useState(false);

  const gererEntreeStock = async () => {
    if (!quantite || quantite <= 0) {
      alert('Veuillez saisir une quantité valide');
      return;
    }

    setLoading(true);
    try {
      const mouvementData = {
        article: { id: article.id },
        quantite: parseFloat(quantite),
        sourceMouvement: 'COMMANDE_FOURNISSEUR'
      };

      await serviceMouvementStock.entreeStock(mouvementData);
      setShowEntreeModal(false);
      setQuantite('');
      onRefresh();
    } catch (error) {
      console.error('Erreur lors de l\'entrée:', error);
      alert('Erreur lors de l\'entrée de stock');
    } finally {
      setLoading(false);
    }
  };

  const gererSortieStock = async () => {
    if (!quantite || quantite <= 0) {
      alert('Veuillez saisir une quantité valide');
      return;
    }

    setLoading(true);
    try {
      const mouvementData = {
        article: { id: article.id },
        quantite: parseFloat(quantite),
        sourceMouvement: 'COMMANDE_CLIENT'
      };

      await serviceMouvementStock.sortieStock(mouvementData);
      setShowSortieModal(false);
      setQuantite('');
      onRefresh();
    } catch (error) {
      console.error('Erreur lors de la sortie:', error);
      alert('Erreur lors de la sortie de stock');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="d-flex gap-2">
        <button 
          className="btn btn-success btn-sm"
          onClick={() => setShowEntreeModal(true)}
        >
          <i className="fas fa-plus"></i> Entrée
        </button>
        <button 
          className="btn btn-warning btn-sm"
          onClick={() => setShowSortieModal(true)}
        >
          <i className="fas fa-minus"></i> Sortie
        </button>
      </div>

      {showEntreeModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Entrée de stock</h5>
                <button type="button" className="btn-close" onClick={() => setShowEntreeModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Quantité à ajouter</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="Quantité"
                    value={quantite}
                    onChange={(e) => setQuantite(e.target.value)}
                    min="1"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={() => setShowEntreeModal(false)}>
                  <i className="fas fa-ban"></i> Annuler
                </button>
                <button type="button" className="btn btn-success" onClick={gererEntreeStock} disabled={loading}>
                  <i className="fas fa-plus"></i> {loading ? 'Ajout...' : 'Ajouter'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showSortieModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Sortie de stock</h5>
                <button type="button" className="btn-close" onClick={() => setShowSortieModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Quantité à retirer</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="Quantité"
                    value={quantite}
                    onChange={(e) => setQuantite(e.target.value)}
                    min="1"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={() => setShowSortieModal(false)}>
                  <i className="fas fa-ban"></i> Annuler
                </button>
                <button type="button" className="btn btn-warning" onClick={gererSortieStock} disabled={loading}>
                  <i className="fas fa-minus"></i> {loading ? 'Retrait...' : 'Retirer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StockActionModals;