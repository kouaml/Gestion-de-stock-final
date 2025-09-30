import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { serviceClient } from '../../services/api';
import './NewClient.css';

/**
 * Page de création/modification d'un client
 * Gère le formulaire d'ajout et de modification des clients
 */
const NouveauClient = () => {
  const naviguer = useNavigate();
  const { id } = useParams();
  const estModification = !!id;

  // États pour le formulaire
  const [client, setClient] = useState({
    nom: '',
    prenom: '',
    mail: '',
    numTel: '',
    photo: '',
    adresse: {
      adresse1: '',
      adresse2: '',
      ville: '',
      codePostal: '',
      pays: ''
    }
  });
  const [chargement, setChargement] = useState(false);
  const [erreurs, setErreurs] = useState([]);
  const [fichierPhoto, setFichierPhoto] = useState(null);
  const [imgUrl, setImgUrl] = useState('/assets/product.png');

  /**
   * Charge les données au montage du composant
   */
  useEffect(() => {
    if (estModification) {
      chargerClient();
    }
  }, [id]);

  /**
   * Charge les données du client à modifier
   */
  const chargerClient = async () => {
    try {
      setChargement(true);
      const reponse = await serviceClient.obtenirParId(id);
      const clientData = reponse.data;
      
      // S'assurer que l'adresse existe
      if (!clientData.adresse) {
        clientData.adresse = {
          adresse1: '',
          adresse2: '',
          ville: '',
          codePostal: '',
          pays: ''
        };
      }
      
      // Récupérer la photo via PhotoController si elle existe
      if (clientData.id) {
        try {
          const { servicePhoto } = await import('../../services/api');
          const photoUrl = `http://localhost:8081/gestiondestock/v1/photos/client/${clientData.id}`;
          const response = await fetch(photoUrl);
          if (response.ok) {
            const photoData = await response.text();
            setImgUrl(photoData);
          }
        } catch (error) {
          console.log('Pas de photo pour ce client');
        }
      }
      
      setClient(clientData);
    } catch (erreur) {
      console.error('Erreur lors du chargement du client:', erreur);
    } finally {
      setChargement(false);
    }
  };

  /**
   * Gère les changements dans le formulaire
   */
  const gererChangement = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('adresse.')) {
      const champAdresse = name.split('.')[1];
      setClient(prev => ({
        ...prev,
        adresse: {
          ...prev.adresse,
          [champAdresse]: value
        }
      }));
    } else {
      setClient(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  /**
   * Compresse une image
   */
  const compresserImage = (file, maxWidth = 800, quality = 0.8) => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;
        
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob(resolve, 'image/jpeg', quality);
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  /**
   * Gère la sélection de fichier photo avec compression
   */
  const gererSelectionFichier = async (e) => {
    const fichier = e.target.files[0];
    if (fichier) {
      // Validation de taille (max 5MB)
      if (fichier.size > 5 * 1024 * 1024) {
        setErreurs(['L\'image est trop volumineuse (max 5MB)']);
        return;
      }
      
      // Validation de type
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(fichier.type)) {
        setErreurs(['Format non supporté. Utilisez JPG, PNG ou WebP.']);
        return;
      }
      
      // Compression si fichier > 1MB
      const fichierFinal = fichier.size > 1024 * 1024 
        ? await compresserImage(fichier) 
        : fichier;
      
      setFichierPhoto(fichierFinal);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setImgUrl(event.target.result);
      };
      reader.readAsDataURL(fichierFinal);
      
      // Effacer les erreurs précédentes
      setErreurs([]);
    }
  };

  /**
   * Enregistre le client
   */
  const enregistrer = async () => {
    try {
      setChargement(true);
      const clientData = {
        ...client,
        adresse: client.adresse
      };
      
      let clientSauvegarde;
      if (estModification) {
        clientSauvegarde = await serviceClient.modifier(clientData);
        if (fichierPhoto) {
          await sauvegarderPhoto(clientSauvegarde.id, clientSauvegarde.nom);
        } else {
          naviguer('/dashboard/clients');
        }
      } else {
        const reponse = await serviceClient.creer(clientData);
        clientSauvegarde = reponse.data;
        await sauvegarderPhoto(clientSauvegarde.id, clientSauvegarde.nom);
      }
    } catch (error) {
      setErreurs(error.response?.data?.errors || ['Erreur lors de la sauvegarde']);
    } finally {
      setChargement(false);
    }
  };

  /**
   * Sauvegarde la photo via PhotoController - Logique identique aux articles
   */
  const sauvegarderPhoto = async (idClient, nomClient) => {
    if (idClient && fichierPhoto) {
      try {
        const { servicePhoto } = await import('../../services/api');
        const nomNettoye = nomClient.replace(/[^a-zA-Z0-9]/g, '');
        await servicePhoto.sauvegarder(idClient, fichierPhoto, nomNettoye, 'client');
        naviguer('/dashboard/clients');
      } catch (erreur) {
        console.error('Erreur photo:', erreur);
        naviguer('/dashboard/clients');
      }
    } else {
      naviguer('/dashboard/clients');
    }
  };

  /**
   * Annule et retourne à la liste
   */
  const annuler = () => {
    naviguer('/dashboard/clients');
  };

  /**
   * Soumet le formulaire
   */
  const gererSoumission = (e) => {
    e.preventDefault();
    enregistrer();
  };

  if (chargement && estModification) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="col mb-3">
      <div className="col-md-12 mb-3 mt-3">
        <button 
          onClick={() => document.getElementById('fileInput').click()} 
          style={{backgroundColor: 'transparent', border: 'none'}}
        >
          <img 
            src={imgUrl} 
            className="rounded-circle" 
            width="200px" 
            height="200px" 
            alt="Photo client"
          />
          <input 
            hidden 
            type="file" 
            id="fileInput" 
            onChange={gererSelectionFichier}
            accept="image/*"
          />
        </button>
      </div>
      <hr />
      <div className="col-md-12">
        <div className="col-md-12 mb-3">
          <h2>
            <i className="fas fa-info-circle blue-color"></i>&nbsp;
            Information du client
          </h2>
        </div>
        {erreurs.length > 0 && (
          <div className="alert alert-danger">
            {erreurs.map((msg, index) => (
              <div key={index}>{msg}</div>
            ))}
          </div>
        )}
        <div className="col-md-12">
          <form onSubmit={gererSoumission}>
            <div className="row mb-3">
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Nom"
                  name="nom" 
                  value={client.nom}
                  onChange={gererChangement}
                />
              </div>
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Adresse 1"
                  name="adresse.adresse1" 
                  value={client.adresse?.adresse1 || ''}
                  onChange={gererChangement}
                />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Prenom"
                  name="prenom" 
                  value={client.prenom}
                  onChange={gererChangement}
                />
              </div>
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Adresse 2"
                  name="adresse.adresse2" 
                  value={client.adresse?.adresse2 || ''}
                  onChange={gererChangement}
                />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="E-mail"
                  name="mail" 
                  value={client.mail}
                  onChange={gererChangement}
                />
              </div>
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Ville"
                  name="adresse.ville" 
                  value={client.adresse?.ville || ''}
                  onChange={gererChangement}
                />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Telephone"
                  name="numTel" 
                  value={client.numTel}
                  onChange={gererChangement}
                />
              </div>
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Code postal"
                  name="adresse.codePostal" 
                  value={client.adresse?.codePostal || ''}
                  onChange={gererChangement}
                />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col">
                &nbsp;
              </div>
              <div className="col">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Pays"
                  name="adresse.pays" 
                  value={client.adresse?.pays || ''}
                  onChange={gererChangement}
                />
              </div>
            </div>
          </form>
        </div>
      </div>
      <div className="col-md-12 text-right">
        <button className="btn btn-danger mr-3" onClick={annuler}>
          <i className="fas fa-ban"></i>&nbsp;
          Annuler
        </button>
        <button className="btn btn-primary" onClick={enregistrer} disabled={chargement}>
          <i className="fas fa-save"></i>&nbsp;
          {chargement ? 'Sauvegarde...' : 'Enregistrer'}
        </button>
      </div>
    </div>
  );
};

export default NouveauClient;