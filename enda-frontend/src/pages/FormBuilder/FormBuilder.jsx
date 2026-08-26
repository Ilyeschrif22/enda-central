import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./FormBuilder.css";

import { API_BASE } from "../../config";
import { apiFetch } from "../../api/apiClient";

const DEFAULT_FIELDS = [
  {
    type: "title",
    label: "Formulaire de Demande de Crédit",
  },
  {
    type: "description",
    label:
      "Veuillez remplir les informations ci-dessous pour traiter votre demande. Tous les champs marqués d'un astérisque (*) sont obligatoires.",
  },
  {
    type: "text",
    label: "Text field",
    arabicLabel: "الترجمة باللغة العربية",
    value: "",
    required: true,
    placeholderEnabled: true,
    placeholder: "Enter your answer",
  },
];


const fieldFromAttribut = (attribut) => {
  let options;
  if (attribut.optionsJson) {
    try {
      options = JSON.parse(attribut.optionsJson);
    } catch {
      options = [];
    }
  }

  const base = {
    type: attribut.typeAttribut,
    label: attribut.nomAttribut,
    arabicLabel: attribut.arabicLabel,
    required: attribut.obligatoire,
    placeholderEnabled: attribut.placeholderEnabled,
    placeholder: attribut.placeholder,
  };

  switch (attribut.typeAttribut) {
    case "select":
    case "radio":
      return { ...base, options: options || [], value: "" };
    case "checkbox":
      return { ...base, options: options || [], value: [] };
    case "date":
      return { ...base, value: { dd: "", mm: "", yyyy: "" } };
    case "time":
      return { ...base, value: { hh: "", mm: "" } };
    case "section":
    case "note":
      return { type: attribut.typeAttribut, label: attribut.nomAttribut };
    default:
      return { ...base, value: "" };
  }
};

