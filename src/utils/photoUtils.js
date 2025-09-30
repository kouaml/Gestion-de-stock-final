const URL_BASE_API = 'http://localhost:8081/gestiondestock/v1';

/**
 * Construit l'URL complète pour une photo d'article
 * @param {Object} article - L'article contenant la photo
 * @returns {string} - URL complète de la photo ou fallback
 */
export const construireUrlPhoto = (article) => {
  if (!article?.photo) {
    return '/favicon.ico';
  }
  
  // Si c'est déjà une URL complète, la retourner
  if (article.photo.startsWith('http')) {
    return article.photo;
  }
  
  // Construire l'URL complète
  return `${URL_BASE_API}/photos/article/${article.id}/${article.photo}`;
};

/**
 * Gère les erreurs de chargement d'image
 * @param {Event} e - Événement d'erreur
 */
export const gererErreurPhoto = (e) => {
  e.target.src = '/favicon.ico';
};

export default {
  construireUrlPhoto,
  gererErreurPhoto
};