import React, { useState, useEffect } from 'react';
import { serviceClient } from '../../services/api';
import DetailClient from '../../components/DetailClient/DetailClient';
import BoutonAction from '../../components/BoutonAction/BoutonAction';
import Pagination from '../../components/Pagination/Pagination';
import './Clients.css';

/**
 * Page de gestion des clients
 * Affiche la liste des clients avec possibilité de CRUD
 */
const Clients = () => {
  // États pour la gestion des clients
  const [clients, setClients] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  /**
   * Charge la liste des clients au montage
   */
  useEffect(() => {
    chargerClients();
  }, []);

  /**
   * Récupère tous les clients depuis l'API
   */
  const chargerClients = async () => {
    try {
      setChargement(true);
      const reponse = await serviceClient.obtenirTous();
      setClients(reponse.data || []);
    } catch (erreur) {
      setErreur('Erreur lors du chargement des clients');
      console.error('Erreur:', erreur);
    } finally {
      setChargement(false);
    }
  };

  /**
   * Gère le résultat de suppression
   */
  const gererSuppression = (resultat) => {
    if (resultat === 'success') {
      chargerClients();
    } else {
      setErreur(resultat);
    }
  };

  /**
   * Navigation vers nouveau client
   */
  const nouveauClient = () => {
    window.location.href = '/dashboard/clients/new';
  };

  const naviguer = (path) => {
    window.location.href = path;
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
          <h1>Liste des clients</h1>
        </div>
        <div className="col-md-4 text-right">
          <BoutonAction onClick={nouveauClient} />
        </div>
      </div>
      <div className="col m-3">
        {erreur && (
          <div className="alert alert-danger">
            {erreur}
          </div>
        )}
        {clients.map((client) => (
          <DetailClient
            key={client.id}
            client={client}
            onSuppressionResult={gererSuppression}
          />
        ))}
      </div>
      {clients.length > 0 && (
        <div className="row mb-3">
          <div className="col-md-12 text-center">
            <Pagination />
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;