import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Composant bouton d'action pour nouveau client/fournisseur
 * Réplique le composant boutton-action du projet Angular
 */
const BoutonAction = ({ onClick, children = 'Nouveau client' }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate('/dashboard/clients/new');
    }
  };

  return (
    <button className="btn btn-primary" onClick={handleClick}>
      <i className="fas fa-plus"></i>&nbsp;{children}
    </button>
  );
};

export default BoutonAction;