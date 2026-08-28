import { useState, useMemo, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { createDemande } from "../../api/demandes";
import { API_BASE } from "../../config";
import { apiFetch } from "../../api/apiClient";
import "./form-page.css";

const GENRES = ["Homme", "Femme"];

const SITUATIONS = ["Célibataire", "Marié", "Divorcé", "Veuf"];

const MONTANTS = ["100-1000", "2000-5000", "5001-10000", "10001-40000"];

const UTILISATIONS = [
  "Equipements", "Stock", "Véhicules", "Fonds de roulement",
  "Aménagement", "Financement des études", "Amélioration d'habitation", "Autres besoins",
];

const DUREES = ["12 mois", "24 mois", "36 mois", "Plus que 36 mois"];

const CURRENT_YEAR = new Date().getFullYear();

const FieldError = ({ message }) =>
  message ? <span className="field-error">{message}</span> : null;

function FormPage() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    dateNaissance: { mm: "", dd: "", yyyy: "" },
    genre: "",
    situationFamiliale: "",
    cin: "",
    secteurActivite: "",
    telephone: "",
    adresse: "",
    gouvernorat: "",
    delegation: "",
    codePostal: "",
    montantCredit: "",
    agence: "",
    utilisationPret: [],
    capaciteRemboursement: "",
    dureePret: "",
  });

  const [agencesMap, setAgencesMap] = useState({});
  const [geoAgences, setGeoAgences] = useState({});
  const [secteurActiviteMap, setSecteurActiviteMap] = useState({});
  const [cinAlert, setCinAlert] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const source = searchParams.get("source") || "";

  useEffect(() => {
    apiFetch(`${API_BASE}/agences`)
      .then((res) => (res.ok ? res.json() : []))
      .then((list) => {
        if (!Array.isArray(list)) return;
        const grouped = {};
        list.forEach(({ gouvernorat, delegation, agence }) => {
          if (!grouped[gouvernorat]) grouped[gouvernorat] = {};
          grouped[gouvernorat][delegation] = agence;
        });
        setAgencesMap(grouped);
      })
      .catch((err) => console.error("Impossible de charger les agences", err));
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`/geo-agences.json`)
      .then((res) => res.json())
      .then((data) => {
        if (active) setGeoAgences(data || {});
      })
      .catch((err) => {
        if (active) setGeoAgences({});
        console.error("Impossible de charger geo-agences", err);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`/secteur-activite.json`)
      .then((res) => res.json())
      .then((data) => {
        if (active) setSecteurActiviteMap(data || {});
      })
      .catch((err) => {
        if (active) setSecteurActiviteMap({});
        console.error("Impossible de charger secteur-activite", err);
      });
    return () => {
      active = false;
    };
  }, []);

  const SECTEURS = useMemo(
    () => Object.keys(secteurActiviteMap).sort(),
    [secteurActiviteMap]
  );

  const gouvernorats = useMemo(() => {
    const useApi = Object.keys(agencesMap).length > 0;
    const keys = useApi ? Object.keys(agencesMap) : Object.keys(geoAgences);
    return keys.sort();
  }, [agencesMap, geoAgences]);

  const delegations = useMemo(() => {
    const useApi = Object.keys(agencesMap).length > 0;
    const source = useApi
      ? agencesMap[formData.gouvernorat] || {}
      : geoAgences[formData.gouvernorat] || {};
    return Object.keys(source).sort();
  }, [agencesMap, formData.gouvernorat, geoAgences]);

  const getAgencePour = (gouvernorat, delegation) => {
    if (!gouvernorat || !delegation) return "";
    const useApi = Object.keys(agencesMap).length > 0;
    if (useApi) {
      return agencesMap[gouvernorat]?.[delegation] || "";
    }
    return geoAgences[gouvernorat]?.[delegation] || "";
  };

  const checkCin = async (cin) => {
    if (!/^\d{8}$/.test(cin)) {
      setCinAlert(null);
      return;
    }
    try {
      const res = await apiFetch(`${API_BASE}/utilisateurs/check-cin/${cin}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCinAlert({ cin, exists: Boolean(data.exists) });
    } catch {
      setCinAlert(null);
    }
  };

  const handleCinChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 8);
    setFormData((prev) => ({ ...prev, cin: value }));
    if (errors.cin) setErrors((prev) => ({ ...prev, cin: undefined }));
    if (value.length === 8) {
      checkCin(value);
    } else {
      setCinAlert(null);
    }
  };

  const handleNumericChange = (field, maxLen) => (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, maxLen);
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "gouvernorat") {
        next.delegation = "";
        next.agence = "";
      }
      if (field === "delegation") {
        next.agence = getAgencePour(prev.gouvernorat, value);
      }
      return next;
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleDateChange = (part, maxLen, minValue, maxValue) => (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, maxLen);

    if (digitsOnly.length > 0) {
      const n = Number(digitsOnly);
      if (n > maxValue) return;
      if (digitsOnly.length === maxLen && n < minValue) return;
    }

    setFormData({
      ...formData,
      dateNaissance: { ...formData.dateNaissance, [part]: digitsOnly },
    });
    if (errors.dateNaissance) {
      setErrors((prev) => ({ ...prev, dateNaissance: undefined }));
    }

    // auto-advance to the next segment once this one is filled (JJ/MM/AAAA order)
    if (digitsOnly.length === maxLen) {
      const next = part === "dd" ? "dob-mm" : part === "mm" ? "dob-yyyy" : null;
      if (next) document.getElementById(next)?.focus();
    }
  };

  const toggleUtilisation = (option) => {
    setFormData((prev) => {
      const exists = prev.utilisationPret.includes(option);
      return {
        ...prev,
        utilisationPret: exists
          ? prev.utilisationPret.filter((o) => o !== option)
          : [...prev.utilisationPret, option],
      };
    });
  };

  const buildPayload = () => {
    const { mm, dd, yyyy } = formData.dateNaissance;
    const dateNaissanceIso =
      mm && dd && yyyy
        ? `${yyyy}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`
        : null;

    return {
      canal: "WEB",
      produit: "Enda",
      source,
      externalId: id,
      typeDemande: "",
      nomFamille: formData.nom,
      prenom: formData.prenom,
      dateNaissance: dateNaissanceIso,
      genre: formData.genre,
      situationFamiliale: formData.situationFamiliale,
      secteurActivite: formData.secteurActivite,
      activite: "",
      cin: formData.cin,
      telephone: formData.telephone,
      adresse: formData.adresse,
      gouvernorat: formData.gouvernorat,
      delegation: formData.delegation,
      codePostal: formData.codePostal,
      agence: formData.agence,
      montantDemande: formData.montantCredit,
      utilisationPret: formData.utilisationPret.join(", "),
      capaciteRemboursement: formData.capaciteRemboursement.replace(/\D/g, ""),
      dureePret: formData.dureePret,
      valide: false,
      contacte: false,
      interesse: null,
      joignable: null,
    };
  };

  const validate = () => {
    const next = {};
    if (!formData.nom.trim()) next.nom = "Champ obligatoire";
    if (!formData.prenom.trim()) next.prenom = "Champ obligatoire";

    const { mm, dd, yyyy } = formData.dateNaissance;
    const day = Number(dd);
    const month = Number(mm);
    const year = Number(yyyy);
    if (!mm || !dd || !yyyy) {
      next.dateNaissance = "Date de naissance obligatoire";
    } else if (
      month < 1 ||
      month > 12 ||
      day < 1 ||
      year < 1900 ||
      year > CURRENT_YEAR
    ) {
      next.dateNaissance = "Date de naissance invalide";
    } else if (day > new Date(year, month, 0).getDate()) {
      next.dateNaissance = "Date de naissance invalide";
    }

    if (!formData.genre) next.genre = "Champ obligatoire";
    if (!formData.situationFamiliale) next.situationFamiliale = "Champ obligatoire";

    if (!/^\d{8}$/.test(formData.cin)) {
      next.cin = "Le CIN doit contenir exactement 8 chiffres";
    }

    if (!formData.secteurActivite) next.secteurActivite = "Champ obligatoire";
    if (!formData.telephone.trim()) next.telephone = "Champ obligatoire";
    if (!formData.adresse.trim()) next.adresse = "Champ obligatoire";
    if (!formData.gouvernorat) next.gouvernorat = "Champ obligatoire";
    if (!formData.delegation) next.delegation = "Champ obligatoire";
    if (!formData.montantCredit) next.montantCredit = "Champ obligatoire";
    if (!formData.capaciteRemboursement.trim())
      next.capaciteRemboursement = "Champ obligatoire";
    if (!formData.dureePret) next.dureePret = "Champ obligatoire";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const payload = buildPayload();

    try {
      const data = await createDemande(payload);
      console.log("Demande créée:", data);
      setCinAlert(null);
      setSubmitted(true);
      window.scrollTo(0, 0);
    } catch (e) {
      console.error("Erreur soumission:", e);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        {submitted ? (
          <div className="form-thankyou">
            <span className="form-thankyou-icon">✓</span>
            <h2 className="form-thankyou-title">Merci pour votre demande</h2>
            <p className="form-thankyou-message">
              Votre demande a bien été soumise.  <br/>
               Vous serez contacté(e) par
              notre équipe pour la suite du traitement.
            </p>
          </div>
        ) : (
          <>
            <div className="form-header">
          <div className="form-title">Formulaire de Demande de Crédit</div>
          <div className="form-description">
            Veuillez remplir les informations ci-dessous pour traiter votre
            demande. Tous les champs marqués d'un astérisque (*) sont
            obligatoires.
          </div>
        </div>

        <div className="form-body">
          {/* Nom de famille */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Nom de famille <span className="required">*</span>
              </span>
              <span className="arabic-label">اللقب</span>
            </label>
            
            <div className="input-text-field">
              <input
                className="input-text"
                type="text"
                value={formData.nom}
                onChange={handleChange("nom")}
              />
            </div>
            <FieldError message={errors.nom} />
          </div>

          {/* Prénom */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Prénom <span className="required">*</span>
              </span>
              <span className="arabic-label">الإسم</span>
            </label>
            <div className="input-text-field">
              <input
                className="input-text"
                type="text"
                value={formData.prenom}
                onChange={handleChange("prenom")}
              />
            </div>
            <FieldError message={errors.prenom} />
          </div>

          {/* Date de naissance */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Date de naissance <span className="arabic-label">(تاريخ الميلاد)</span>
 <span className="required">*</span>
              </span>
            </label>
            <div className="date-group">
              <input
                id="dob-dd"
                className="date-segment dd"
                type="text"
                inputMode="numeric"
                placeholder="JJ"
                value={formData.dateNaissance.dd}
                onChange={handleDateChange("dd", 2, 1, 31)}
              />
              <span className="date-separator">/</span>
              <input
                id="dob-mm"
                className="date-segment mm"
                type="text"
                inputMode="numeric"
                placeholder="MM"
                value={formData.dateNaissance.mm}
                onChange={handleDateChange("mm", 2, 1, 12)}
              />
              <span className="date-separator">/</span>
              <input
                id="dob-yyyy"
                className="date-segment yyyy"
                type="text"
                inputMode="numeric"
                placeholder="AAAA"
                value={formData.dateNaissance.yyyy}
                onChange={handleDateChange("yyyy", 4, 1900, CURRENT_YEAR)}
              />
            </div>
            <FieldError message={errors.dateNaissance} />
          </div>

          {/* Genre */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Genre <span className="required">*</span>
              </span>
            </label>
            <div className="radio-group">
              {GENRES.map((opt) => (
                <label className="radio-option" key={opt}>
                  <input
                    type="radio"
                    name="genre"
                    value={opt}
                    checked={formData.genre === opt}
                    onChange={handleChange("genre")}
                  />
                  <span className="radio-option-text">
                    <span>{opt}</span>
                  </span>
                </label>
              ))}
            </div>
            <FieldError message={errors.genre} />
          </div>

          {/* Situation familiale */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Situation familiale <span className="required">*</span>
              </span>
            </label>
            <div className="radio-group">
              {SITUATIONS.map((opt) => (
                <label className="radio-option" key={opt}>
                  <input
                    type="radio"
                    name="situationFamiliale"
                    value={opt}
                    checked={formData.situationFamiliale === opt}
                    onChange={handleChange("situationFamiliale")}
                  />
                  <span className="radio-option-text">
                    <span>{opt}</span>
                  </span>
                </label>
              ))}
            </div>
            <FieldError message={errors.situationFamiliale} />
          </div>

          {/* Numéro CIN */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Numéro CIN <span className="required">*</span>
              </span>
            </label>
            <div className="input-text-field">
              <input
                className="input-text"
                type="text"
                inputMode="numeric"
                maxLength={8}
                value={formData.cin}
                onChange={handleCinChange}
              />
            </div>
            <FieldError message={errors.cin} />
          </div>

          {/* Secteur d'activité */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Secteur d'activité <span className="required">*</span>
              </span>
            </label>
            <div className="radio-group">
              {SECTEURS.map((opt) => (
                <label className="radio-option" key={opt}>
                  <input
                    type="radio"
                    name="secteurActivite"
                    value={opt}
                    checked={formData.secteurActivite === opt}
                    onChange={handleChange("secteurActivite")}
                  />
                  <span className="radio-option-text">
                    <span>{opt}</span>
                  </span>
                </label>
              ))}
            </div>
            <FieldError message={errors.secteurActivite} />
          </div>

          {/* N° de téléphone */}
          <div className="form-field">
            <label className="field-label">
              <span>
                N° de téléphone <span className="required">*</span>
              </span>
              <span className="arabic-label">رقم الهاتف</span>
            </label>
            <div className="input-text-field">
              <input
                className="input-text"
                type="tel"
                value={formData.telephone}
                inputMode="numeric"
                maxLength={8}
                onChange={handleNumericChange("telephone", 8)}
              />
            </div>
            <FieldError message={errors.telephone} />
          </div>

          {/* Adresse */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Adresse <span className="required">*</span>
              </span>
            </label>
            <div className="input-text-field">
              <input
                className="input-text"
                type="text"
                value={formData.adresse}
                onChange={handleChange("adresse")}
              />
            </div>
            <FieldError message={errors.adresse} />
          </div>

          {/* Gouvernorat */}
          <div className="form-field">
            <label className="field-label">
              <span>Gouvernorat  <span className="arabic-label">(الولاية)</span> <span className="required">*</span></span>
             
            </label>
            <select
              className="select-field"
              value={formData.gouvernorat}
              onChange={handleChange("gouvernorat")}
            >
              <option value="" disabled>
                Sélectionner un gouvernorat
              </option>
              {gouvernorats.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <FieldError message={errors.gouvernorat} />
          </div>

          {/* Délégation */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Délégation               <span className="arabic-label">(المعتمدية)</span>
<span className="required">*</span>
              </span>
            </label>
            <select
              className="select-field"
              value={formData.delegation}
              onChange={handleChange("delegation")}
              disabled={!formData.gouvernorat}
            >
              <option value="" disabled>
                {formData.gouvernorat
                  ? "Sélectionner une délégation"
                  : "Sélectionner un gouvernorat d'abord"}
              </option>
              {delegations.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <FieldError message={errors.delegation} />
          </div>

          {/* Agence la plus proche */}
          <div className="form-field">
            <label className="field-label">
              <span>Agence la plus proche</span>
            </label>
            <div className="input-text-field">
              <input
                className="input-text"
                type="text"
                value={formData.agence}
                readOnly
                placeholder={
                  formData.delegation
                    ? "Agence attribuée automatiquement"
                    : "Sélectionnez d'abord un gouvernorat et une délégation"
                }
              />
            </div>
          </div>

          {/* Code postal */}
          <div className="form-field">
            <label className="field-label">
              <span>Code postal</span>
            </label>
            <div className="input-text-field">
              <input
                className="input-text"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={formData.codePostal}
                onChange={handleNumericChange("codePostal", 4)}
              />
            </div>
          </div>

          {/* Montant de crédit demandé */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Montant de crédit demandé <span className="required">*</span>
              </span>
            </label>
            <div className="radio-group">
              {MONTANTS.map((opt) => (
                <label className="radio-option" key={opt}>
                  <input
                    type="radio"
                    name="montantCredit"
                    value={opt}
                    checked={formData.montantCredit === opt}
                    onChange={handleChange("montantCredit")}
                  />
                  <span className="radio-option-text">
                    <span>{opt}</span>
                  </span>
                </label>
              ))}
            </div>
            <FieldError message={errors.montantCredit} />
          </div>

          {/* Utilisation du prêt - multi select */}
          <div className="form-field">
            <label className="field-label">
              <span>Utilisation du prêt</span>
            </label>
            <div className="checkbox-group">
              {UTILISATIONS.map((opt) => (
                <label className="checkbox-option" key={opt}>
                  <input
                    type="checkbox"
                    checked={formData.utilisationPret.includes(opt)}
                    onChange={() => toggleUtilisation(opt)}
                  />
                  <span className="checkbox-option-text">
                    <span>{opt}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Capacité de remboursement */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Capacité de remboursement déclarée (en mois){" "}
                <span className="required">*</span>
              </span>
            </label>
            <div className="input-text-field">
              <input
                className="input-text"
                type="text"
                value={formData.capaciteRemboursement}
                inputMode="numeric"
                maxLength={7}
                onChange={handleNumericChange("capaciteRemboursement", 7)}
              />
            </div>
            <FieldError message={errors.capaciteRemboursement} />
          </div>

          {/* Durée de prêt souhaitée */}
          <div className="form-field">
            <label className="field-label">
              <span>
                Durée de prêt souhaitée <span className="required">*</span>
              </span>
            </label>
            <div className="radio-group">
              {DUREES.map((opt) => (
                <label className="radio-option" key={opt}>
                  <input
                    type="radio"
                    name="dureePret"
                    value={opt}
                    checked={formData.dureePret === opt}
                    onChange={handleChange("dureePret")}
                  />
                  <span className="radio-option-text">
                    <span>{opt}</span>
                  </span>
                </label>
              ))}
            </div>
            <FieldError message={errors.dureePret} />
          </div>
        </div>

        <div className="form-footer">
          <button className="submit-btn" onClick={handleSubmit}>
            Soumettre la demande
          </button>
        </div>
        </>
      )}
      </div>

    
    </div>
  );
}

export default FormPage;
