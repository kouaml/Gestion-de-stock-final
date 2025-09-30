import React, { useState, useEffect } from 'react';
import { serviceCommandeClient } from '../../services/api';
import DetailCommandeClient from '../../components/DetailCommandeClient/DetailCommandeClient';
import BoutonAction from '../../components/BoutonAction/BoutonAction';
import Pagination from '../../components/Pagination/Pagination';
import './ClientOrders.css';

/**
 * Page de gestion des commandes clients
 */
const CommandesClients = () => {
  const [commandes, setCommandes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [mapLignesCommande, setMapLignesCommande] = useState(new Map());
  const [mapPrixTotalCommande, setMapPrixTotalCommande] = useState(new Map());

  useEffect(() => {
    chargerCommandes();
  }, []);

  const chargerCommandes = async () => {
    try {
      setChargement(true);
      const reponse = await serviceCommandeClient.obtenirTous();
      const commandesData = reponse.data || [];
      setCommandes(commandesData);
      chargerToutesLignesCommande(commandesData);
    } catch (erreur) {
      setErreur('Erreur lors du chargement des commandes');
    } finally {
      setChargement(false);
    }
  };

  const chargerToutesLignesCommande = (commandesData) => {
    commandesData.forEach(cmd => {
      chargerLignesCommande(cmd.id);
    });
  };

  const chargerLignesCommande = async (idCommande) => {
    try {
      // Trouver la commande correspondante
      const cmd = commandes.find(c => c.id === idCommande);
      const lignes = cmd?.ligneCommandeClients || [];
      setMapLignesCommande(prev => new Map(prev.set(idCommande, lignes)));
      setMapPrixTotalCommande(prev => new Map(prev.set(idCommande, calculerTotalCmd(lignes))));
    } catch (error) {
      console.error('Erreur chargement lignes:', error);
    }
  };

  const calculerTotalCmd = (lignes) => {
    let total = 0;
    lignes.forEach(ligne => {
      if (ligne.prixUnitaire && ligne.quantite) {
        total += +ligne.quantite * +ligne.prixUnitaire;
      }
    });
    return Math.floor(total);
  };

  const calculerTotalCommande = (id) => {
    return mapPrixTotalCommande.get(id) || 0;
  };

  const nouvelleCommande = () => {
    window.location.href = '/dashboard/commandesclient/new';
  };



  const getStatutBadge = (statut) => {
    switch (statut) {
      case 'EN_PREPARATION': return 'badge bg-warning';
      case 'VALIDEE': return 'badge bg-success';
      case 'LIVREE': return 'badge bg-info';
      case 'COMMANDEE': return 'badge bg-primary';
      default: return 'badge bg-secondary';
    }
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

  return (
    <div className="col">
      <div className="row m-3">
        <div className="col-md-8 p-0">
          <h1>Commande clients</h1>
        </div>
        <div className="col-md-4 text-right">
          <BoutonAction onClick={nouvelleCommande}>Nouvelle commande</BoutonAction>
        </div>
      </div>
      <div className="col m-3">
        {erreur && (
          <div className="alert alert-danger">
            {erreur}
          </div>
        )}
        {commandes.map((cmd) => (
          <div key={cmd.id} className="accordion" id="accordionExample">
            <div className="card">
              <div className="card-body" id="headingOne">
                <button 
                  className="btn btn-block text-left" 
                  type="button" 
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapseOne${cmd.id}`}
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  <DetailCommandeClient
                    commande={cmd}
                    origin="client"
                  />
                </button>
              </div>
              <div 
                id={`collapseOne${cmd.id}`} 
                className="collapse" 
                aria-labelledby="headingOne" 
                data-bs-parent="#accordionExample"
                style={{maxHeight: '300px', overflowY: 'scroll'}}
              >
                <div className="card-body">
                  {/* Lignes de commande */}
                  {(mapLignesCommande.get(cmd.id) || []).map((ligne, index) => (
                    <div key={index} className="ligne-commande">
                      {ligne.article?.designation} - Qté: {ligne.quantite} - Prix: {ligne.prixUnitaire}€
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-footer">
                <div className="row">
                  <div className="col-md-6 text-left">
                    <h5>{(mapLignesCommande.get(cmd.id) || []).length} lignes de commande</h5>
                  </div>
                  <div className="col-md-6 text-right">
                    <h5>Total commande: {calculerTotalCommande(cmd.id)}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {commandes.length > 0 && (
        <div className="row mb-3">
          <div className="col-md-12 text-center">
            <Pagination 
              pageActuelle={1}
              nombrePages={1}
              onChangerPage={() => {}}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CommandesClients;