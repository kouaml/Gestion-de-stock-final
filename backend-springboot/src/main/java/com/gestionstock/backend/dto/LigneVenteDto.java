package com.gestionstock.backend.dto;

import java.math.BigDecimal;

public class LigneVenteDto {
    
    private Long id;
    private Long venteId;
    private Long articleId;
    private String articleDesignation;
    private BigDecimal quantite;
    private BigDecimal prixUnitaire;
    private Long idEntreprise;

    // Constructeurs
    public LigneVenteDto() {}

    public LigneVenteDto(Long id, Long venteId, Long articleId, BigDecimal quantite, BigDecimal prixUnitaire, Long idEntreprise) {
        this.id = id;
        this.venteId = venteId;
        this.articleId = articleId;
        this.quantite = quantite;
        this.prixUnitaire = prixUnitaire;
        this.idEntreprise = idEntreprise;
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getVenteId() {
        return venteId;
    }

    public void setVenteId(Long venteId) {
        this.venteId = venteId;
    }

    public Long getArticleId() {
        return articleId;
    }

    public void setArticleId(Long articleId) {
        this.articleId = articleId;
    }

    public String getArticleDesignation() {
        return articleDesignation;
    }

    public void setArticleDesignation(String articleDesignation) {
        this.articleDesignation = articleDesignation;
    }

    public BigDecimal getQuantite() {
        return quantite;
    }

    public void setQuantite(BigDecimal quantite) {
        this.quantite = quantite;
    }

    public BigDecimal getPrixUnitaire() {
        return prixUnitaire;
    }

    public void setPrixUnitaire(BigDecimal prixUnitaire) {
        this.prixUnitaire = prixUnitaire;
    }

    public Long getIdEntreprise() {
        return idEntreprise;
    }

    public void setIdEntreprise(Long idEntreprise) {
        this.idEntreprise = idEntreprise;
    }
}

