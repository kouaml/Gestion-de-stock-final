import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DetailSupplier.css';

const DetailSupplier = ({ fournisseur, onSuppressionResult }) => {
  const navigate = useNavigate();
  const [photoUrl, setPhotoUrl] = useState('/assets/product.png');

  useEffect(() => {
    if (fournisseur.id) {
      chargerPhoto();
    }
  }, [fournisseur.id]);

  const chargerPhoto = async () => {
    try {
      const url = `http://localhost:8081/gestiondestock/v1/photos/fournisseur/${fournisseur.id}`;
      const response = await fetch(url);
      if (response.ok) {
        const photoData = await response.text();
        setPhotoUrl(photoData);
      }
    } catch (error) {
      console.log('Pas de photo pour ce fournisseur');
    }
  };

  const modifierFournisseur = () => {
    navigate(`/dashboard/fournisseurs/${fournisseur.id}`);
  };

  const confirmerEtSupprimer = async () => {
    try {
      const { serviceFournisseur } = await import('../../services/api');
      await serviceFournisseur.supprimer(fournisseur.id);
      onSuppressionResult('success');
    } catch (error) {
      onSuppressionResult(error.response?.data?.error || 'Erreur lors de la suppression');
    }
  };

  return (
    <div className="row mb-1 mr-0 custom-border">
      <div className="col-md-1 custom-border-right p-1 text-center mb-1 mt-1">
        <img 
          src={photoUrl} 
          width="100px" 
          height="100px"
          alt={`${fournisseur.nom} ${fournisseur.prenom}`}
          onError={(e) => { e.target.src = '/assets/product.png'; }}
        />
      </div>

      <div className="col-md-5 custom-border-right mb-1 mt-1">
        <div className="col">
          <div className="row">
            <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
            <div className="col-md-10">{fournisseur.nom}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
            <div className="col-md-10">{fournisseur.prenom}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-phone-alt blue-color"></i></div>
            <div className="col-md-10">{fournisseur.numTel}</div>
          </div>
        </div>
      </div>

      <div className="col-md-3 custom-border-right mb-1 mt-1">
        <div className="col">
          <div className="row">
            <div className="col-md-1"><i className="fas fa-home blue-color"></i></div>
            <div className="col-md-10">
              {fournisseur.adresse?.adresse1}&nbsp;{fournisseur.adresse?.adresse2}
            </div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-map-marker-alt blue-color"></i></div>
            <div className="col-md-10">
              {fournisseur.adresse?.codePostal}&nbsp;{fournisseur.adresse?.ville}
            </div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-globe-europe blue-color"></i></div>
            <div className="col-md-10">{fournisseur.adresse?.pays}</div>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-1 mt-1">
        <div className="row">
          <div className="col-md-4">
            <button type="button" className="btn btn-link" onClick={modifierFournisseur}>
              <i className="fas fa-pencil-alt"></i>&nbsp;Modifier
            </button>
          </div>
          <div className="col-md-4">
            <button 
              type="button" 
              className="btn btn-link text-danger" 
              data-bs-toggle="modal" 
              data-bs-target={`#modalDelete${fournisseur.id}`}
            >
              <i className="fas fa-trash-alt"></i>&nbsp;Supprimer
            </button>
          </div>
          <div className="col-md-4">
            <button type="button" className="btn btn-link">
              <i className="far fa-list-alt"></i>&nbsp;Détails
            </button>
          </div>
        </div>
      </div>

      <div 
        className="modal fade" 
        id={`modalDelete${fournisseur.id}`} 
        data-bs-backdrop="static" 
        data-bs-keyboard="false" 
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Confirmation</h5>
              <button 
                type="button" 
                className="btn-close" 
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              Êtes-vous sûr de vouloir supprimer ce fournisseur ?
            </div>
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary" 
                data-bs-dismiss="modal"
              >
                <i className="fas fa-ban"></i>&nbsp;Annuler
              </button>
              <button 
                type="button" 
                className="btn btn-danger" 
                data-bs-dismiss="modal" 
                onClick={confirmerEtSupprimer}
              >
                <i className="fas fa-trash-alt"></i>&nbsp;Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailSupplier;