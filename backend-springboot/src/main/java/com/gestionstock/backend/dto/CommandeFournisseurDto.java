package com.gestionstock.backend.dto;

import java.util.List;

public class CommandeFournisseurDto {
    private String code;
    private String dateCommande;
    private String etatCommande;
    private FournisseurDto fournisseur;
    private List<LigneCommandeFournisseurDto> ligneCommandeFournisseurs;
    
    public CommandeFournisseurDto() {}
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public String getDateCommande() { return dateCommande; }
    public void setDateCommande(String dateCommande) { this.dateCommande = dateCommande; }
    
    public String getEtatCommande() { return etatCommande; }
    public void setEtatCommande(String etatCommande) { this.etatCommande = etatCommande; }
    
    public FournisseurDto getFournisseur() { return fournisseur; }
    public void setFournisseur(FournisseurDto fournisseur) { this.fournisseur = fournisseur; }
    
    public List<LigneCommandeFournisseurDto> getLigneCommandeFournisseurs() { return ligneCommandeFournisseurs; }
    public void setLigneCommandeFournisseurs(List<LigneCommandeFournisseurDto> ligneCommandeFournisseurs) { this.ligneCommandeFournisseurs = ligneCommandeFournisseurs; }
    
    public static class FournisseurDto {
        private Long id;
        
        public FournisseurDto() {}
        
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
    }
    
    public static class LigneCommandeFournisseurDto {
        private ArticleDto article;
        private Integer quantite;
        private Double prixUnitaire;
        
        public LigneCommandeFournisseurDto() {}
        
        public ArticleDto getArticle() { return article; }
        public void setArticle(ArticleDto article) { this.article = article; }
        
        public Integer getQuantite() { return quantite; }
        public void setQuantite(Integer quantite) { this.quantite = quantite; }
        
        public Double getPrixUnitaire() { return prixUnitaire; }
        public void setPrixUnitaire(Double prixUnitaire) { this.prixUnitaire = prixUnitaire; }
    }
    
    public static class ArticleDto {
        private Long id;
        
        public ArticleDto() {}
        
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
    }
}