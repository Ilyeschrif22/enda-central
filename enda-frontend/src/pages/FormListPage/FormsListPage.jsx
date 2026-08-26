import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listForms, deleteForm } from "../../api/forms";
import "./forms-list.css";

const CANAL_LABELS = {
    AGENCE: "Agence",
    CALL_CENTER: "Call center",
    FACEBOOK: "Facebook",
    TELEPHONE: "Téléphone",
    WEB: "Web",
    WHATSAPP: "WhatsApp",
};

const FormsListPage = () => {
    const navigate = useNavigate();
    const [forms, setForms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [copiedId, setCopiedId] = useState(null);

    const loadForms = () => {
        setLoading(true);
        setError(null);
        listForms()
            .then(setForms)
            .catch((err) => setError(err.message || "Erreur lors du chargement des formulaires"))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadForms();
    }, []);

    const handleCopyLink = (form) => {
        const url = `${window.location.origin}/forms/${form.lien}`;
        navigator.clipboard.writeText(url).then(() => {
            setCopiedId(form.id);
            setTimeout(() => setCopiedId(null), 1500);
        }).catch(() => {});
    };

    const handleDelete = async (form) => {
        if (!window.confirm(`Supprimer le formulaire "${form.titre || "Sans titre"}" ?`)) return;
        setDeletingId(form.id);
        try {
            await deleteForm(form.id);
            setForms((prev) => prev.filter((f) => f.id !== form.id));
        } catch (err) {
            setError(err.message || "Impossible de supprimer ce formulaire");
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="forms-list-page">
            <div className="forms-list-header-bar">
                <div>
                    <h1>Formulaires</h1>
                    <p>Créez et gérez vos formulaires de demande de crédit</p>
                </div>
                <button
                    type="button"
                    className="forms-list-new-btn"
                    onClick={() => navigate("/formulaires/nouveau")}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" /><path d="M12 5v14" />
                    </svg>
                    Nouveau formulaire
                </button>
            </div>

            {error && <div className="forms-list-error">{error}</div>}

            <div className="forms-list-table">
                <div className="forms-list-table-header">
                    <span>Nom</span>
                    <span>Canal</span>
                    <span>Lien</span>
                    <span className="forms-list-actions-col">Actions</span>
                </div>

                {loading ? (
                    <div className="forms-list-empty">Chargement...</div>
                ) : forms.length === 0 ? (
                    <div className="forms-list-empty">
                        Aucun formulaire pour l'instant — cliquez sur "Nouveau formulaire" pour en créer un.
                    </div>
                ) : (
                    forms.map((form) => (
                        <div className="forms-list-row" key={form.id}>
                            <span className="forms-list-name">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 7h10" /><path d="M7 11h10" /><path d="M7 15h5" /><path d="M17 15h.01" />
                                </svg>
                                {form.titre || "Sans titre"}
                            </span>
                            <span>
                                <span className="canal-badge">{CANAL_LABELS[form.canal] || form.canal}</span>
                            </span>
                            <span className="forms-list-link">
                                {`/forms/${form.lien}`}
                            </span>
                            <span className="forms-list-actions-col">
                                <a
                                    className="forms-list-icon-btn"
                                    title="Voir le formulaire public"
                                    href={`/forms/${form.lien}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
                                    </svg>
                                </a>
                                <button
                                    type="button"
                                    className="forms-list-icon-btn"
                                    title="Modifier"
                                    onClick={() => navigate(`/formulaires/editer/${form.lien}`)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    className="forms-list-icon-btn"
                                    title="Copier le lien"
                                    onClick={() => handleCopyLink(form)}
                                >
                                    {copiedId === form.id ? "Copié" : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
                                        </svg>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    className="forms-list-icon-btn forms-list-icon-btn-danger"
                                    title="Supprimer"
                                    disabled={deletingId === form.id}
                                    onClick={() => handleDelete(form)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                    </svg>
                                </button>
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default FormsListPage;