import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { serviceFournisseur } from '../../services/api';
import './NewSupplier.css';

/**
 * Page de création/modification d'un fournisseur
 * Gère le formulaire d'ajout et de modification des fournisseurs
 */
const NouveauFournisseur = () => {
  const naviguer = useNavigate();
  const { id } = useParams();
  const estModification = !!id;

  // États pour le formulaire
  const [fournisseur, setFournisseur] = useState({
    nom: '',
    prenom: '',
    email: '',
    numTel: '',
    dateNaissance: '',
    photo: '',
    adresse: {
      adresse1: '',
      adresse2: '',
      ville: '',
      codePostal: '',
      pays: 'France'
    }
  });
  const [chargement, setChargement] = useState(false);
  const [erreurs, setErreurs] = useState({});
  const [fichierPhoto, setFichierPhoto] = useState(null);
  const [imgUrl, setImgUrl] = useState('/assets/product.png');

  /**
   * Charge les données au montage du composant
   */
  useEffect(() => {
    if (estModification) {
      chargerFournisseur();
    }
  }, [id]);

  /**
   * Charge les données du fournisseur à modifier
   */
  const chargerFournisseur = async () => {
    try {
      setChargement(true);
      const reponse = await serviceFournisseur.obtenirParId(id);
      const fournisseurData = reponse.data;
      
      // S'assurer que l'adresse existe
      if (!fournisseurData.adresse) {
        fournisseurData.adresse = {
          adresse1: '',
          adresse2: '',
          ville: '',
          codePostal: '',
          pays: 'France'
        };
      }
      
      // Récupérer la photo via PhotoController si elle existe
      if (fournisseurData.id) {
        try {
          const photoUrl = `http://localhost:8081/gestiondestock/v1/photos/fournisseur/${fournisseurData.id}`;
          const response = await fetch(photoUrl);
          if (response.ok) {
            const photoData = await response.text();
            setImgUrl(photoData);
          }
        } catch (error) {
          console.log('Pas de photo pour ce fournisseur');
        }
      }
      
      setFournisseur(fournisseurData);
    } catch (erreur) {
      console.error('Erreur lors du chargement du fournisseur:', erreur);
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
      setFournisseur(prev => ({
        ...prev,
        adresse: {
          ...prev.adresse,
          [champAdresse]: value
        }
      }));
    } else {
      setFournisseur(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Supprimer l'erreur du champ modifié
    if (erreurs[name]) {
      setErreurs(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Valide le formulaire
   */
  const validerFormulaire = () => {
    const nouvellesErreurs = {};

    if (!fournisseur.nom.trim()) {
      nouvellesErreurs.nom = 'Le nom est obligatoire';
    }
    if (!fournisseur.prenom.trim()) {
      nouvellesErreurs.prenom = 'Le prénom est obligatoire';
    }
    if (!fournisseur.email.trim()) {
      nouvellesErreurs.email = 'L\'email est obligatoire';
    } else if (!/\S+@\S+\.\S+/.test(fournisseur.email)) {
      nouvellesErreurs.email = 'L\'email n\'est pas valide';
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  /**
   * Gère la sélection de fichier photo avec compression - Logique identique aux articles
   */
  const gererSelectionFichier = async (e) => {
    const fichier = e.target.files[0];
    if (fichier) {
      // Validation de taille (max 5MB)
      if (fichier.size > 5 * 1024 * 1024) {
        setErreurs(prev => ({ ...prev, photo: 'L\'image est trop volumineuse (max 5MB)' }));
        return;
      }
      
      // Validation de type
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(fichier.type)) {
        setErreurs(prev => ({ ...prev, photo: 'Format non supporté. Utilisez JPG, PNG ou WebP.' }));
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
      if (erreurs.photo) {
        setErreurs(prev => ({ ...prev, photo: '' }));
      }
    }
  };

  /**
   * Compresse une image - Logique identique aux articles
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
   * Sauvegarde la photo après création du fournisseur - Flux identique aux articles
   */
  const sauvegarderPhoto = async (idFournisseur, nomFournisseur) => {
    if (idFournisseur && nomFournisseur && fichierPhoto) {
      try {
        const { servicePhoto } = await import('../../services/api');
        const nomNettoye = nomFournisseur.replace(/[^a-zA-Z0-9]/g, '');
        await servicePhoto.sauvegarder(idFournisseur, fichierPhoto, nomNettoye, 'fournisseur');
      } catch (erreur) {
        console.error('Erreur photo:', erreur);
      }
    }
  };

  /**
   * Soumet le formulaire
   */
  const gererSoumission = async (e) => {
    e.preventDefault();
    
    if (!validerFormulaire()) {
      return;
    }

    try {
      setChargement(true);
      
      let fournisseurCree;
      if (estModification) {
        fournisseurCree = await serviceFournisseur.modifier(fournisseur);
      } else {
        const reponse = await serviceFournisseur.creer(fournisseur);
        fournisseurCree = reponse.data;
      }
      
      if (fichierPhoto && fournisseurCree?.id) {
        await sauvegarderPhoto(fournisseurCree.id, fournisseurCree.nom);
      }
      
      naviguer('/dashboard/fournisseurs');
    } catch (erreur) {
      console.error('Erreur lors de la sauvegarde:', erreur);
      setErreurs({ general: 'Erreur lors de la sauvegarde du fournisseur' });
    } finally {
      setChargement(false);
    }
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
    <div className="page-nouveau-fournisseur">
      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>
            <i className="fas fa-truck"></i>
            {estModification ? 'Modifier le fournisseur' : 'Nouveau fournisseur'}
          </h2>
          <p className="text-muted">
            {estModification ? 'Modifiez les informations du fournisseur' : 'Ajoutez un nouveau fournisseur à votre réseau'}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => naviguer('/dashboard/fournisseurs')}
        >
          <i className="fas fa-arrow-left"></i> Retour
        </button>
      </div>

      {/* Formulaire */}
      <div className="card">
        <div className="card-body">
          {erreurs.general && (
            <div className="alert alert-danger" role="alert">
              {erreurs.general}
            </div>
          )}

          <form onSubmit={gererSoumission}>
            {/* Informations personnelles */}
            <div className="section-formulaire">
              <h5 className="section-titre">
                <i className="fas fa-user"></i>
                Informations personnelles
              </h5>
              
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nom *</label>
                  <input
                    type="text"
                    className={`form-control ${erreurs.nom ? 'is-invalid' : ''}`}
                    name="nom"
                    value={fournisseur.nom}
                    onChange={gererChangement}
                    placeholder="Nom de famille"
                  />
                  {erreurs.nom && (
                    <div className="invalid-feedback">{erreurs.nom}</div>
                  )}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Prénom *</label>
                  <input
                    type="text"
                    className={`form-control ${erreurs.prenom ? 'is-invalid' : ''}`}
                    name="prenom"
                    value={fournisseur.prenom}
                    onChange={gererChangement}
                    placeholder="Prénom"
                  />
                  {erreurs.prenom && (
                    <div className="invalid-feedback">{erreurs.prenom}</div>
                  )}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className={`form-control ${erreurs.email ? 'is-invalid' : ''}`}
                    name="email"
                    value={fournisseur.email}
                    onChange={gererChangement}
                    placeholder="adresse@email.com"
                  />
                  {erreurs.email && (
                    <div className="invalid-feedback">{erreurs.email}</div>
                  )}
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Téléphone</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="numTel"
                    value={fournisseur.numTel}
                    onChange={gererChangement}
                    placeholder="06 12 34 56 78"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Date de naissance</label>
                  <input
                    type="date"
                    className="form-control"
                    name="dateNaissance"
                    value={fournisseur.dateNaissance}
                    onChange={gererChangement}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Photo du fournisseur</label>
                  <div className="text-center mb-3">
                    <button 
                      type="button"
                      onClick={() => document.getElementById('fileInput').click()} 
                      style={{backgroundColor: 'transparent', border: 'none'}}
                    >
                      <img 
                        src={imgUrl} 
                        className="rounded-circle" 
                        width="150px" 
                        height="150px" 
                        alt="Photo fournisseur"
                      />
                    </button>
                    <input 
                      hidden 
                      type="file" 
                      id="fileInput" 
                      onChange={gererSelectionFichier}
                      accept="image/*"
                    />
                  </div>
                  {erreurs.photo && (
                    <div className="text-danger text-center">{erreurs.photo}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Adresse */}
            <div className="section-formulaire">
              <h5 className="section-titre">
                <i className="fas fa-map-marker-alt"></i>
                Adresse
              </h5>
              
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Adresse ligne 1</label>
                  <input
                    type="text"
                    className="form-control"
                    name="adresse.adresse1"
                    value={fournisseur.adresse?.adresse1 || ''}
                    onChange={gererChangement}
                    placeholder="Numéro et nom de rue"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Adresse ligne 2</label>
                  <input
                    type="text"
                    className="form-control"
                    name="adresse.adresse2"
                    value={fournisseur.adresse?.adresse2 || ''}
                    onChange={gererChangement}
                    placeholder="Complément d'adresse"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Code postal</label>
                  <input
                    type="text"
                    className="form-control"
                    name="adresse.codePostal"
                    value={fournisseur.adresse?.codePostal || ''}
                    onChange={gererChangement}
                    placeholder="75000"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Ville</label>
                  <input
                    type="text"
                    className="form-control"
                    name="adresse.ville"
                    value={fournisseur.adresse?.ville || ''}
                    onChange={gererChangement}
                    placeholder="Paris"
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Pays</label>
                  <input
                    type="text"
                    className="form-control"
                    name="adresse.pays"
                    value={fournisseur.adresse?.pays || 'France'}
                    onChange={gererChangement}
                    placeholder="France"
                  />
                </div>
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="d-flex justify-content-end gap-2 mt-4">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => naviguer('/dashboard/fournisseurs')}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={chargement}
              >
                {chargement ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Sauvegarde...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save"></i>
                    {estModification ? ' Modifier' : ' Créer'}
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

export default NouveauFournisseur;