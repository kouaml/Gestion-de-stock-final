import React from 'react';

const DetailCommandeFournisseur = ({ commande, onSuppressionResult }) => {
  const modifierClick = () => {
    window.location.href = `/dashboard/commandesfournisseur/${commande.id}`;
  };

  const confirmerEtSupprimer = async () => {
    try {
      const { serviceCommandeFournisseur } = await import('../../services/api');
      await serviceCommandeFournisseur.supprimer(commande.id);
      onSuppressionResult('success');
    } catch (error) {
      onSuppressionResult(error.response?.data?.error || 'Erreur lors de la suppression');
    }
  };

  return (
    <div className="row mb-1 mr-0 custom-border">
      <div className="col-md-1 custom-border-right p-1 text-center mb-1 mt-1">
        <img src="/assets/product.png" width="100px" height="100px" alt="Commande" />
      </div>

      <div className="col-md-5 custom-border-right mb-1 mt-1">
        <div className="col">
          <div className="row">
            <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
            <div className="col-md-10">{commande.fournisseur?.nom}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
            <div className="col-md-10">{commande.fournisseur?.prenom}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-phone-alt blue-color"></i></div>
            <div className="col-md-10">{commande.fournisseur?.numTel}</div>
          </div>
        </div>
      </div>

      <div className="col-md-3 custom-border-right mb-1 mt-1">
        <div className="col">
          <div className="row">
            <div className="col-md-1"><i className="fas fa-qrcode blue-color"></i></div>
            <div className="col-md-10">{commande.code}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-calendar-check blue-color"></i></div>
            <div className="col-md-10">{new Date(commande.dateCommande).toLocaleDateString()}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-cart-arrow-down blue-color"></i></div>
            <div className="col-md-10">{commande.etatCommande}</div>
          </div>
        </div>
      </div>

      <div className="col-md-3 mb-1 mt-1">
        <div className="row">
          <div className="col-md-6 text-center">
            <button type="button" className="btn btn-link" onClick={modifierClick}>
              <i className="fas fa-pencil-alt blue-color"></i>&nbsp;
              Modifier
            </button>
          </div>
          <div className="col-md-6 text-center">
            <button 
              type="button" 
              className="btn btn-link" 
              data-bs-toggle="modal" 
              data-bs-target={`#modalDelete${commande.id}`}
            >
              <i className="fas fa-trash-alt blue-color"></i>&nbsp;
              Supprimer
            </button>
          </div>
        </div>
      </div>

      <div 
        className="modal fade" 
        id={`modalDelete${commande.id}`} 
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
              Êtes-vous sûr de vouloir supprimer cette commande ?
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

export default DetailCommandeFournisseur;