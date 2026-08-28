package com.enda.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DemandeEndaTao {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotBlank
    @Column(length = 100)
    private String agenceLaPlusProche;

    @NotBlank
    @Column(length = 10)
    private String resident;

    @NotBlank
    @Column(length = 50)
    private String nationalite;

    // Fichier / chemin / base64 -> pas de limite fixe
    @NotBlank
    @Lob
    @Column(columnDefinition = "TEXT")
    private String pieceAJoindreRecto;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String pieceAJoindreVerso;

    @NotBlank
    @Column(length = 20)
    private String dateEmissionPiece;

    // Client identity number (CIN). Kept separate from cinPersonneContact,
    // which belongs to the optional contact person later in the form.
    @Column(length = 20)
    private String cin;

    @NotBlank
    @Column(length = 100)
    private String nomDeFamille;

    @NotBlank
    @Column(length = 100)
    private String prenom;

    @Column(length = 100)
    private String nomDeJeuneFille;

    @Column(length = 100)
    private String prenomDuPere;

    @NotBlank
    @Column(length = 20)
    private String civilite;

    @NotBlank
    @Column(length = 20)
    private String dateDeNaissance;

    @NotBlank
    @Column(length = 10)
    private String ageEnAnnees;

    @NotBlank
    @Column(length = 100)
    private String lieuDeNaissance;

    @NotBlank
    @Column(length = 10)
    private String genre;

    @NotBlank
    @Column(length = 50)
    private String situationFamiliale;

    @NotBlank
    @Column(length = 100)
    private String categorieSocioProfessionnelle;

    @NotBlank
    @Column(length = 100)
    private String typeHandicap;

    @NotBlank
    @Column(length = 100)
    private String niveauEducation;

    @NotBlank
    @Column(length = 100)
    private String commentConnaitreEnda;

    @Column(length = 20)
    private String dateCreationProjet;

    @NotBlank
    @Column(length = 100)
    private String secteurActivite;

    @NotBlank
    @Column(length = 150)
    private String activite;

    @NotBlank
    @Column(length = 10)
    private String actifActivite;

    @NotBlank
    @Column(length = 100)
    private String fonction;

    @NotBlank
    @Column(length = 150)
    private String nomEmployeur;

    @NotBlank
    @Column(length = 20)
    private String telephoneEmployeur;

    @NotBlank
    @Column(length = 20)
    private String employeDepuis;

    // Texte libre -> TEXT
    @NotBlank
    @Lob
    @Column(columnDefinition = "TEXT")
    private String adresseEmployeur;

    @NotBlank
    @Column(length = 20)
    private String montantRevenu;

    // ===== Téléphone =====

    @NotBlank
    @Column(length = 20)
    private String typeTelephone;

    @NotBlank
    @Column(length = 20)
    private String numeroTelephone;

    @NotBlank
    @Column(length = 10)
    private String actifTelephone;

    // ===== Adresse =====

    @NotBlank
    @Column(length = 50)
    private String natureAdresse;

    @NotBlank
    @Lob
    @Column(columnDefinition = "TEXT")
    private String adresse;

    @NotBlank
    @Column(length = 100)
    private String gouvernorat;

    @NotBlank
    @Column(length = 100)
    private String delegation;

    @NotBlank
    @Column(length = 100)
    private String ville;

    @NotBlank
    @Column(length = 100)
    private String secteur;

    @NotBlank
    @Column(length = 10)
    private String codePostal;

    @NotBlank
    @Column(length = 10)
    private String actifAdresse;

    @Column(length = 150)
    private String email;

    @NotBlank
    @Column(length = 10)
    private String actifEmail;

    @Column(length = 50)
    private String reseauSocial;

    @Column(length = 150)
    private String compteReseauSocial;

    @NotBlank
    @Column(length = 10)
    private String actifReseauSocial;

    @NotBlank
    @Column(length = 10)
    private String repertorieListeSanctions;

    @NotBlank
    @Column(length = 10)
    private String personnePolitiquementExposee;

    @NotBlank
    @Column(length = 150)
    private String beneficiairesEffectifs;

    @NotBlank
    @Column(length = 20)
    private String dateCreationDemande;

    @NotBlank
    @Column(length = 50)
    private String typeDemande;

    @NotBlank
    @Column(length = 100)
    private String categorieProduits;

    @NotBlank
    @Column(length = 100)
    private String produit;

    @NotBlank
    @Column(length = 20)
    private String montantCreditDemandeDT;

    @NotBlank
    @Column(length = 20)
    private String capaciteRemboursementDeclaree;

    @NotBlank
    @Column(length = 10)
    private String dureePretSouhaiteeMois;

    @NotBlank
    @Column(length = 20)
    private String dateRemboursementSouhaitee;

    @NotBlank
    @Column(length = 100)
    private String utilisationPret;

    @NotBlank
    @Lob
    @Column(columnDefinition = "TEXT")
    private String detailUtilisationPret;

    @NotBlank
    @Column(length = 20)
    private String dateDeboursementSouhaitee;

    @NotBlank
    @Column(length = 10)
    private String periodeGraceProposeeMois;

    @NotBlank
    @Column(length = 50)
    private String modeRemboursement;

    @NotBlank
    @Column(length = 50)
    private String frequencePaiement;

    @NotBlank
    @Column(length = 50)
    private String compteBancaire;

    @Column(length = 10)
    private String acceptePrelevementAutomatique;

    @NotBlank
    @Column(length = 50)
    private String carteMobitamweel;

    @NotBlank
    @Column(length = 10)
    private String actifCarte;

    @NotBlank
    @Column(length = 10)
    private String signatureElectronique;

    @NotBlank
    @Column(length = 10)
    private String accepteVisiteChargeClient;

    @NotBlank
    @Column(length = 10)
    private String recuSigne;

    @Column(length = 10)
    private String existenceProjet;

    @Column(length = 50)
    private String typeRelationPersonneContact;

    @Column(length = 100)
    private String nomPersonneContact;

    @NotBlank
    @Column(length = 100)
    private String prenomPersonneContact;

    @Column(length = 20)
    private String cinPersonneContact;

    @NotBlank
    @Column(length = 20)
    private String telephonePersonneContact;

    @NotBlank
    @Lob
    @Column(columnDefinition = "TEXT")
    private String projetImpactSocial;

    @NotBlank
    @Lob
    @Column(columnDefinition = "TEXT")
    private String projetImpactEcologique;

    @Column(length = 10)
    private String pourcentageUtilisationFinanceVerte;

    @NotBlank
    @Column(length = 10)
    private String projetInnovant;

    @NotBlank
    @Column(length = 50)
    private String proprieteLogement;

    @NotBlank
    @Column(length = 50)
    private String periodeInstallationLogement;

    @NotBlank
    @Column(length = 50)
    private String etatLogement;

    @NotBlank
    @Column(length = 10)
    private String nombrePiecesLogement;

    @NotBlank
    @Column(length = 10)
    private String salleDeBainDisponible;

    @NotBlank
    @Column(length = 10)
    private String tailleMenage;

    @NotBlank
    @Column(length = 10)
    private String nombreEnfants;

    @NotBlank
    @Column(length = 10)
    private String nombreEnfantsScolarises;

    @NotBlank
    @Column(length = 100)
    private String typeCouvertureSociale;

    @NotBlank
    @Column(length = 10)
    private String visiteMenageExterne;

    @Column(length = 50)
    private String typeRelationMenage;

    @Column(length = 100)
    private String nomMenage;

    @Column(length = 100)
    private String prenomMenage;

    @Column(length = 20)
    private String telephoneMenage;

    @NotBlank
    @Column(length = 10)
    private String nombreClientsEndaMenage;

    @NotBlank
    @Column(length = 10)
    private String nombreSourcesRevenu;

    @NotBlank
    @Column(length = 20)
    private String totalRevenusMenage;

    @NotBlank
    @Column(length = 20)
    private String totalContributionsMenage;

    @NotBlank
    @Column(length = 20)
    private String depensesMenage;

    @NotBlank
    @Column(length = 20)
    private String depensesScolarite;

    @NotBlank
    @Column(length = 20)
    private String dettesMenage;

    @NotBlank
    @Column(length = 20)
    private String depensesExceptionnelles;

    @NotBlank
    @Column(length = 20)
    private String contributionDepensesFamille;

    @NotBlank
    @Column(length = 20)
    private String autresDepensesImprevues;
}
