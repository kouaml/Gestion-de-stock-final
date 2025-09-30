package com.gestionstock.backend.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonBackReference;
import java.math.BigDecimal;

@Entity
@Table(name = "ligne_commande_fournisseurs")
public class LigneCommandeFournisseur {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "commande_fournisseur_id")
    @JsonBackReference
    private CommandeFournisseur commandeFournisseur;
    
    @ManyToOne
    @JoinColumn(name = "article_id")
    private Article article;
    
    private Integer quantite;
    private BigDecimal prixUnitaire;
    
    public LigneCommandeFournisseur() {}
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public CommandeFournisseur getCommandeFournisseur() { return commandeFournisseur; }
    public void setCommandeFournisseur(CommandeFournisseur commandeFournisseur) { this.commandeFournisseur = commandeFournisseur; }
    
    public Article getArticle() { return article; }
    public void setArticle(Article article) { this.article = article; }
    
    public Integer getQuantite() { return quantite; }
    public void setQuantite(Integer quantite) { this.quantite = quantite; }
    
    public BigDecimal getPrixUnitaire() { return prixUnitaire; }
    public void setPrixUnitaire(BigDecimal prixUnitaire) { this.prixUnitaire = prixUnitaire; }
}