function FormBuilder() {
  const { lien: routeLien } = useParams();
  const navigate = useNavigate();

  const editingLien = routeLien && routeLien !== "nouveau" ? routeLien : null;
  const isEditMode = Boolean(editingLien);

  const [fields, setFields] = useState(DEFAULT_FIELDS);
  const [currentField, setCurrentField] = useState({});
  const [fieldName, setFieldName] = useState("");
  const [arabicName, setArabicName] = useState("");
  const [isOptionsField, setIsOptionsField] = useState(false);
  const [dropDownList, setDropDownList] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [viewMode, setViewMode] = useState("desktop");
  const [fieldRequired, setFieldRequired] = useState(false);
  const [fieldPlaceholder, setFieldPlaceholder] = useState(false);
  const [placeholderText, setPlaceholderText] = useState("");
  const [previewActive, setPreviewActive] = useState(false);

  const [formId, setFormId] = useState(null);
  const [formLien, setFormLien] = useState(null);
  const [canal, setCanal] = useState("CALL_CENTER");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [loadingForm, setLoadingForm] = useState(isEditMode);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    if (!isEditMode) return;

    setLoadingForm(true);
    setLoadError(null);

    apiFetch(`${API_BASE}/forms/${editingLien}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Formulaire introuvable (${res.status})`);
        return res.json();
      })
      .then((data) => {
        const titleField = { type: "title", label: data.form.titre || "" };
        const descriptionField = { type: "description", label: data.form.description || "" };
        const attributFields = (data.attributs || []).map(fieldFromAttribut);

        setFields([titleField, descriptionField, ...attributFields]);
        setFormId(data.form.id);
        setFormLien(data.form.lien);
        setCanal(data.form.canal || "CALL_CENTER");
      })
      .catch((err) => setLoadError(err.message || "Impossible de charger le formulaire"))
      .finally(() => setLoadingForm(false));
  }, [isEditMode, editingLien]);

  const [settingsTab, setSettingsTab] = useState("field");

  const pushField = (field) => setFields((prev) => [...prev, field]);

  const handleFieldValueChange = (index, value) => {
    setFields((prev) =>
      prev.map((f, i) => (i === index ? { ...f, value } : f)),
    );
  };

  const addFieldText = () =>
    pushField({
      type: "text",
      label: "Text field",
      arabicLabel: "الترجمة باللغة العربية",
      value: "",
      required: true,
    });

  const addLongText = () =>
    pushField({
      type: "textarea",
      label: "Long text field",
      arabicLabel: "الترجمة باللغة العربية",
      value: "",
      required: true,
    });

  const addNumberField = () =>
    pushField({
      type: "number",
      label: "Number field",
      arabicLabel: "الترجمة باللغة العربية",
      value: "",
      required: true,
    });

  const addEmailField = () =>
    pushField({
      type: "email",
      label: "Email field",
      arabicLabel: "الترجمة باللغة العربية",
      value: "",
      required: true,
    });

  const addPhoneField = () =>
    pushField({
      type: "tel",
      label: "Phone field",
      arabicLabel: "الترجمة باللغة العربية",
      value: "",
      required: true,
    });

  const addDropDown = () =>
    pushField({
      type: "select",
      label: "New dropdown",
      arabicLabel: "الترجمة باللغة العربية",
      options: ["Option 1", "Option 2", "Option 3"],
      required: true,
    });

  const addCheckBoxes = () =>
    pushField({
      type: "checkbox",
      label: "New checkbox",
      arabicLabel: "الترجمة باللغة العربية",
      options: ["Option 1", "Option 2", "Option 3"],
      value: [],
      required: true,
    });

  const addRadioField = () =>
    pushField({
      type: "radio",
      label: "New radio group",
      arabicLabel: "الترجمة باللغة العربية",
      options: ["Option 1", "Option 2", "Option 3"],
      value: "",
      required: true,
    });

  const addDateField = () =>
    pushField({
      type: "date",
      label: "Date de naissance",
      arabicLabel: "الترجمة باللغة العربية",
      required: true,
      value: { dd: "", mm: "", yyyy: "" },
    });

  const addTimeField = () =>
    pushField({
      type: "time",
      label: "Heure de rendez-vous",
      arabicLabel: "الترجمة باللغة العربية",
      required: true,
      value: { hh: "", mm: "" },
    });

  const addSectionTitle = () =>
    pushField({ type: "section", label: "Section title" });

  const addDescriptionNote = () =>
    pushField({ type: "note", label: "Add a short description here." });

  const handleCheckboxChange = (fieldIndex, option, checked) => {
    setFields((prev) =>
      prev.map((f, i) => {
        if (i !== fieldIndex) return f;
        const current = f.value || [];
        const value = checked
          ? [...current, option]
          : current.filter((v) => v !== option);
        return { ...f, value };
      }),
    );
  };

  const handleRadioChange = (fieldIndex, option) => {
    setFields((prev) =>
      prev.map((f, i) => (i === fieldIndex ? { ...f, value: option } : f)),
    );
  };

  const handleFieldChange = (field) => {
    setCurrentField(field);
    setFieldName(field.label || "");
    setArabicName(field.arabicLabel || "");
    setFieldRequired(!!field.required);
    setFieldPlaceholder(!!field.placeholderEnabled);
    setPlaceholderText(field.placeholder || "");
    if (
      field.type === "select" ||
      field.type === "radio" ||
      field.type === "checkbox"
    ) {
      setIsOptionsField(true);
      setDropDownList(field.options || []);
    } else {
      setIsOptionsField(false);
    }
  };

  const handleRequiredToggle = () => {
    const next = !fieldRequired;
    setFieldRequired(next);
    currentField.required = next;
  };

  const handlePlaceholderToggle = () => {
    const next = !fieldPlaceholder;
    setFieldPlaceholder(next);
    currentField.placeholderEnabled = next;
  };

  const handlePlaceholderChange = (value) => {
    setPlaceholderText(value);
    currentField.placeholder = value;
  };

  const handleFieldArabicChange = (value) => {
    setArabicName(value);
    currentField.arabicLabel = value;
  };

  const handleSettingsFieldChange = (value) => {
    setFieldName(value);
    currentField.label = value;
  };

  const formTitleField = fields.find((f) => f.type === "title") || {};
  const formDescriptionField = fields.find((f) => f.type === "description") || {};

  const handleFormNameChange = (value) => {
    setFields((prev) =>
      prev.map((f) => (f.type === "title" ? { ...f, label: value } : f)),
    );
  };

  const handleFormDescriptionChange = (value) => {
    setFields((prev) =>
      prev.map((f) => (f.type === "description" ? { ...f, label: value } : f)),
    );
  };

  const handleOptionChange = (index, value) => {
    const updatedList = [...dropDownList];
    currentField.options[index] = value;
    updatedList[index] = value;
    setDropDownList(updatedList);
  };

  const handleAddOption = () => {
    const updatedList = [
      ...dropDownList,
      `Option ${dropDownList.length + 1}`,
    ];
    currentField.options = updatedList;
    setDropDownList(updatedList);
  };

  const handleRemoveOption = (index) => {
    const updatedList = dropDownList.filter((_, i) => i !== index);
    currentField.options = updatedList;
    setDropDownList(updatedList);

    // clean up selected values that no longer exist
    if (currentField.type === "checkbox" && Array.isArray(currentField.value)) {
      currentField.value = currentField.value.filter((v) =>
        updatedList.includes(v),
      );
    } else if (currentField.type === "radio") {
      if (!updatedList.includes(currentField.value)) {
        currentField.value = "";
      }
    }
  };

  // --- save/publish the form definition to the backend ---
  const handleSaveForm = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      const payload = {
        canal,
        fields: fields.map((f) => ({
          type: f.type,
          label: f.label,
          arabicLabel: f.arabicLabel,
          required: !!f.required,
          placeholderEnabled: !!f.placeholderEnabled,
          placeholder: f.placeholder,
          options: f.options,
        })),
      };

      const url = isEditMode
        ? `${API_BASE}/forms/id/${formId}`
        : `${API_BASE}/forms`;

      const res = await apiFetch(url, {
        method: isEditMode ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        // Read the server's error body so real failures (validation, 500s)
        // are displayable instead of a generic message.
        let detail = "";
        try {
          const text = await res.text();
          if (text) {
            try {
              const json = JSON.parse(text);
              detail = json.message || json.error || text;
            } catch {
              detail = text;
            }
          }
        } catch {
          // ignore body-read errors
        }
        throw new Error(
          `Echec de sauvegarde (${res.status})${detail ? ` — ${detail}` : ""}`
        );
      }

      const data = await res.json();
      setFormId(data.formId);
      setFormLien(data.lien);
    } catch (err) {
      setSaveError(err.message || "Erreur lors de la sauvegarde du formulaire");
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!formLien) {
      setSubmitError("Le formulaire doit d'abord être enregistré et publié.");
      return;
    }

    const formData = {};
    fields.forEach((field) => {
      switch (field.type) {
        case "text":
        case "textarea":
        case "number":
        case "email":
        case "tel":
          formData[field.label] = field.value || "";
          break;
        case "select":
        case "radio":
          formData[field.label] = field.value || field.options[0] || "";
          break;
        case "checkbox":
          formData[field.label] = field.value || [];
          break;
        case "date":
          formData[field.label] = field.value
            ? `${field.value.dd}/${field.value.mm}/${field.value.yyyy}`
            : "";
          break;
        case "time":
          formData[field.label] = field.value
            ? `${field.value.hh}:${field.value.mm}`
            : "";
          break;
        default:
          break;
      }
    });

    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);
    try {
      const res = await apiFetch(`${API_BASE}/demandes-publiques/${formLien}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        let detail = "";
        try {
          const text = await res.text();
          if (text) {
            try {
              const json = JSON.parse(text);
              detail = json.message || json.error || text;
            } catch {
              detail = text;
            }
          }
        } catch {
          // ignore body-read errors
        }
        throw new Error(
          `Echec de soumission (${res.status})${detail ? ` — ${detail}` : ""}`
        );
      }

      setSubmitSuccess(true);
    } catch (err) {
      setSubmitError(err.message || "Erreur lors de la soumission de la demande");
    } finally {
      setSubmitting(false);
    }
  };

  const displayLink = formLien
    ? `${window.location.origin}/forms/${formLien}`
    : "Non publié — cliquez sur Enregistrer et Publier";

  const handleCopyLink = () => {
    if (!formLien) return;
    navigator.clipboard.writeText(displayLink).catch(() => {});
  };

  if (loadingForm) {
    return <div className="form-builder-loading">Chargement du formulaire...</div>;
  }

  if (loadError) {
    return (
      <div className="form-builder-loading form-builder-loading-error">
        {loadError}
        <button type="button" onClick={() => navigate("/formulaires")}>
          Retour à la liste
        </button>
      </div>
    );
  }

  return (
    <div className={`form-builder${previewActive ? " preview-mode" : ""}`}>
      <div className="navbar-section">

        <div className="navbar-left">
          <button
            type="button"
            className="navbar-back-btn"
            onClick={() => navigate("/formulaires")}
            title="Retour à la liste des formulaires"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
            </svg>
          </button>
          <span className="navbar-brand-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
              <path d="M17 21v-8H7v8" />
              <path d="M7 3v5h8" />
            </svg>
          </span>
          <span className="navbar-brand-name">{formTitleField.label || "Formulaire"}</span>
        </div>

        <div className="navbar-center">
          <div className="middle-nav-container">
            <span className="link-label">Link : </span>
            <span className="link-value">{displayLink}</span>{" "}
            <svg
              onClick={handleCopyLink}
              style={{ cursor: formLien ? "pointer" : "default", opacity: formLien ? 1 : 0.4 }}
              xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3c3c43" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy-icon lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          </div>

          <div
            className={`desktop-mobile-switch${
              viewMode === "mobile" ? " is-mobile" : ""
            }`}
          >
            <span className="switch-slider" />

            <button
              type="button"
              className={`switch-option desktop-mode${
                viewMode === "desktop" ? " active-mode" : ""
              }`}
              onClick={() => setViewMode("desktop")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-monitor"
              >
                <rect width="20" height="14" x="2" y="3" rx="2" />
                <line x1="8" x2="16" y1="21" y2="21" />
                <line x1="12" x2="12" y1="17" y2="21" />
              </svg>
              Desktop
            </button>

            <button
              type="button"
              className={`switch-option mobile-mode${
                viewMode === "mobile" ? " active-mode" : ""
              }`}
              onClick={() => setViewMode("mobile")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-smartphone"
              >
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                <path d="M12 18h.01" />
              </svg>
              Mobile
            </button>
          </div>
        </div>

        <div className="navbar-actions">
          <button
            className={`nav-btn nav-btn-ghost${previewActive ? " is-active" : ""}`}
            type="button"
            onClick={() => setPreviewActive((p) => !p)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {previewActive ? "Edit" : "Preview"}
          </button>

        

          <button
            className="nav-btn nav-btn-primary"
            type="button"
            onClick={handleSaveForm}
            disabled={saving}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
              <path d="M17 21v-8H7v8" />
              <path d="M7 3v5h8" />
            </svg>
           {saving ? "Enregistrement..." : isEditMode ? "Enregistrer les modifications" : "Enregistrer et Publier"}
          </button>
        </div>
      </div>

      {saveError && <div className="form-save-error">{saveError}</div>}

      <div className="builder-content">
        {/* Left sidebar */}
        <aside className="form-buttons-sidebar">
          <div className="sidebar-heading">
            <h2>Ajouter des champs</h2>
            <p>Cliquez sur un champ pour l'ajouter <br />à votre formulaire</p>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-group-label">Texte &amp; Saisie</span>
            <button className="sidebar-field-btn" type="button" onClick={addFieldText}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v16" /><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" /><path d="M9 20h6" />
              </svg>
              Texte court
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addLongText}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 6H3" /><path d="M15 12H3" /><path d="M17 18H3" />
              </svg>
              Texte long
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addNumberField}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="9" y2="9" /><line x1="4" x2="20" y1="15" y2="15" /><line x1="10" x2="8" y1="3" y2="21" /><line x1="16" x2="14" y1="3" y2="21" />
              </svg>
              Nombre
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addEmailField}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Email
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addPhoneField}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              Téléphone
            </button>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-group-label">Champs de choix</span>
            <button className="sidebar-field-btn" type="button" onClick={addDropDown}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
              Liste déroulante
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addCheckBoxes}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344" /><path d="m9 11 3 3L22 4" />
              </svg>
              Liste de cases à cocher
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addRadioField}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
              </svg>
              Bouton radio
            </button>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-group-label">Date &amp; Heure</span>
            <button className="sidebar-field-btn" type="button" onClick={addDateField}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M8 13h.01" /><path d="M12 13h.01" /><path d="M16 13h.01" /><path d="M8 17h.01" /><path d="M12 17h.01" /><path d="M16 17h.01" />
              </svg>
              Sélecteur de date
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addTimeField}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
              Sélecteur d'heure
            </button>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-group-label">Mise en page</span>
            <button className="sidebar-field-btn" type="button" onClick={addSectionTitle}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 12h12" /><path d="M6 20V4" /><path d="M18 20V4" />
              </svg>
              Titre de section
            </button>
            <button className="sidebar-field-btn" type="button" onClick={addDescriptionNote}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 6.1H3" /><path d="M21 12.1H3" /><path d="M15.1 18H3" />
              </svg>
              Description
            </button>
          </div>

        </aside>

        <div
          className={`form-container${
            viewMode === "mobile" ? " mode-mobile" : ""
          }`}
        >
          <div className="form-header">
            {fields.map((field, index) => (
              <div key={index}>
                {field.type === "title" && (
                  <div
                    className="form-title"
                    onClick={() => {
                      setSelectedIndex(index);
                      handleFieldChange(field);
                    }}
                  >
                    {field.label}
                  </div>
                )}

                {field.type === "description" && (
                  <div
                    className="form-description"
                    onClick={() => {
                      setSelectedIndex(index);
                      handleFieldChange(field);
                    }}
                  >
                    {field.label}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="form-body">
            {fields.map((field, index) => {
              if (field.type === "title" || field.type === "description") return null;

              return (
                <div className="form-field" key={index}>
                  {field.type === "text" && (
                    <div className="field-container">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}   <span className="arabic-label">({field.arabicLabel})</span>
                          {field.required && <span className="required">*</span>}
                        </span>
                      
                      </label>
                      <div className="input-text-field">
                        <input
                          type="text"
                          className="input-text"
                          value={field.value || ""}
                          placeholder={field.placeholderEnabled ? field.placeholder : ""}
                          onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}
                          onChange={(e) => handleFieldValueChange(index, e.target.value)}
                          readOnly={!previewActive}
                        />
                      </div>
                    </div>
                  )}

                  {field.type === "textarea" && (
                    <div className="field-container">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}
                          {field.required && <span className="required">*</span>}
                        </span>
                        <span className="arabic-label">{field.arabicLabel}</span>
                      </label>
                      <textarea
                        className="input-textarea"
                        rows={3}
                        value={field.value || ""}
                        placeholder={field.placeholderEnabled ? field.placeholder : ""}
                        onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}
                        onChange={(e) => handleFieldValueChange(index, e.target.value)}
                        readOnly={!previewActive}
                      />
                    </div>
                  )}

                  {(field.type === "number" || field.type === "email" || field.type === "tel") && (
                    <div className="field-container">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}
                          {field.required && <span className="required">*</span>}
                        </span>
                        <span className="arabic-label">{field.arabicLabel}</span>
                      </label>
                      <div className="input-text-field">
                        <input
                          type={field.type}
                          className="input-text"
                          value={field.value || ""}
                          placeholder={field.placeholderEnabled ? field.placeholder : ""}
                          onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}
                          onChange={(e) => handleFieldValueChange(index, e.target.value)}
                          readOnly={!previewActive}
                        />
                      </div>
                    </div>
                  )}

                  {field.type === "select" && (
                    <div className="field-container">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}{" "}
                          <span className="arabic-label">({field.arabicLabel})</span>
                          {field.required && <span className="required">*</span>}
                        </span>
                      </label>
                      <select
                        className="select-field"
                        value={field.value || ""}
                        onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}
                        onChange={(e) => handleFieldValueChange(index, e.target.value)}
                        disabled={!previewActive}
                      >
                        {field.options.map((option, oi) => (
                          <option key={oi} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {field.type === "checkbox" && (
                    <div className="checkbox-group">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}
                          {field.required && <span className="required">*</span>}
                        </span>
                        <span className="arabic-label">{field.arabicLabel}</span>
                      </label>
                      {field.options.map((option, optionIndex) => (
                        <label className="checkbox-option" key={optionIndex}>
                          <input
                            type="checkbox"
                            value={option}
                            checked={field.value?.includes(option) || false}
                            onChange={(e) => handleCheckboxChange(index, option, e.target.checked)}
                            disabled={!previewActive}
                          />
                          <span className="checkbox-option-text"><span>{option}</span></span>
                        </label>
                      ))}
                    </div>
                  )}

                  {field.type === "radio" && (
                    <div className="field-container">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}
                          {field.required && <span className="required">*</span>}
                        </span>
                        <span className="arabic-label">{field.arabicLabel}</span>
                      </label>
                      <div className="radio-group">
                        {field.options.map((option, optionIndex) => (
                          <label className="radio-option" key={optionIndex}>
                            <input
                              type="radio"
                              name={`radio-field-${index}`}
                              value={option}
                              checked={field.value === option}
                              onChange={() => handleRadioChange(index, option)}
                              disabled={!previewActive}
                            />
                            <span className="radio-option-text"><span>{option}</span></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {field.type === "date" && (
                    <div className="field-container">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}                         <span className="arabic-label">({field.arabicLabel})</span>

                          {field.required && <span className="required">*</span>}
                        </span>
                      </label>
                      <div className="date-group">
                        <input className="date-segment dd" type="text" placeholder="JJ" value={field.value?.dd || ""} readOnly />
                        <span className="date-separator">/</span>
                        <input className="date-segment mm" type="text" placeholder="MM" value={field.value?.mm || ""} readOnly />
                        <span className="date-separator">/</span>
                        <input className="date-segment yyyy" type="text" placeholder="AAAA" value={field.value?.yyyy || ""} readOnly />
                      </div>
                    </div>
                  )}

                  {field.type === "time" && (
                    <div className="field-container">
                      <label className="field-label" onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}>
                        <span>
                          {field.label}
                          {field.required && <span className="required">*</span>}
                        </span>
                        <span className="arabic-label">{field.arabicLabel}</span>
                      </label>
                      <div className="date-group time-group">
                        <input className="date-segment hh" type="text" placeholder="HH" value={field.value?.hh || ""} readOnly />
                        <span className="date-separator">:</span>
                        <input className="date-segment mm" type="text" placeholder="MM" value={field.value?.mm || ""} readOnly />
                      </div>
                    </div>
                  )}

                  {field.type === "section" && (
                    <div
                      className="section-title-block"
                      onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}
                    >
                      {field.label}
                    </div>
                  )}

                  {field.type === "note" && (
                    <div
                      className="note-block"
                      onClick={() => { setSelectedIndex(index); handleFieldChange(field); }}
                    >
                      {field.label}
                    </div>
                  )}

                </div>
              );
            })}
          </div>

          <div className="form-footer">
            {submitError && <div className="form-submit-error">{submitError}</div>}
            {submitSuccess && <div className="form-submit-success">Demande envoyée avec succès.</div>}
            <button className="submit-btn" onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Envoi..." : "Soumettre la demande"}
            </button>
          </div>
        </div>

        <div className="form-field-settings">
          <div className="form-settings-mode">
            <div
              className={`field-label-title${settingsTab === "field" ? " active-tab" : ""}`}
              onClick={() => setSettingsTab("field")}
            >
              Field Settings
            </div>
            <div
              className={`field-label-title${settingsTab === "form" ? " active-tab" : ""}`}
              onClick={() => setSettingsTab("form")}
            >
              Form settings
            </div>
          </div>

          {settingsTab === "form" && (
            <>
              <div className="field-label-settings">
                <label className="settings-label">Nom du formulaire</label>
                <input
                  className="settings-input"
                  value={formTitleField.label || ""}
                  onChange={(e) => handleFormNameChange(e.target.value)}
                />
              </div>

              <div className="field-label-settings">
                <label className="settings-label">Détails du formulaire</label>
                <textarea
                  value={formDescriptionField.label || ""}
                  onChange={(e) => handleFormDescriptionChange(e.target.value)}
                />
              </div>

              {formLien && (
                <div className="field-label-settings">
                  <label className="settings-label">Statut</label>
                  <div className="form-status-value">Publié — {displayLink}</div>
                </div>
              )}
            </>
          )}

          {settingsTab === "field" && currentField.type && (
            <div className="field-label-settings">
              <label className="settings-label">Field Label</label>
              <input
                className="settings-input"
                value={fieldName}
                onChange={(e) => handleSettingsFieldChange(e.target.value)}
              />
            </div>
          )}

          {settingsTab === "field" &&
            currentField.type &&
            currentField.type !== "title" &&
            currentField.type !== "description" &&
            currentField.type !== "section" &&
            currentField.type !== "note" &&
             (
            <div className="field-label-settings">
              <label className="settings-label">Field Arabic translation</label>
              <textarea
                value={arabicName}
                onChange={(e) => handleFieldArabicChange(e.target.value)}
              />
            </div>
          )}

          {settingsTab === "field" &&
            currentField.type &&
            !["title", "description", "section", "note"].includes(currentField.type) && (
            <div className="required-field-settings">
              <label className="required-field-label">Required Field</label>
              <div
                className={`required-toggle${fieldRequired ? " is-on" : ""}`}
                onClick={handleRequiredToggle}
              >
                <span className="required-toggle-thumb" />
              </div>
            </div>
          )}

          {settingsTab === "field" &&
            ["text", "textarea", "number", "email", "tel"].includes(currentField.type) && (
            <div className="placeholder-settings">
              <div className="required-field-settings">
                <label className="required-field-label">Placeholder</label>
                <div
                  className={`required-toggle${fieldPlaceholder ? " is-on" : ""}`}
                  onClick={handlePlaceholderToggle}
                >
                  <span className="required-toggle-thumb" />
                </div>
              </div>

              <div className="field-label-settings">
                <label className="settings-label">Placeholder</label>
                <input
                  className="settings-input"
                  value={placeholderText}
                  onChange={(e) => handlePlaceholderChange(e.target.value)}
                />
              </div>
            </div>
          )}

          {settingsTab === "field" && isOptionsField && (
            <div className="field-label-settings">
              <label className="settings-label">Options</label>
              <div className="drop-down-list-options">
                {dropDownList.map((option, index) => (
                  <div className="option-input-row" key={index}>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) =>
                        handleOptionChange(index, e.target.value)
                      }
                    />
                    <button
                      type="button"
                      className="option-remove-btn"
                      onClick={() => handleRemoveOption(index)}
                      title="Remove option"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  className="option-add-btn"
                  onClick={handleAddOption}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                  Add option
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FormBuilder;