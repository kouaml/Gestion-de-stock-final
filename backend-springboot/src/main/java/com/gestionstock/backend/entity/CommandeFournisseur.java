package com.gestionstock.backend.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "commandes_fournisseurs")
public class CommandeFournisseur {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "fournisseur_id")
    private Fournisseur fournisseur;
    
    private String code;
    private LocalDate dateCommande;
    private String etatCommande;
    
    @OneToMany(mappedBy = "commandeFournisseur", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference
    private List<LigneCommandeFournisseur> ligneCommandeFournisseurs;
    
    public CommandeFournisseur() {}
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Fournisseur getFournisseur() { return fournisseur; }
    public void setFournisseur(Fournisseur fournisseur) { this.fournisseur = fournisseur; }
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public LocalDate getDateCommande() { return dateCommande; }
    public void setDateCommande(LocalDate dateCommande) { this.dateCommande = dateCommande; }
    
    public String getEtatCommande() { return etatCommande; }
    public void setEtatCommande(String etatCommande) { this.etatCommande = etatCommande; }
    
    public List<LigneCommandeFournisseur> getLigneCommandeFournisseurs() { return ligneCommandeFournisseurs; }
    public void setLigneCommandeFournisseurs(List<LigneCommandeFournisseur> ligneCommandeFournisseurs) { this.ligneCommandeFournisseurs = ligneCommandeFournisseurs; }
}