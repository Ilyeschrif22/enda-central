import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useSearchParams } from "react-router-dom";
import Sidebar from "../components/sidebar/sidebar";
import Navbar from "../components/navbar/navbar";
import AddDemandeModal from "../components/add-demande/add-demande-modal";
import PageLoader from "../components/loader/PageLoader";
import "../App.css";

import { API_BASE } from "../config";
import { apiFetch } from "../api/apiClient";

const mapDemandeToRequest = (demande) => ({
  ...demande,
  nomPrenom: `${demande.utilisateur?.nom || ""} ${demande.utilisateur?.prenom || ""}`.trim(),
  telephone: demande.utilisateur?.telephone || "",
  cin: demande.utilisateur?.cin || "",
  dateNaissance: demande.utilisateur?.dateNaissance || "",
  dateEmissionCin: demande.utilisateur?.dateEmissionCin || "",
  adresseDomicile: demande.utilisateur?.adresseDomicile || "",
  canal: demande.canal,
  statut: demande.statut || "NON_SAISIE",
});

const mapEndaTaoToRequest = (demande) => ({
  ...demande,
  dateSaisie: demande.dateCreationDemande || "",
  utilisateur: {
    nom: demande.nomDeFamille || "",
    prenom: demande.prenom || "",
    telephone: demande.numeroTelephone || "",
    cin: demande.cin || "",
    region: demande.gouvernorat || "",
  },
  cin: demande.cin || "",
  montant: demande.montantCreditDemandeDT || "",
  agence: demande.agenceLaPlusProche || "",
  canal: "EndaTao",
  statut: "NON_SAISIE",
  contacte: false,
  joignable: null,
  interesse: null,
});

const Layout = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [searchParams] = useSearchParams();
  const produitFilter = searchParams.get("produit");

  const requestSeqRef = useRef(0);
  const lastFilterRef = useRef(produitFilter);

  const fetchRequests = useCallback(() => {
    // Monotonic id so a stale (out-of-order) response can't overwrite a newer one.
    const seq = ++requestSeqRef.current;

    // Track which filter the fetch was issued for.
    const isEndaTao = produitFilter === "EndaTao";
    const endpoint = isEndaTao
      ? `${API_BASE}/demandes-enda-tao`
      : produitFilter
      ? `${API_BASE}/demandes/produit/${encodeURIComponent(produitFilter)}`
      : `${API_BASE}/demandes`;

    // When switching product, drop the previous product's rows immediately so
    // the table never shows stale data while the new request is in flight.
    if (lastFilterRef.current !== produitFilter) {
      setRequests([]);
      lastFilterRef.current = produitFilter;
    }

    setRefreshing(true);
    return apiFetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`Echec du chargement (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (seq === requestSeqRef.current) {
          setRequests(data.map(isEndaTao ? mapEndaTaoToRequest : mapDemandeToRequest));
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (seq === requestSeqRef.current) setRefreshing(false);
      });
  }, [produitFilter]);

  useEffect(() => {
    if (!hasLoadedOnce) {
      setLoading(true);
      fetchRequests().finally(() => {
        setLoading(false);
        setHasLoadedOnce(true);
      });
    } else {
      fetchRequests();
    }
  }, [fetchRequests]);

  const handleRequestUpdated = (updatedRequest) => {
    const flattened = mapDemandeToRequest(updatedRequest);

    setRequests((prev) => {
      const exists = prev.some((request) => request.id === flattened.id);

      if (!exists) {
        return [flattened, ...prev];
      }

      return prev.map((request) =>
        request.id === flattened.id
          ? { ...request, ...flattened }
          : request
      );
    });
  };

  const handleRequestDeleted = (deletedId) => {
    setRequests((prev) => prev.filter((request) => request.id !== deletedId));
  };

  const handleDemandeCreated = (newDemande) => {
    const flattened = mapDemandeToRequest(newDemande);
    setRequests((prev) => [flattened, ...prev.filter((r) => r.id !== flattened.id)]);
    setIsAddModalOpen(false);
    fetchRequests();
  };

  if (loading) {
    return <PageLoader message="Connexion en cours..." />;
  }

  return (
    <div className="App">
      <div className="dashboard">
        <Sidebar />

        <div className="main-content">
          <Navbar
            title="Dashboard"
            onAddDemande={() => setIsAddModalOpen(true)}
          />

          <main className="content">
            <Outlet
              context={{
                requests,
                readOnly: produitFilter === "EndaTao",
                refreshing,
                onRequestUpdated: handleRequestUpdated,
                onRequestDeleted: handleRequestDeleted,
                onAddDemande: () => setIsAddModalOpen(true),
                onRefreshRequests: () => {
                  fetchRequests();
                },
              }}
            />
          </main>
        </div>
      </div>

      <AddDemandeModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onCreated={handleDemandeCreated}
      />
    </div>
  );
};

export default Layout;
