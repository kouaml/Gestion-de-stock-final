import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Breadcrumb.css';

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  const breadcrumbNameMap = {
    'dashboard': 'Tableau de bord',
    'articles': 'Articles',
    'new': 'Nouveau',
    'edit': 'Modifier',
    'details': 'Détails',
    'mvtstk': 'Mouvements de stock',
    'clients': 'Clients',
    'fournisseurs': 'Fournisseurs',
    'categories': 'Catégories',
    'utilisateurs': 'Utilisateurs',
    'profil': 'Profil',
    'statistiques': 'Statistiques'
  };

  return (
    <nav aria-label="breadcrumb" className="breadcrumb-nav">
      <ol className="breadcrumb">
        <li className="breadcrumb-item">
          <Link to="/dashboard">
            <i className="fas fa-home"></i> Accueil
          </Link>
        </li>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const displayName = breadcrumbNameMap[name] || name;

          return isLast ? (
            <li key={name} className="breadcrumb-item active" aria-current="page">
              {displayName}
            </li>
          ) : (
            <li key={name} className="breadcrumb-item">
              <Link to={routeTo}>{displayName}</Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;