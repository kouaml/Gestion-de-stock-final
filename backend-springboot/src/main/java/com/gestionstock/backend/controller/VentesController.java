package com.gestionstock.backend.controller;

import com.gestionstock.backend.dto.VentesDto;
import com.gestionstock.backend.service.VentesService;
import com.gestionstock.backend.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(Constants.VENTES_ENDPOINT)
@CrossOrigin(origins = "http://localhost:3000")
public class VentesController {

    @Autowired
    private VentesService ventesService;

    @PostMapping("/create")
    public ResponseEntity<VentesDto> create(@RequestBody VentesDto ventesDto) {
        try {
            VentesDto savedVente = ventesService.save(ventesDto);
            return ResponseEntity.ok(savedVente);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{idVente}")
    public ResponseEntity<VentesDto> findById(@PathVariable Long idVente) {
        try {
            VentesDto vente = ventesService.findById(idVente);
            return ResponseEntity.ok(vente);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/code/{codeVente}")
    public ResponseEntity<VentesDto> findByCode(@PathVariable String codeVente) {
        try {
            VentesDto vente = ventesService.findByCode(codeVente);
            return ResponseEntity.ok(vente);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/all")
    public ResponseEntity<List<VentesDto>> findAll() {
        try {
            List<VentesDto> ventes = ventesService.findAll();
            return ResponseEntity.ok(ventes);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/delete/{idVente}")
    public ResponseEntity<Void> delete(@PathVariable Long idVente) {
        try {
            ventesService.delete(idVente);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}

