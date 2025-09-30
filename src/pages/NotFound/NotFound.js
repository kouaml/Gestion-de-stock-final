import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="text-center">
        <div className="error-code">404</div>
        <h2 className="error-title">Page non trouvée</h2>
        <p className="error-message">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="error-actions">
          <Link to="/dashboard" className="btn btn-primary">
            <i className="fas fa-home"></i> Retour à l'accueil
          </Link>
          <button 
            className="btn btn-outline-secondary ms-2"
            onClick={() => window.history.back()}
          >
            <i className="fas fa-arrow-left"></i> Page précédente
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;