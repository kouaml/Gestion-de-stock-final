package com.gestionstock.backend.repository;

import com.gestionstock.backend.entity.LigneCommandeFournisseur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LigneCommandeFournisseurRepository extends JpaRepository<LigneCommandeFournisseur, Long> {
    
    List<LigneCommandeFournisseur> findByArticleId(Long articleId);
    
    List<LigneCommandeFournisseur> findByCommandeFournisseurId(Long commandeId);
}