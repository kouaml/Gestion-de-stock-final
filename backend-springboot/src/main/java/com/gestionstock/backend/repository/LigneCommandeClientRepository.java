package com.gestionstock.backend.repository;

import com.gestionstock.backend.entity.LigneCommandeClient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LigneCommandeClientRepository extends JpaRepository<LigneCommandeClient, Long> {
    
    List<LigneCommandeClient> findByArticleId(Long articleId);
    
    List<LigneCommandeClient> findByCommandeClientId(Long commandeId);
}