package com.gestionstock.backend.controller;

import com.gestionstock.backend.entity.Article;
import com.gestionstock.backend.entity.LigneCommandeClient;
import com.gestionstock.backend.entity.LigneCommandeFournisseur;
import com.gestionstock.backend.entity.LigneVente;
import com.gestionstock.backend.repository.ArticleRepository;
import com.gestionstock.backend.repository.LigneCommandeClientRepository;
import com.gestionstock.backend.repository.LigneCommandeFournisseurRepository;
import com.gestionstock.backend.repository.LigneVenteRepository;
import com.gestionstock.backend.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping(Constants.ARTICLE_ENDPOINT)
@CrossOrigin(origins = "http://localhost:3000")
public class ArticleController {
    
    @Autowired
    private ArticleRepository articleRepository;
    
    @Autowired
    private LigneVenteRepository ligneVenteRepository;
    
    @Autowired
    private LigneCommandeClientRepository ligneCommandeClientRepository;
    
    @Autowired
    private LigneCommandeFournisseurRepository ligneCommandeFournisseurRepository;
    
    @GetMapping("/all")
    public ResponseEntity<List<Article>> getAllArticles() {
        return ResponseEntity.ok().body(articleRepository.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Article> getArticle(@PathVariable Long id) {
        return articleRepository.findById(id)
            .map(article -> ResponseEntity.ok().body(article))
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/filter/{codeArticle}")
    public ResponseEntity<Article> getArticleByCode(@PathVariable String codeArticle) {
        return articleRepository.findByCodeArticle(codeArticle)
            .map(article -> ResponseEntity.ok().body(article))
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/filter/category/{idCategory}")
    public ResponseEntity<List<Article>> getArticlesByCategory(@PathVariable Long idCategory) {
        List<Article> articles = articleRepository.findByCategoryId(idCategory);
        return ResponseEntity.ok().body(articles);
    }
    
    @GetMapping("/historique/vente/{idArticle}")
    public ResponseEntity<List<LigneVente>> getHistoriqueVentes(@PathVariable Long idArticle) {
        List<LigneVente> historique = ligneVenteRepository.findByArticleId(idArticle);
        return ResponseEntity.ok().body(historique);
    }
    
    @GetMapping("/historique/commandeclient/{idArticle}")
    public ResponseEntity<List<LigneCommandeClient>> getHistoriqueCommandesClient(@PathVariable Long idArticle) {
        List<LigneCommandeClient> historique = ligneCommandeClientRepository.findByArticleId(idArticle);
        return ResponseEntity.ok().body(historique);
    }
    
    @GetMapping("/historique/commandefournisseur/{idArticle}")
    public ResponseEntity<List<LigneCommandeFournisseur>> getHistoriqueCommandesFournisseur(@PathVariable Long idArticle) {
        List<LigneCommandeFournisseur> historique = ligneCommandeFournisseurRepository.findByArticleId(idArticle);
        return ResponseEntity.ok().body(historique);
    }
    
    @PostMapping("/create")
    public ResponseEntity<Article> createArticle(@RequestBody Article article) {
        Article savedArticle = articleRepository.save(article);
        return ResponseEntity.ok().body(savedArticle);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Article> updateArticle(@PathVariable Long id, @RequestBody Article article) {
        if (!articleRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        article.setId(id);
        Article updatedArticle = articleRepository.save(article);
        return ResponseEntity.ok().body(updatedArticle);
    }
    
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteArticle(@PathVariable Long id) {
        try {
            if (!articleRepository.existsById(id)) {
                return ResponseEntity.notFound().build();
            }
            articleRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erreur lors de la suppression: " + e.getMessage());
        }
    }
}