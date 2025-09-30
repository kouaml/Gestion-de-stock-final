package com.gestionstock.backend.dto;

import java.util.List;

public class CommandeClientDto {
    private String code;
    private String dateCommande;
    private String etatCommande;
    private ClientDto client;
    private List<LigneCommandeClientDto> ligneCommandeClients;
    
    public CommandeClientDto() {}
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public String getDateCommande() { return dateCommande; }
    public void setDateCommande(String dateCommande) { this.dateCommande = dateCommande; }
    
    public String getEtatCommande() { return etatCommande; }
    public void setEtatCommande(String etatCommande) { this.etatCommande = etatCommande; }
    
    public ClientDto getClient() { return client; }
    public void setClient(ClientDto client) { this.client = client; }
    
    public List<LigneCommandeClientDto> getLigneCommandeClients() { return ligneCommandeClients; }
    public void setLigneCommandeClients(List<LigneCommandeClientDto> ligneCommandeClients) { this.ligneCommandeClients = ligneCommandeClients; }
    
    public static class ClientDto {
        private Long id;
        
        public ClientDto() {}
        
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
    }
    
    public static class LigneCommandeClientDto {
        private ArticleDto article;
        private Integer quantite;
        private Double prixUnitaire;
        
        public LigneCommandeClientDto() {}
        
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