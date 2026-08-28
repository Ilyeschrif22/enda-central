import { useEffect, useRef, useState, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import './lead-profile-view.css';

import { API_BASE } from "../../config";
import { apiFetch } from "../../api/apiClient";

const booleanLabel = (value) => {
    if (value === true) return "Oui";
    if (value === false) return "Non";
    return null;
};

const displayValue = (value) => (value !== null && value !== undefined && value !== "" ? value : "—");

const initials = (name) =>
    (name ?? "")
        .split(" ")
        .filter(Boolean)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "?";

const calculateAge = (dateNaissance) => {
    if (!dateNaissance) return null;
    const birth = new Date(dateNaissance);
    if (Number.isNaN(birth.getTime())) return null;

    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    return age;
};

const ArrowLeftIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
);
const PencilIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
);
const PhoneIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.732 1.55l-.465.354a1 1 0 0 0-.31 1.225 12 12 0 0 0 6.34 6.34" /></svg>
);
const MapPinIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
);
const BriefcaseIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" /></svg>
);
const WalletIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></svg>
);
const CalendarIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></svg>
);
const IdCardIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 10h2" /><path d="M16 14h2" /><path d="M6.17 15a3 3 0 0 1 5.66 0" /><circle cx="9" cy="11" r="2" /><rect width="20" height="14" x="2" y="5" rx="2" /></svg>
);
const ShieldIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C15.5 3.8 18 5 20 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg>
);

const UsersIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
);

const HomeIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></svg>
);

const HistoryIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 2.6-6.3" />
        <path d="M3 5v5h5" />
        <path d="M12 7v5l3 3" />
    </svg>
);
const CloseIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
);

const InfoRow = ({ icon: Icon, label, value }) => {
    const isImage = typeof value === "string" && value.startsWith("data:image");
    return (
        <div className="info-row">
            <div className="info-row-icon"><Icon /></div>
            <div className="info-row-text">
                <span className="info-row-label">{label}</span>
                {isImage ? (
                    <img className="info-row-image" src={value} alt={label} />
                ) : (
                    <span className="info-row-value">{displayValue(value)}</span>
                )}
            </div>
        </div>
    );
};

const Badge = ({ children, tone }) => (
    <span className={`badge ${tone ? `badge-${tone}` : ""}`}>{children}</span>
);

const JoignableBadge = ({ value }) => {
    if (value === null || value === undefined) return <Badge>—</Badge>;
    return <Badge tone={value ? "green" : "red"}>{value ? "Joignable" : "Non joignable"}</Badge>;
};

const AgeEligibiliteBadge = ({ dateNaissance }) => {
    const age = calculateAge(dateNaissance);
    if (age === null) return null;
    if (age >= 18 && age <= 65) return null;

    const raison = age < 18 ? "< 18" : "> 65";

    return <Badge tone="red">Non éligible {raison}</Badge>;
};

const TYPE_DEMANDE_LABELS = {
    PREMIER_PRET: "Nouveau client",
    RENOUVELLEMENT: "Ancien client",
    REINTEGRATION: "Ancien client",
};

const TypeDemandeBadge = ({ typeDemande }) => {
    const label = TYPE_DEMANDE_LABELS[typeDemande];
    if (!label) return null;
    return <Badge tone="purple">{label}</Badge>;
};

const InteresseBadge = ({ value }) => {
    if (value === null || value === undefined) return <Badge tone="blue">—</Badge>;
    return <Badge tone="blue">{value ? "Intéressé" : "Non intéressé"}</Badge>;
};

const CANAL_LABELS = {
    FACEBOOK: "Facebook",
    WHATSAPP: "WhatsApp",
    WEB: "Web",
    TELEPHONE: "Téléphone",
    AGENCE: "Agence",
};

const CanalBadge = ({ canal }) => {
    if (!canal) return null;
    return <Badge tone="green">{CANAL_LABELS[canal] || canal}</Badge>;
};

const DemandeCard = ({ demande, onSelect }) => (
    <button type="button" className="demande-card" onClick={() => onSelect?.(demande)}>
        <div className="demande-card-top">
            <span className="demande-card-date">{displayValue(demande.dateSaisie)}</span>
            <CanalBadge canal={demande.canal} />
        </div>
        <div className="demande-card-body">
            <span className="demande-card-activite">{displayValue(demande.activite)}</span>
            <span className="demande-card-agence">{displayValue(demande.agence)}</span>
        </div>
        <div className="demande-card-bottom">
            <span className="demande-card-montant">{displayValue(demande.montant)} TD</span>
            {demande.statutProjet && <Badge>{demande.statutProjet}</Badge>}
        </div>
    </button>
);

const formatCommentDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const CommentsSection = ({ demandeId, currentUser }) => {
    const [commentaires, setCommentaires] = useState([]);
    const [loading, setLoading] = useState(true);
    const [nouveauCommentaire, setNouveauCommentaire] = useState("");
    const [envoiEnCours, setEnvoiEnCours] = useState(false);
    const [error, setError] = useState(null);

    const chargerCommentaires = useCallback(() => {
        if (!demandeId) return;
        setLoading(true);
        apiFetch(`${API_BASE}/demandes/${demandeId}/commentaires`)
            .then((res) => {
                if (!res.ok) throw new Error(`Echec (${res.status})`);
                return res.json();
            })
            .then(setCommentaires)
            .catch((err) => {
                console.error("Impossible de charger les commentaires:", err);
            })
            .finally(() => setLoading(false));
    }, [demandeId]);

    useEffect(() => {
        chargerCommentaires();
    }, [chargerCommentaires]);

    const handleAjouterCommentaire = async () => {
        const texte = nouveauCommentaire.trim();
        if (!texte || !demandeId) return;

        setEnvoiEnCours(true);
        setError(null);

        const auteurUsername = currentUser?.preferred_username || currentUser?.sub || "";
        const auteurNom =
            `${currentUser?.given_name || ""} ${currentUser?.family_name || ""}`.trim() ||
            currentUser?.preferred_username ||
            "Utilisateur";

        try {
            const res = await apiFetch(`${API_BASE}/demandes/${demandeId}/commentaires`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ texte, auteurUsername, auteurNom }),
            });

            if (!res.ok) throw new Error(`Echec (${res.status})`);

            const created = await res.json();
            setCommentaires((prev) => [...prev, created]);
            setNouveauCommentaire("");
        } catch (err) {
            console.error(err);
            setError("Impossible d'ajouter le commentaire.");
        } finally {
            setEnvoiEnCours(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            handleAjouterCommentaire();
        }
    };

    return (
        <div className="lead-profile-card lead-profile-comments">
            <h3>Commentaires</h3>

            {error && <p className="comment-error">{error}</p>}

            <div className="comment-list">
                {loading ? (
                    <p className="comment-empty">Chargement...</p>
                ) : commentaires.length === 0 ? (
                    <p className="comment-empty">Aucun commentaire pour l'instant.</p>
                ) : (
                    commentaires.map((c) => (
                        <div key={c.id} className="comment-item">
                            <div className="comment-item-header">
                                <span className="comment-author">{c.auteurNom || c.auteurUsername}</span>
                                <span className="comment-date">{formatCommentDate(c.dateCreation)}</span>
                            </div>
                            <p className="comment-text">{c.texte}</p>
                        </div>
                    ))
                )}
            </div>

            <div className="comment-form">
                <textarea
                    value={nouveauCommentaire}
                    onChange={(e) => setNouveauCommentaire(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ajouter un commentaire pour clarifier cette demande..."
                    rows={3}
                    maxLength={1000}
                />
                <div className="comment-form-footer">
                    <span className="comment-char-count">{nouveauCommentaire.length}/1000</span>
                    <button
                        type="button"
                        className="btn btn-primary"
                        disabled={!nouveauCommentaire.trim() || envoiEnCours}
                        onClick={handleAjouterCommentaire}
                    >
                        {envoiEnCours ? "Envoi..." : "Publier"}
                    </button>
                </div>
            </div>
        </div>
    );
};

const AUDIT_ACTION_LABELS = {
    CREATION: "Création de la demande",
    MODIFICATION: "Modification",
    SUPPRESSION: "Suppression de la demande",
};

const AUDIT_ACTION_TONES = {
    CREATION: "green",
    MODIFICATION: "blue",
    SUPPRESSION: "red",
};

const AuditTimelineModal = ({ open, demandeId, onClose }) => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!open || !demandeId) return;

        setLoading(true);
        setError(null);

        apiFetch(`${API_BASE}/demandes/${demandeId}/audit`)
            .then((res) => {
                if (!res.ok) throw new Error(`Echec (${res.status})`);
                return res.json();
            })
            .then(setEntries)
            .catch((err) => {
                console.error("Impossible de charger l'historique:", err);
                setError("Impossible de charger l'historique de cette demande.");
            })
            .finally(() => setLoading(false));
    }, [open, demandeId]);

    if (!open) return null;

    return (
        <div className="audit-overlay" onClick={onClose}>
            <div className="audit-modal" onClick={(e) => e.stopPropagation()}>
                <div className="audit-modal-header">
                    <h3><HistoryIcon /> Historique de la demande</h3>
                    <button type="button" className="audit-modal-close" onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>

                <div className="audit-modal-body">
                    {loading ? (
                        <p className="comment-empty">Chargement...</p>
                    ) : error ? (
                        <p className="comment-error">{error}</p>
                    ) : entries.length === 0 ? (
                        <p className="comment-empty">Aucun historique disponible.</p>
                    ) : (
                        <div className="audit-timeline">
                            {entries.map((entry) => (
                                <div key={entry.id} className="audit-timeline-item">
                                    <div className={`audit-timeline-dot audit-dot-${AUDIT_ACTION_TONES[entry.action] || "default"}`} />
                                    <div className="audit-timeline-content">
                                        <div className="audit-timeline-top">
                                            <Badge tone={AUDIT_ACTION_TONES[entry.action]}>
                                                {AUDIT_ACTION_LABELS[entry.action] || entry.action}
                                            </Badge>
                                            <span className="audit-timeline-date">{formatCommentDate(entry.dateAction)}</span>
                                        </div>
                                        <p className="audit-timeline-author">
                                            {entry.auteurNom || entry.auteurUsername}
                                        </p>
                                        {entry.action === "MODIFICATION" && entry.champ && (
                                            <p className="audit-timeline-detail">
                                                <strong>{entry.champ}</strong> : {entry.ancienneValeur} → {entry.nouvelleValeur}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const ENDA_TAO_SECTIONS = [
    {
        title: "Informations générales",
        fields: [
            { key: "dateCreationDemande", label: "Date de création de la demande", icon: CalendarIcon },
            { key: "typeDemande", label: "Type de demande", icon: BriefcaseIcon },
            { key: "categorieProduits", label: "Catégorie de produits", icon: BriefcaseIcon },
            { key: "produit", label: "Produit", icon: BriefcaseIcon },
            { key: "agenceLaPlusProche", label: "Agence la plus proche", icon: MapPinIcon },
        ],
    },
    {
        title: "Identité",
        fields: [
            { key: "civilite", label: "Civilité", icon: IdCardIcon },
            { key: "nomDeFamille", label: "Nom de famille", icon: IdCardIcon },
            { key: "prenom", label: "Prénom", icon: IdCardIcon },
            { key: "nomDeJeuneFille", label: "Nom de jeune fille", icon: IdCardIcon },
            { key: "prenomDuPere", label: "Prénom du père", icon: IdCardIcon },
            { key: "dateDeNaissance", label: "Date de naissance", icon: CalendarIcon },
            { key: "ageEnAnnees", label: "Âge (en années)", icon: CalendarIcon },
            { key: "lieuDeNaissance", label: "Lieu de naissance", icon: MapPinIcon },
            { key: "genre", label: "Genre", icon: IdCardIcon },
            { key: "nationalite", label: "Nationalité", icon: IdCardIcon },
            { key: "resident", label: "Résident", icon: IdCardIcon },
            { key: "situationFamiliale", label: "Situation familiale", icon: IdCardIcon },
            { key: "categorieSocioProfessionnelle", label: "Catégorie socio-professionnelle", icon: BriefcaseIcon },
            { key: "typeHandicap", label: "Type de handicap", icon: IdCardIcon },
            { key: "niveauEducation", label: "Niveau d'éducation", icon: IdCardIcon },
            { key: "commentConnaitreEnda", label: "Comment connaissez-vous Enda ?", icon: IdCardIcon },
        ],
    },
{
        title: "Pièce d'identité",
        fields: [
            { key: "cin", label: "CIN", icon: IdCardIcon },
            { key: "dateEmissionPiece", label: "Date d'émission de la pièce", icon: CalendarIcon },
            { key: "pieceAJoindreRecto", label: "Pièce à joindre (recto)", icon: IdCardIcon },
            { key: "pieceAJoindreVerso", label: "Pièce à joindre (verso)", icon: IdCardIcon },
        ],
    },
    {
        title: "Contact & Adresse",
        fields: [
            { key: "typeTelephone", label: "Type de téléphone", icon: PhoneIcon },
            { key: "numeroTelephone", label: "Numéro de téléphone", icon: PhoneIcon },
            { key: "actifTelephone", label: "Téléphone actif", icon: PhoneIcon },
            { key: "email", label: "Email", icon: IdCardIcon },
            { key: "actifEmail", label: "Email actif", icon: IdCardIcon },
            { key: "natureAdresse", label: "Nature de l'adresse", icon: MapPinIcon },
            { key: "adresse", label: "Adresse", icon: MapPinIcon },
            { key: "gouvernorat", label: "Gouvernorat", icon: MapPinIcon },
            { key: "delegation", label: "Délégation", icon: MapPinIcon },
            { key: "ville", label: "Ville", icon: MapPinIcon },
            { key: "secteur", label: "Secteur", icon: MapPinIcon },
            { key: "codePostal", label: "Code postal", icon: MapPinIcon },
            { key: "actifAdresse", label: "Adresse active", icon: MapPinIcon },
            { key: "reseauSocial", label: "Réseau social", icon: IdCardIcon },
            { key: "compteReseauSocial", label: "Compte réseau social", icon: IdCardIcon },
            { key: "actifReseauSocial", label: "Réseau social actif", icon: IdCardIcon },
        ],
    },
    {
        title: "Activité & Emploi",
        fields: [
            { key: "dateCreationProjet", label: "Date de création du projet", icon: CalendarIcon },
            { key: "secteurActivite", label: "Secteur d'activité", icon: BriefcaseIcon },
            { key: "activite", label: "Activité", icon: BriefcaseIcon },
            { key: "actifActivite", label: "Activité active", icon: BriefcaseIcon },
            { key: "fonction", label: "Fonction", icon: BriefcaseIcon },
            { key: "nomEmployeur", label: "Nom de l'employeur", icon: BriefcaseIcon },
            { key: "telephoneEmployeur", label: "Téléphone de l'employeur", icon: PhoneIcon },
            { key: "employeDepuis", label: "Employé depuis", icon: CalendarIcon },
            { key: "adresseEmployeur", label: "Adresse de l'employeur", icon: MapPinIcon },
            { key: "montantRevenu", label: "Montant du revenu", icon: WalletIcon },
        ],
    },
{
        title: "Prêt demandé",
        fields: [
            { key: "montantCreditDemandeDT", label: "Montant de crédit demandé (DT)", icon: WalletIcon },
            { key: "capaciteRemboursementDeclaree", label: "Capacité de remboursement déclarée", icon: WalletIcon },
            { key: "dureePretSouhaiteeMois", label: "Durée du prêt souhaitée (mois)", icon: CalendarIcon },
            { key: "dateRemboursementSouhaitee", label: "Date de remboursement souhaitée", icon: CalendarIcon },
            { key: "utilisationPret", label: "Utilisation du prêt", icon: WalletIcon },
            { key: "detailUtilisationPret", label: "Détail de l'utilisation du prêt", icon: WalletIcon },
            { key: "dateDeboursementSouhaitee", label: "Date de décaissement souhaitée", icon: CalendarIcon },
            { key: "periodeGraceProposeeMois", label: "Période de grâce proposée (mois)", icon: CalendarIcon },
            { key: "modeRemboursement", label: "Mode de remboursement", icon: WalletIcon },
            { key: "frequencePaiement", label: "Fréquence de paiement", icon: CalendarIcon },
            { key: "compteBancaire", label: "Compte bancaire", icon: WalletIcon },
            { key: "acceptePrelevementAutomatique", label: "Prélèvement automatique accepté", icon: WalletIcon },
            { key: "carteMobitamweel", label: "Carte Mobitamweel", icon: WalletIcon },
            { key: "actifCarte", label: "Carte active", icon: WalletIcon },
            { key: "signatureElectronique", label: "Signature électronique", icon: IdCardIcon },
            { key: "accepteVisiteChargeClient", label: "Visite à charge du client acceptée", icon: IdCardIcon },
            { key: "recuSigne", label: "Reçu signé", icon: IdCardIcon },
        ],
    },
    {
        title: "Conformité & Projet",
        fields: [
            { key: "repertorieListeSanctions", label: "Répertorié dans une liste de sanctions", icon: ShieldIcon },
            { key: "personnePolitiquementExposee", label: "Personne politiquement exposée", icon: ShieldIcon },
            { key: "beneficiairesEffectifs", label: "Bénéficiaires effectifs", icon: ShieldIcon },
            { key: "existenceProjet", label: "Existence du projet", icon: BriefcaseIcon },
            { key: "projetInnovant", label: "Projet innovant", icon: BriefcaseIcon },
            { key: "pourcentageUtilisationFinanceVerte", label: "Utilisation de la finance verte (%)", icon: WalletIcon },
            { key: "projetImpactSocial", label: "Impact social du projet", icon: BriefcaseIcon },
            { key: "projetImpactEcologique", label: "Impact écologique du projet", icon: BriefcaseIcon },
        ],
    },
{
        title: "Personne de contact",
        fields: [
            { key: "typeRelationPersonneContact", label: "Type de relation", icon: UsersIcon },
            { key: "nomPersonneContact", label: "Nom", icon: UsersIcon },
            { key: "prenomPersonneContact", label: "Prénom", icon: UsersIcon },
            { key: "cinPersonneContact", label: "CIN", icon: IdCardIcon },
            { key: "telephonePersonneContact", label: "Téléphone", icon: PhoneIcon },
        ],
    },
    {
        title: "Logement",
        fields: [
            { key: "proprieteLogement", label: "Propriété du logement", icon: HomeIcon },
            { key: "periodeInstallationLogement", label: "Période d'installation au logement", icon: HomeIcon },
            { key: "etatLogement", label: "État du logement", icon: HomeIcon },
            { key: "nombrePiecesLogement", label: "Nombre de pièces", icon: HomeIcon },
            { key: "salleDeBainDisponible", label: "Salle de bain disponible", icon: HomeIcon },
            { key: "tailleMenage", label: "Taille du ménage", icon: UsersIcon },
            { key: "nombreEnfants", label: "Nombre d'enfants", icon: UsersIcon },
            { key: "nombreEnfantsScolarises", label: "Nombre d'enfants scolarisés", icon: UsersIcon },
            { key: "typeCouvertureSociale", label: "Type de couverture sociale", icon: ShieldIcon },
            { key: "visiteMenageExterne", label: "Visite du ménage externe", icon: HomeIcon },
            { key: "typeRelationMenage", label: "Type de relation (ménage)", icon: UsersIcon },
            { key: "nomMenage", label: "Nom (ménage)", icon: UsersIcon },
            { key: "prenomMenage", label: "Prénom (ménage)", icon: UsersIcon },
            { key: "telephoneMenage", label: "Téléphone (ménage)", icon: PhoneIcon },
        ],
    },
    {
        title: "Finances du ménage",
        fields: [
            { key: "nombreClientsEndaMenage", label: "Nombre de clients Enda (ménage)", icon: UsersIcon },
            { key: "nombreSourcesRevenu", label: "Nombre de sources de revenu", icon: WalletIcon },
            { key: "totalRevenusMenage", label: "Total des revenus du ménage", icon: WalletIcon },
            { key: "totalContributionsMenage", label: "Total des contributions du ménage", icon: WalletIcon },
            { key: "depensesMenage", label: "Dépenses du ménage", icon: WalletIcon },
            { key: "depensesScolarite", label: "Dépenses de scolarité", icon: WalletIcon },
            { key: "dettesMenage", label: "Dettes du ménage", icon: WalletIcon },
            { key: "depensesExceptionnelles", label: "Dépenses exceptionnelles", icon: WalletIcon },
            { key: "contributionDepensesFamille", label: "Contribution aux dépenses de la famille", icon: WalletIcon },
            { key: "autresDepensesImprevues", label: "Autres dépenses imprévues", icon: WalletIcon },
        ],
    },
];

const EndaTaoSections = ({ detail }) => (
    <div className="lead-profile-grid">
        {ENDA_TAO_SECTIONS.map((section) => (
            <div className="lead-profile-card" key={section.title}>
                <h3>{section.title}</h3>
                {section.fields.map((field) => (
                    <InfoRow
                        key={field.key}
                        icon={field.icon}
                        label={field.label}
                        value={detail ? detail[field.key] : ""}
                    />
                ))}
            </div>
        ))}
    </div>
);

const LeadProfileView = ({ lead, allLeads = [], onBack, onEdit, onSelectDemande }) => {
    const alertedLeadId = useRef(null);
    const { user } = useAuth();
    const [showAudit, setShowAudit] = useState(false);
    const [endaTaoDetail, setEndaTaoDetail] = useState(null);
    const isEndaTao = lead?.canal === "EndaTao";

    useEffect(() => {
        if (!isEndaTao || !lead?.id) {
            setEndaTaoDetail(null);
            return;
        }
        let cancelled = false;
        apiFetch(`${API_BASE}/demandes-enda-tao/${lead.id}`)
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (!cancelled && data) setEndaTaoDetail(data);
            })
            .catch((err) => console.error("Erreur chargement des détails EndaTao:", err));
        return () => { cancelled = true; };
    }, [isEndaTao, lead?.id]);

    useEffect(() => {
        if (!lead) return;

        const age = calculateAge(lead.utilisateur?.dateNaissance);
        const isNonEligible = age !== null && (age < 18 || age > 65);

        if (isNonEligible && alertedLeadId.current !== lead.id) {
            alertedLeadId.current = lead.id;

            apiFetch(`${API_BASE}/demandes/${lead.id}/verifier-eligibilite`, {
                method: "POST",
            }).catch((err) => {
                console.error("Echec de l'alerte éligibilité:", err);
            });
        }
    }, [lead]);

    if (!lead) return null;

    const utilisateur = lead.utilisateur || {};
    const detail = isEndaTao ? (endaTaoDetail || lead) : lead;
    const nomPrenom = `${utilisateur.prenom ?? ""} ${utilisateur.nom ?? ""}`.trim();
    const numeroDemande = lead.numeroDemande ?? lead.demande?.numeroDemande;

    const autresDemandes = allLeads.filter(
        (l) => l.utilisateur?.telephone === utilisateur.telephone && l.id !== lead.id
    );

    const roles = user?.realm_access?.roles || [];
    const isDirecteur = roles.includes("Directeur Régional") || roles.includes("Directeur Agence");

    return (
        <div className="lead-profile">
            <div className="lead-profile-toolbar">
                <button type="button" className="btn btn-ghost" onClick={onBack}>
                    <ArrowLeftIcon /> Retour à la liste
                </button>
                <div className="lead-profile-toolbar-actions">
                    {!isEndaTao && (
                    <button
                        type="button"
                        className="audit-trigger"
                        title="Voir l'historique de cette demande"
                        onClick={() => setShowAudit(true)}
                    >
                        <HistoryIcon />
                    </button>
                    )}
                    {!isEndaTao && !isDirecteur && (
                        <button type="button" className="btn btn-primary" onClick={onEdit}>
                            <PencilIcon /> Modifier
                        </button>
                    )}
                </div>
            </div>

            <div className="lead-profile-card lead-profile-header">
                <div className="lead-avatar">{initials(nomPrenom)}</div>
                <div className="lead-profile-header-info">
                    <h2>{displayValue(nomPrenom)}</h2>
                    <p>{displayValue(lead.activite)}</p>
                    <div className="lead-profile-badges">
                        <CanalBadge canal={lead.canal} />
                        {numeroDemande && (
                            <Badge tone="purple">
                                Demande Numéro  ({numeroDemande})
                            </Badge>
                        )}
                        <TypeDemandeBadge typeDemande={lead.typeDemande} />
                        <JoignableBadge value={lead.joignable} />
                        <InteresseBadge value={lead.interesse} />
                        <AgeEligibiliteBadge dateNaissance={utilisateur.dateNaissance} />
                    </div>
                </div>
                <div className="lead-profile-amount">
                    <span>Montant demandé</span>
                    <strong>{displayValue(lead.montant)} TD</strong>
                </div>
            </div>

            {isEndaTao ? (
                <EndaTaoSections detail={detail} />
            ) : (
                <>
            <div className="lead-profile-grid">
                <div className="lead-profile-card">
                    <h3>Identité</h3>
                    <InfoRow icon={IdCardIcon} label="CIN" value={utilisateur.cin} />
                    <InfoRow icon={CalendarIcon} label="Date d'émission CIN" value={utilisateur.dateEmissionCin} />
                    <InfoRow icon={CalendarIcon} label="Date de naissance" value={utilisateur.dateNaissance} />
                    <InfoRow icon={IdCardIcon} label="Genre" value={utilisateur.genre} />
                    <InfoRow icon={IdCardIcon} label="Situation familiale" value={utilisateur.situationFamiliale} />
                </div>

                <div className="lead-profile-card">
                    <h3>Contact</h3>
                    <InfoRow icon={PhoneIcon} label="Téléphone" value={utilisateur.telephone} />
                    <InfoRow icon={MapPinIcon} label="Agence" value={lead.agence} />
                    <InfoRow icon={MapPinIcon} label="Adresse domicile" value={utilisateur.adresseDomicile} />
                    <InfoRow icon={MapPinIcon} label="Gouvernorat" value={utilisateur.gouvernorat} />
                    <InfoRow icon={MapPinIcon} label="Délégation" value={utilisateur.delegation} />
                    <InfoRow icon={MapPinIcon} label="Code postal" value={utilisateur.codePostal} />
                </div>

                <div className="lead-profile-card">
                    <h3>Projet</h3>
                    <InfoRow icon={BriefcaseIcon} label="Activité" value={lead.activite} />
                    <InfoRow
                        icon={BriefcaseIcon}
                        label="Type de demande"
                        value={TYPE_DEMANDE_LABELS[lead.typeDemande] ?? lead.typeDemande}
                    />
                    <InfoRow icon={BriefcaseIcon} label="Besoin" value={lead.besoin} />
                    <InfoRow icon={MapPinIcon} label="Adresse projet" value={lead.adresseProjet} />
                </div>

                <div className="lead-profile-card">
                    <h3>Financier</h3>
                    <InfoRow icon={WalletIcon} label="Montant demandé" value={lead.montant} />
                    <InfoRow icon={WalletIcon} label="Capacité de remboursement" value={lead.capaciteRemboursement} />
                    <InfoRow icon={CalendarIcon} label="Durée du prêt" value={lead.dureePret} />
                    <InfoRow icon={CalendarIcon} label="Date de saisie" value={lead.dateSaisie} />
                    <InfoRow icon={CalendarIcon} label="Date prévu de traitement" value={lead.datePrevuTraitement} />
                </div>

                <div className="lead-profile-card">
                    <h3>Suivi</h3>
                    <InfoRow icon={BriefcaseIcon} label="Statut de la demande" value={lead.statut} />
                    <InfoRow icon={BriefcaseIcon} label="Statut du projet" value={lead.statutProjet} />
                    <InfoRow icon={PhoneIcon} label="Contacté" value={booleanLabel(lead.contacte)} />
                    <InfoRow icon={PhoneIcon} label="Joignable" value={booleanLabel(lead.joignable)} />
                    <InfoRow icon={PhoneIcon} label="Intéressé" value={booleanLabel(lead.interesse)} />
                    <InfoRow icon={BriefcaseIcon} label="Retour agence" value={lead.retourAgence} />
                </div>

                <CommentsSection demandeId={lead.id} currentUser={user} />

            </div>
            </>
            )}

            {!isEndaTao && (
            <AuditTimelineModal
                open={showAudit}
                demandeId={lead.id}
                onClose={() => setShowAudit(false)}
            />
            )}
        </div>
    );
};

export default LeadProfileView;