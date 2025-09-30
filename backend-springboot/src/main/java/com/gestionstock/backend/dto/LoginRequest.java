package com.gestionstock.backend.dto;

public class LoginRequest {
    private String login;
    private String password;
    private String motDePasse; // Pour compatibilité avec le frontend
    
    public LoginRequest() {}
    
    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public String getMotDePasse() { return motDePasse; }
    public void setMotDePasse(String motDePasse) { this.motDePasse = motDePasse; }
}