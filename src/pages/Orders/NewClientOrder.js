import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { serviceCommandeClient, serviceClient, serviceArticle } from '../../services/api';
import './NewClientOrder.css';

/**
 * Page de création d'une nouvelle commande client
 * Réplique le composant nouvelle-cmd-clt-frs du projet Angular
 */
const NouvelleCommandeClient = () => {
  const naviguer = useNavigate();
  const { id } = useParams();
  const estModification = !!id;

  const [selectedClientFournisseur, setSelectedClientFournisseur] = useState({});
  const [listClientsFournisseurs, setListClientsFournisseurs] = useState([]);
  const [searchedArticle, setSearchedArticle] = useState({});
  const [listArticle, setListArticle] = useState([]);
  const [codeArticle, setCodeArticle] = useState('');
  const [quantite, setQuantite] = useState('');
  const [codeCommande, setCodeCommande] = useState('');
  const [lignesCommande, setLignesCommande] = useState([]);
  const [totalCommande, setTotalCommande] = useState(0);
  const [articleNotYetSelected, setArticleNotYetSelected] = useState(false);
  const [errorMsg, setErrorMsg] = useState([]);
  const [chargement, setChargement] = useState(false);

  useEffect(() => {
    chargerTousClientsFournisseurs();
    chargerTousArticles();
    if (estModification) {
      chargerCommande();
    }
  }, []);

  useEffect(() => {
    calculerTotalCommande();
  }, [lignesCommande]);

  const chargerTousClientsFournisseurs = async () => {
    try {
      const reponse = await serviceClient.obtenirTous();
      setListClientsFournisseurs(reponse.data || []);
    } catch (erreur) {
      console.error('Erreur lors du chargement des clients:', erreur);
    }
  };

  const chargerTousArticles = async () => {
    try {
      const reponse = await serviceArticle.obtenirTous();
      setListArticle(reponse.data || []);
    } catch (erreur) {
      console.error('Erreur lors du chargement des articles:', erreur);
    }
  };

  const chargerCommande = async () => {
    try {
      const reponse = await serviceCommandeClient.obtenirParId(id);
      const commandeData = reponse.data;
      
      setCodeCommande(commandeData.code || '');
      setSelectedClientFournisseur(commandeData.client || {});
      setLignesCommande(commandeData.ligneCommandeClients || []);
      calculerTotalCommande();
    } catch (erreur) {
      console.error('Erreur lors du chargement de la commande:', erreur);
    }
  };

  const filtrerArticle = () => {
    if (codeArticle.length === 0) {
      chargerTousArticles();
      return;
    }
    const articlesFiltres = listArticle.filter(art => 
      art.codeArticle?.includes(codeArticle) || art.designation?.includes(codeArticle)
    );
    setListArticle(articlesFiltres);
  };

  const selectArticleClick = (article) => {
    setSearchedArticle(article);
    setCodeArticle(article.codeArticle || '');
    setArticleNotYetSelected(true);
  };

  const ajouterLigneCommande = () => {
    checkLigneCommande();
    calculerTotalCommande();
    
    setSearchedArticle({});
    setQuantite('');
    setCodeArticle('');
    setArticleNotYetSelected(false);
    chargerTousArticles();
  };

  const checkLigneCommande = () => {
    const ligneCmdAlreadyExists = lignesCommande.find(lig => 
      lig.article?.codeArticle === searchedArticle.codeArticle
    );
    
    if (ligneCmdAlreadyExists) {
      setLignesCommande(prev => prev.map(lig => {
        if (lig && lig.article?.codeArticle === searchedArticle.codeArticle) {
          return { ...lig, quantite: lig.quantite + +quantite };
        }
        return lig;
      }));
    } else {
      const ligneCmd = {
        article: searchedArticle,
        prixUnitaire: searchedArticle.prixUnitaireTtc,
        quantite: +quantite
      };
      setLignesCommande(prev => [...prev, ligneCmd]);
    }
  };

  const calculerTotalCommande = () => {
    let total = 0;
    lignesCommande.forEach(ligne => {
      if (ligne.prixUnitaire && ligne.quantite) {
        total += +ligne.prixUnitaire * +ligne.quantite;
      }
    });
    setTotalCommande(total);
  };

  const preparerCommande = () => {
    return {
      client: selectedClientFournisseur,
      code: codeCommande,
      dateCommande: new Date().toISOString().split('T')[0],
      etatCommande: 'EN_PREPARATION',
      ligneCommandeClients: lignesCommande
    };
  };

  const enregistrerCommande = async () => {
    const commande = preparerCommande();
    try {
      setChargement(true);
      if (estModification) {
        commande.id = id;
        await serviceCommandeClient.modifier(commande);
      } else {
        await serviceCommandeClient.creer(commande);
      }
      naviguer('/dashboard/commandesclient');
    } catch (error) {
      console.error('Erreur commande:', error);
      setErrorMsg(['Erreur lors de la sauvegarde']);
    } finally {
      setChargement(false);
    }
  };

  const annuler = () => {
    naviguer('/dashboard/commandesclient');
  };

  return (
    <div className="col mb-3">
      <div className="col-md-12">
        <div className="col-md-12 mb-3 mt-3">
          <h2>{estModification ? 'Modifier commande client' : 'Nouvelle commande client'}</h2>
        </div>
        {errorMsg.length > 0 && (
          <div className="alert alert-danger">
            {errorMsg.map((msg, index) => (
              <div key={index}>
                <span>{msg}</span>
              </div>
            ))}
          </div>
        )}
        <div className="row p-3 custom-border">
          <div className="col-md-5 custom-border-right">
            <form>
              <div className="form-group">
                <input 
                  type="text" 
                  className="form-control" 
                  name="codeCmd" 
                  placeholder="Code commande" 
                  value={codeCommande}
                  onChange={(e) => setCodeCommande(e.target.value)}
                />
              </div>
              <div className="form-group">
                <input type="text" className="form-control" placeholder="Date commande" readOnly value={new Date().toLocaleDateString()} />
              </div>
              <div className="form-group">
                <select 
                  className="form-control" 
                  name="cltFrs" 
                  value={selectedClientFournisseur.id || ''}
                  onChange={(e) => {
                    const client = listClientsFournisseurs.find(c => c.id === parseInt(e.target.value));
                    setSelectedClientFournisseur(client || {});
                  }}
                >
                  <option>Selectionner un client</option>
                  {listClientsFournisseurs.map((obj) => (
                    <option key={obj.id} value={obj.id}>
                      {obj.nom}&nbsp;{obj.prenom}
                    </option>
                  ))}
                </select>
              </div>
            </form>
          </div>
          {selectedClientFournisseur.nom && (
            <>
              <div className="col-md-5 custom-border-right">
                <div className="col">
                  <div className="row">
                    <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
                    <div className="col-md-10">{selectedClientFournisseur.nom}</div>
                  </div>
                  <div className="row">
                    <div className="col-md-1"><i className="fas fa-info-circle blue-color"></i></div>
                    <div className="col-md-10">{selectedClientFournisseur.prenom}</div>
                  </div>
                  <div className="row">
                    <div className="col-md-1"><i className="fas fa-phone-alt blue-color"></i></div>
                    <div className="col-md-10">{selectedClientFournisseur.numTel}</div>
                  </div>
                  <div className="row">
                    <div className="col-md-1"><i className="fas fa-hourglass-half blue-color"></i></div>
                    <div className="col-md-10 text-primary">EN PREPARATION</div>
                  </div>
                </div>
              </div>
              <div className="col-md-2 text-center">
                <img 
                  src={selectedClientFournisseur.photo || '/assets/product.png'} 
                  className="rounded-circle" 
                  width="150px"
                  height="150px" 
                  alt="Client"
                />
              </div>
            </>
          )}
        </div>
        <div className="row mt-2 p-3 custom-border">
          <div className="form-row col-md-12">
            <div className="col-md-4">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Code article" 
                value={codeArticle}
                onChange={(e) => {
                  setCodeArticle(e.target.value);
                  filtrerArticle();
                }}
              />
              {codeArticle.length > 0 && !articleNotYetSelected && (
                <div className="autocomplete shadow p-3 mb-5 bg-white rounded">
                  {listArticle.map((article) => (
                    <p 
                      key={article.id}
                      className="p-1" 
                      onClick={() => selectArticleClick(article)}
                      style={{cursor: 'pointer'}}
                    >
                      {article.codeArticle}&nbsp;{article.designation}
                    </p>
                  ))}
                </div>
              )}
            </div>
            <div className="col-md-4">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Quantite" 
                value={quantite}
                onChange={(e) => setQuantite(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Prix unitaire" 
                value={searchedArticle.prixUnitaireTtc || ''}
                readOnly
              />
            </div>
            <div className="col-md-1">
              <button type="button" className="btn btn-success" onClick={ajouterLigneCommande}>
                <i className="fas fa-plus"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="row mt-2 p-3 custom-border" style={{maxHeight: '300px', overflowY: 'scroll'}}>
          <div className="col-md-12">
            {lignesCommande.map((ligne, index) => (
              <div key={index} className="ligne-commande p-2 border-bottom">
                <div className="row">
                  <div className="col-md-4">{ligne.article?.designation}</div>
                  <div className="col-md-2">Qté: {ligne.quantite}</div>
                  <div className="col-md-3">Prix: {ligne.prixUnitaire}€</div>
                  <div className="col-md-3">Total: {(ligne.quantite * ligne.prixUnitaire).toFixed(2)}€</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="row mt-2 p-3 custom-border">
          <div className="col-md-12 text-right">
            <h3>Total de la commande: {totalCommande}</h3>
          </div>
        </div>
      </div>
      <div className="col-md-12 text-right mt-2">
        <button className="btn btn-danger mr-3" onClick={annuler}>
          <i className="fas fa-ban"></i>&nbsp;
          Annuler
        </button>
        <button className="btn btn-primary" onClick={enregistrerCommande} disabled={chargement}>
          <i className="fas fa-save"></i>&nbsp;
          {chargement ? 'Sauvegarde...' : 'Enregistrer'}
        </button>
      </div>
    </div>
  );
};

export default NouvelleCommandeClient;