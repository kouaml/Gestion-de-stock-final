package com.gestionstock.backend.dto;

import java.time.Instant;
import java.util.List;

public class VentesDto {
    
    private Long id;
    private String code;
    private Instant dateVente;
    private String commentaire;
    private Long idEntreprise;
    private List<LigneVenteDto> ligneVentes;

    // Constructeurs
    public VentesDto() {}

    public VentesDto(Long id, String code, Instant dateVente, String commentaire, Long idEntreprise) {
        this.id = id;
        this.code = code;
        this.dateVente = dateVente;
        this.commentaire = commentaire;
        this.idEntreprise = idEntreprise;
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public Instant getDateVente() {
        return dateVente;
    }

    public void setDateVente(Instant dateVente) {
        this.dateVente = dateVente;
    }

    public String getCommentaire() {
        return commentaire;
    }

    public void setCommentaire(String commentaire) {
        this.commentaire = commentaire;
    }

    public Long getIdEntreprise() {
        return idEntreprise;
    }

    public void setIdEntreprise(Long idEntreprise) {
        this.idEntreprise = idEntreprise;
    }

    public List<LigneVenteDto> getLigneVentes() {
        return ligneVentes;
    }

    public void setLigneVentes(List<LigneVenteDto> ligneVentes) {
        this.ligneVentes = ligneVentes;
    }
}

