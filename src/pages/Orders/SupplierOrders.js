import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { serviceCommandeFournisseur } from '../../services/api';
import DetailCommandeFournisseur from '../../components/DetailCommandeFournisseur/DetailCommandeFournisseur';
import Pagination from '../../components/Pagination/Pagination';
import './SupplierOrders.css';

/**
 * Page de gestion des commandes fournisseurs
 */
const CommandesFournisseurs = () => {
  const [commandes, setCommandes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [pageActuelle, setPageActuelle] = useState(1);
  const commandesParPage = 10;

  useEffect(() => {
    chargerCommandes();
  }, []);

  const chargerCommandes = async () => {
    try {
      setChargement(true);
      const reponse = await serviceCommandeFournisseur.obtenirTous();
      setCommandes(reponse.data || []);
    } catch (erreur) {
      setErreur('Erreur lors du chargement des commandes');
    } finally {
      setChargement(false);
    }
  };

  const gererSuppressionCommande = (resultat) => {
    if (resultat === 'success') {
      chargerCommandes();
    } else {
      setErreur(resultat);
    }
  };

  const commandesFiltrees = commandes.filter(commande =>
    commande.code?.toLowerCase().includes(recherche.toLowerCase()) ||
    commande.fournisseur?.nom?.toLowerCase().includes(recherche.toLowerCase())
  );

  const indexDernier = pageActuelle * commandesParPage;
  const indexPremier = indexDernier - commandesParPage;
  const commandesAffichees = commandesFiltrees.slice(indexPremier, indexDernier);
  const nombrePages = Math.ceil(commandesFiltrees.length / commandesParPage);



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
    <div className="page-commandes-fournisseurs">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>
            <i className="fas fa-truck-loading"></i>
            Commandes fournisseurs
          </h2>
          <p className="text-muted">Gérez vos commandes auprès des fournisseurs</p>
        </div>
        <Link to="/dashboard/commandesfournisseur/new" className="btn btn-primary">
          <i className="fas fa-plus"></i> Nouvelle commande
        </Link>
      </div>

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
                  placeholder="Rechercher une commande..."
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-6 text-end">
              <span className="badge bg-info">
                {commandesFiltrees.length} commande(s) trouvée(s)
              </span>
            </div>
          </div>
        </div>
      </div>

      {erreur && (
        <div className="alert alert-danger" role="alert">
          {erreur}
        </div>
      )}

      <div className="card">
        <div className="card-body">
          {commandesAffichees.length === 0 ? (
            <div className="text-center py-5">
              <i className="fas fa-truck-loading fa-3x text-muted mb-3"></i>
              <p className="text-muted">Aucune commande trouvée</p>
              <Link to="/dashboard/commandesfournisseur/new" className="btn btn-primary">
                Créer la première commande
              </Link>
            </div>
          ) : (
            <>
              {commandesAffichees.map((commande) => (
                <DetailCommandeFournisseur
                  key={commande.id}
                  commande={commande}
                  onSuppressionResult={gererSuppressionCommande}
                />
              ))}

              {nombrePages > 1 && (
                <Pagination
                  pageActuelle={pageActuelle}
                  nombrePages={nombrePages}
                  onChangerPage={setPageActuelle}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandesFournisseurs;