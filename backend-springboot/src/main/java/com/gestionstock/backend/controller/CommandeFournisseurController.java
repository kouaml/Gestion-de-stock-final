package com.gestionstock.backend.controller;

import com.gestionstock.backend.entity.CommandeFournisseur;
import com.gestionstock.backend.entity.LigneCommandeFournisseur;
import com.gestionstock.backend.entity.Fournisseur;
import com.gestionstock.backend.entity.Article;
import com.gestionstock.backend.repository.CommandeFournisseurRepository;
import com.gestionstock.backend.repository.FournisseurRepository;
import com.gestionstock.backend.repository.ArticleRepository;
import com.gestionstock.backend.dto.CommandeFournisseurDto;
import com.gestionstock.backend.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.math.BigDecimal;
import java.util.List;
import java.util.ArrayList;

@RestController
@RequestMapping(Constants.COMMANDE_FOURNISSEUR_ENDPOINT)
@CrossOrigin(origins = "http://localhost:3000")
public class CommandeFournisseurController {
    
    @Autowired
    private CommandeFournisseurRepository commandeFournisseurRepository;
    
    @Autowired
    private FournisseurRepository fournisseurRepository;
    
    @Autowired
    private ArticleRepository articleRepository;
    
    @GetMapping("/all")
    public ResponseEntity<?> getAllCommandesFournisseurs() {
        try {
            List<CommandeFournisseur> commandes = commandeFournisseurRepository.findAll();
            return ResponseEntity.ok().body(commandes);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.ok().body(new ArrayList<>());
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CommandeFournisseur> getCommandeFournisseur(@PathVariable Long id) {
        return commandeFournisseurRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/create")
    public ResponseEntity<?> createCommandeFournisseur(@RequestBody CommandeFournisseurDto dto) {
        try {
            CommandeFournisseur commande = convertirDto(dto);
            CommandeFournisseur commandeSauvee = commandeFournisseurRepository.save(commande);
            return ResponseEntity.ok().body("Commande créée avec succès. ID: " + commandeSauvee.getId());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erreur: " + e.getMessage());
        }
    }
    
    private CommandeFournisseur convertirDto(CommandeFournisseurDto dto) {
        CommandeFournisseur commande = new CommandeFournisseur();
        commande.setCode(dto.getCode());
        commande.setDateCommande(LocalDate.parse(dto.getDateCommande()));
        commande.setEtatCommande(dto.getEtatCommande());
        
        if (dto.getFournisseur() != null && dto.getFournisseur().getId() != null) {
            Fournisseur fournisseur = fournisseurRepository.findById(dto.getFournisseur().getId())
                .orElseThrow(() -> new RuntimeException("Fournisseur non trouvé"));
            commande.setFournisseur(fournisseur);
        }
        
        if (dto.getLigneCommandeFournisseurs() != null) {
            List<LigneCommandeFournisseur> lignes = new ArrayList<>();
            for (CommandeFournisseurDto.LigneCommandeFournisseurDto ligneDto : dto.getLigneCommandeFournisseurs()) {
                LigneCommandeFournisseur ligne = new LigneCommandeFournisseur();
                ligne.setQuantite(ligneDto.getQuantite());
                ligne.setPrixUnitaire(BigDecimal.valueOf(ligneDto.getPrixUnitaire()));
                ligne.setCommandeFournisseur(commande);
                
                if (ligneDto.getArticle() != null && ligneDto.getArticle().getId() != null) {
                    Article article = articleRepository.findById(ligneDto.getArticle().getId())
                        .orElseThrow(() -> new RuntimeException("Article non trouvé"));
                    ligne.setArticle(article);
                }
                
                lignes.add(ligne);
            }
            commande.setLigneCommandeFournisseurs(lignes);
        }
        
        return commande;
    }
    
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteCommandeFournisseur(@PathVariable Long id) {
        commandeFournisseurRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}