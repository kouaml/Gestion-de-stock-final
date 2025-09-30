package com.gestionstock.backend.controller;

import com.gestionstock.backend.entity.CommandeClient;
import com.gestionstock.backend.entity.LigneCommandeClient;
import com.gestionstock.backend.entity.Client;
import com.gestionstock.backend.entity.Article;
import com.gestionstock.backend.repository.CommandeClientRepository;
import com.gestionstock.backend.repository.ClientRepository;
import com.gestionstock.backend.repository.ArticleRepository;
import com.gestionstock.backend.dto.CommandeClientDto;
import com.gestionstock.backend.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.math.BigDecimal;
import java.util.List;
import java.util.ArrayList;

@RestController
@RequestMapping(Constants.COMMANDE_CLIENT_ENDPOINT)
@CrossOrigin(origins = "http://localhost:3000")
public class CommandeClientController {
    
    @Autowired
    private CommandeClientRepository commandeClientRepository;
    
    @Autowired
    private ClientRepository clientRepository;
    
    @Autowired
    private ArticleRepository articleRepository;
    
    @GetMapping("/all")
    public ResponseEntity<?> getAllCommandesClients() {
        try {
            List<CommandeClient> commandes = commandeClientRepository.findAll();
            return ResponseEntity.ok().body(commandes);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.ok().body(new ArrayList<>());
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CommandeClient> getCommandeClient(@PathVariable Long id) {
        return commandeClientRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/create")
    public ResponseEntity<?> createCommandeClient(@RequestBody CommandeClientDto dto) {
        try {
            CommandeClient commande = convertirDto(dto);
            CommandeClient commandeSauvee = commandeClientRepository.save(commande);
            return ResponseEntity.ok().body("Commande créée avec succès. ID: " + commandeSauvee.getId());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erreur: " + e.getMessage());
        }
    }
    
    private CommandeClient convertirDto(CommandeClientDto dto) {
        CommandeClient commande = new CommandeClient();
        commande.setCode(dto.getCode());
        commande.setDateCommande(LocalDate.parse(dto.getDateCommande()));
        commande.setEtatCommande(dto.getEtatCommande());
        
        if (dto.getClient() != null && dto.getClient().getId() != null) {
            Client client = clientRepository.findById(dto.getClient().getId())
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));
            commande.setClient(client);
        }
        
        if (dto.getLigneCommandeClients() != null) {
            List<LigneCommandeClient> lignes = new ArrayList<>();
            for (CommandeClientDto.LigneCommandeClientDto ligneDto : dto.getLigneCommandeClients()) {
                LigneCommandeClient ligne = new LigneCommandeClient();
                ligne.setQuantite(ligneDto.getQuantite());
                ligne.setPrixUnitaire(BigDecimal.valueOf(ligneDto.getPrixUnitaire()));
                ligne.setCommandeClient(commande);
                
                if (ligneDto.getArticle() != null && ligneDto.getArticle().getId() != null) {
                    Article article = articleRepository.findById(ligneDto.getArticle().getId())
                        .orElseThrow(() -> new RuntimeException("Article non trouvé"));
                    ligne.setArticle(article);
                }
                
                lignes.add(ligne);
            }
            commande.setLigneCommandeClients(lignes);
        }
        
        return commande;
    }
    
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteCommandeClient(@PathVariable Long id) {
        commandeClientRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}