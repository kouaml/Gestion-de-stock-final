import React, { useState } from 'react';
import { serviceMouvementStock } from '../../services/api';
import './StockCorrectionModal.css';

const StockCorrectionModal = ({ show, onHide, article, onSuccess }) => {
  const [quantite, setQuantite] = useState('');
  const [typeCorrection, setTypeCorrection] = useState('CORRECTION_POS');
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState('');

  const gererSoumission = async (e) => {
    e.preventDefault();
    
    if (!quantite || quantite <= 0) {
      setErreur('Veuillez saisir une quantité valide');
      return;
    }

    try {
      setChargement(true);
      setErreur('');
      
      const mouvement = {
        quantite: parseInt(quantite),
        dateMouvement: new Date().toISOString(),
        article: { id: article.id }
      };

      if (typeCorrection === 'CORRECTION_POS') {
        await serviceMouvementStock.correctionStock(mouvement);
      } else {
        await serviceMouvementStock.correctionNegative(mouvement);
      }

      setQuantite('');
      setTypeCorrection('CORRECTION_POS');
      onSuccess();
      onHide();
    } catch (erreur) {
      setErreur('Erreur lors de la correction du stock');
      console.error('Erreur:', erreur);
    } finally {
      setChargement(false);
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Correction de stock</h5>
            <button type="button" className="btn-close" onClick={onHide}></button>
          </div>
          <form onSubmit={gererSoumission}>
            <div className="modal-body">
              {erreur && (
                <div className="alert alert-danger">{erreur}</div>
              )}
              
              <div className="mb-3">
                <label className="form-label">Article</label>
                <input
                  type="text"
                  className="form-control"
                  value={`${article?.designation} (${article?.codeArticle})`}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Stock actuel</label>
                <input
                  type="text"
                  className="form-control"
                  value={article?.quantite || 0}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Quantité *</label>
                <input
                  type="number"
                  className="form-control"
                  value={quantite}
                  onChange={(e) => setQuantite(e.target.value)}
                  placeholder="Quantité à corriger"
                  min="1"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Type de correction *</label>
                <select
                  className="form-select"
                  value={typeCorrection}
                  onChange={(e) => setTypeCorrection(e.target.value)}
                >
                  <option value="CORRECTION_POS">Correction positive</option>
                  <option value="CORRECTION_NEG">Correction négative</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onHide}>
                <i className="fas fa-times"></i> Annuler
              </button>
              <button type="submit" className="btn btn-primary" disabled={chargement}>
                {chargement ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save"></i> Enregistrer
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StockCorrectionModal;