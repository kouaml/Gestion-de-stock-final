package com.gestionstock.backend.config;

import com.gestionstock.backend.entity.Role;
import com.gestionstock.backend.entity.Utilisateur;
import com.gestionstock.backend.entity.Categorie;
import com.gestionstock.backend.entity.Article;
import com.gestionstock.backend.entity.MouvementStock;
import com.gestionstock.backend.repository.RoleRepository;
import com.gestionstock.backend.repository.UtilisateurRepository;
import com.gestionstock.backend.repository.CategorieRepository;
import com.gestionstock.backend.repository.ArticleRepository;
import com.gestionstock.backend.repository.MouvementStockRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private RoleRepository roleRepository;
    
    @Autowired
    private UtilisateurRepository utilisateurRepository;
    
    @Autowired
    private CategorieRepository categorieRepository;
    
    @Autowired
    private ArticleRepository articleRepository;
    
    @Autowired
    private MouvementStockRepository mouvementStockRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        // Créer les rôles seulement s'ils n'existent pas
        Role adminRole = roleRepository.findByRoleName("ADMIN")
            .orElseGet(() -> roleRepository.save(new Role("ADMIN")));
        Role managerRole = roleRepository.findByRoleName("MANAGER")
            .orElseGet(() -> roleRepository.save(new Role("MANAGER")));
        Role userRole = roleRepository.findByRoleName("USER")
            .orElseGet(() -> roleRepository.save(new Role("USER")));
        
        // Créer les utilisateurs seulement s'ils n'existent pas
        if (!utilisateurRepository.findByEmail("admin@gestionstock.com").isPresent()) {
            Utilisateur admin = new Utilisateur();
            admin.setNom("Admin");
            admin.setPrenom("Système");
            admin.setEmail("admin@gestionstock.com");
            admin.setMotDePasse(passwordEncoder.encode("admin123"));
            admin.setNumTel("06 12 34 56 78");
            admin.setRoles(Set.of(adminRole));
            utilisateurRepository.save(admin);
        }
        
        if (!utilisateurRepository.findByEmail("manager@gestionstock.com").isPresent()) {
            Utilisateur manager = new Utilisateur();
            manager.setNom("Martin");
            manager.setPrenom("Marie");
            manager.setEmail("manager@gestionstock.com");
            manager.setMotDePasse(passwordEncoder.encode("manager123"));
            manager.setNumTel("06 11 22 33 44");
            manager.setRoles(Set.of(managerRole));
            utilisateurRepository.save(manager);
        }
        
        if (!utilisateurRepository.findByEmail("user@gestionstock.com").isPresent()) {
            Utilisateur user = new Utilisateur();
            user.setNom("Dupont");
            user.setPrenom("Jean");
            user.setEmail("user@gestionstock.com");
            user.setMotDePasse(passwordEncoder.encode("user123"));
            user.setNumTel("06 98 76 54 32");
            user.setRoles(Set.of(userRole));
            utilisateurRepository.save(user);
        }
        
        // Créer les catégories
        Categorie electronique = new Categorie();
        electronique.setDesignation("Électronique");
        electronique.setCodeCategory("ELEC001");
        electronique.setDescription("Appareils électroniques et accessoires");
        
        Categorie informatique = new Categorie();
        informatique.setDesignation("Informatique");
        informatique.setCodeCategory("INFO001");
        informatique.setDescription("Matériel informatique et logiciels");
        
        Categorie mobilier = new Categorie();
        mobilier.setDesignation("Mobilier");
        mobilier.setCodeCategory("MOBI001");
        mobilier.setDescription("Meubles et équipements de bureau");
        
        if (categorieRepository.count() == 0) {
            categorieRepository.saveAll(Arrays.asList(electronique, informatique, mobilier));
        }
        
        // Image par défaut en Base64 (icône de produit générique)
        String defaultImageBase64 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0zMCA0MEg3MFY2MEgzMFY0MFoiIGZpbGw9IiM5Q0ExQTYiLz4KPHA+dGggZD0iTTQwIDMwSDYwVjcwSDQwVjMwWiIgZmlsbD0iIzlDQTFBNiIvPgo8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIxNSIgZmlsbD0iIzAzN0JGRSIvPgo8L3N2Zz4K";
        
        // Créer les articles seulement s'ils n'existent pas
        if (articleRepository.count() == 0) {
            Article laptop = new Article();
            laptop.setDesignation("Ordinateur portable HP");
            laptop.setCodeArticle("HP-LAP-001");
            laptop.setPrixUnitaireHt(new BigDecimal("599.99"));
            laptop.setTauxTva(new BigDecimal("20"));
            laptop.setPrixUnitaireTtc(new BigDecimal("719.99"));
            laptop.setQuantite(15);
            laptop.setCategory(informatique);
            // laptop.setPhoto(defaultImageBase64); // Pas d'image par défaut pour tester le fallback
            
            Article smartphone = new Article();
            smartphone.setDesignation("Smartphone Samsung Galaxy");
            smartphone.setCodeArticle("SAM-GAL-001");
            smartphone.setPrixUnitaireHt(new BigDecimal("399.99"));
            smartphone.setTauxTva(new BigDecimal("20"));
            smartphone.setPrixUnitaireTtc(new BigDecimal("479.99"));
            smartphone.setQuantite(8);
            smartphone.setCategory(electronique);
            // smartphone.setPhoto(defaultImageBase64); // Pas d'image par défaut pour tester le fallback
            
            Article bureau = new Article();
            bureau.setDesignation("Bureau en bois");
            bureau.setCodeArticle("BUR-BOI-001");
            bureau.setPrixUnitaireHt(new BigDecimal("249.99"));
            bureau.setTauxTva(new BigDecimal("20"));
            bureau.setPrixUnitaireTtc(new BigDecimal("299.99"));
            bureau.setQuantite(5);
            bureau.setCategory(mobilier);
            // bureau.setPhoto(defaultImageBase64); // Pas d'image par défaut pour tester le fallback
            
            // Ajouter plus d'articles pour la démonstration
            Article souris = new Article();
            souris.setDesignation("Souris optique sans fil");
            souris.setCodeArticle("SOU-OPT-001");
            souris.setPrixUnitaireHt(new BigDecimal("19.99"));
            souris.setTauxTva(new BigDecimal("20"));
            souris.setPrixUnitaireTtc(new BigDecimal("23.99"));
            souris.setQuantite(25);
            souris.setCategory(informatique);
            // souris.setPhoto(defaultImageBase64); // Pas d'image par défaut pour tester le fallback
            
            Article clavier = new Article();
            clavier.setDesignation("Clavier mécanique RGB");
            clavier.setCodeArticle("CLA-MEC-001");
            clavier.setPrixUnitaireHt(new BigDecimal("79.99"));
            clavier.setTauxTva(new BigDecimal("20"));
            clavier.setPrixUnitaireTtc(new BigDecimal("95.99"));
            clavier.setQuantite(12);
            clavier.setCategory(informatique);
            // clavier.setPhoto(defaultImageBase64); // Pas d'image par défaut pour tester le fallback
            
            Article chaise = new Article();
            chaise.setDesignation("Chaise de bureau ergonomique");
            chaise.setCodeArticle("CHA-ERG-001");
            chaise.setPrixUnitaireHt(new BigDecimal("149.99"));
            chaise.setTauxTva(new BigDecimal("20"));
            chaise.setPrixUnitaireTtc(new BigDecimal("179.99"));
            chaise.setQuantite(7);
            chaise.setCategory(mobilier);
            // chaise.setPhoto(defaultImageBase64); // Pas d'image par défaut pour tester le fallback
            
            articleRepository.saveAll(Arrays.asList(laptop, smartphone, bureau, souris, clavier, chaise));
            
            // Créer des mouvements de stock de démonstration
            creerMouvementsDemo(laptop, smartphone, bureau);
        }
    }
    
    private void creerMouvementsDemo(Article laptop, Article smartphone, Article bureau) {
        if (mouvementStockRepository.count() == 0) {
            // Mouvements pour laptop
            MouvementStock mvt1 = new MouvementStock();
            mvt1.setArticle(laptop);
            mvt1.setQuantite(20);
            mvt1.setTypeMouvement("ENTREE");
            mvt1.setSourceMouvement("COMMANDE_FOURNISSEUR");
            mvt1.setDateMouvement(LocalDateTime.now().minusDays(10));
            
            MouvementStock mvt2 = new MouvementStock();
            mvt2.setArticle(laptop);
            mvt2.setQuantite(5);
            mvt2.setTypeMouvement("SORTIE");
            mvt2.setSourceMouvement("COMMANDE_CLIENT");
            mvt2.setDateMouvement(LocalDateTime.now().minusDays(5));
            
            // Mouvements pour smartphone
            MouvementStock mvt3 = new MouvementStock();
            mvt3.setArticle(smartphone);
            mvt3.setQuantite(15);
            mvt3.setTypeMouvement("ENTREE");
            mvt3.setSourceMouvement("COMMANDE_FOURNISSEUR");
            mvt3.setDateMouvement(LocalDateTime.now().minusDays(8));
            
            MouvementStock mvt4 = new MouvementStock();
            mvt4.setArticle(smartphone);
            mvt4.setQuantite(7);
            mvt4.setTypeMouvement("SORTIE");
            mvt4.setSourceMouvement("VENTE");
            mvt4.setDateMouvement(LocalDateTime.now().minusDays(3));
            
            // Correction de stock pour bureau
            MouvementStock mvt5 = new MouvementStock();
            mvt5.setArticle(bureau);
            mvt5.setQuantite(2);
            mvt5.setTypeMouvement("CORRECTION_POS");
            mvt5.setDateMouvement(LocalDateTime.now().minusDays(1));
            
            mouvementStockRepository.saveAll(Arrays.asList(mvt1, mvt2, mvt3, mvt4, mvt5));
        }
    }
}