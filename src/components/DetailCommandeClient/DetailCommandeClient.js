import React from 'react';

/**
 * Composant d'affichage détaillé d'une commande client (format carte)
 * Réplique le composant detail-cmd-clt-frs du projet Angular
 */
const DetailCommandeClient = ({ commande, origin = 'client' }) => {
  const cltFrs = origin === 'client' ? commande?.client : commande?.fournisseur;

  const modifierClick = () => {
    window.location.href = `/dashboard/nouvellecommandeclt/${commande.id}`;
  };

  return (
    <div className="row mb-1 mr-0 custom-border">
      {/* Photo */}
      <div className="col-md-1 custom-border-right p-1 text-center mb-1 mt-1">
        <img src="/assets/product.png" width="100px" height="100px" alt="Commande" />
      </div>

      {/* Détails client/fournisseur */}
      <div className="col-md-5 custom-border-right mb-1 mt-1">
        <div className="col">
          <div className="row">
            <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
            <div className="col-md-10">{cltFrs?.nom}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
            <div className="col-md-10">{cltFrs?.prenom}</div>
          </div>
          <div className="row">
            <div className="col-md-1"><i className="fas fa-phone-alt blue-color"></i></div>
            <div className="col-md-10">{cltFrs?.numTel}</div>
          </div>
        </div>
      </div>

      {/* Détails commande */}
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

      {/* Actions */}
      <div className="col-md-3 mb-1 mt-1">
        <div className="row">
          <div className="col-md-6 text-center">
            <button type="button" className="btn btn-link" onClick={modifierClick}>
              <i className="fas fa-pencil-alt blue-color"></i>&nbsp;
              Modifier
            </button>
          </div>
          <div className="col-md-6 text-center">
            <button type="button" className="btn btn-link">
              <i className="fas fa-trash-alt blue-color"></i>&nbsp;
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCommandeClient;