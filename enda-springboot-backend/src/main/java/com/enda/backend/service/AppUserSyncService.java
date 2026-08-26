package com.enda.backend.service;

import com.enda.backend.entity.AppUser;
import com.enda.backend.repository.AppUserRepository;
import lombok.RequiredArgsConstructor;
import org.keycloak.representations.idm.UserRepresentation;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppUserSyncService {

    private final KeycloakAdminService keycloakAdminService;
    private final AppUserRepository appUserRepository;

    @Scheduled(fixedRate = 300000)
    @Transactional
    public void syncUsers() {
        List<UserRepresentation> keycloakUsers = keycloakAdminService.getUsers();

        for (UserRepresentation kcUser : keycloakUsers) {
            try {
                AppUser appUser = appUserRepository.findByKeycloakId(kcUser.getId())
                        .or(() -> appUserRepository.findByUsername(kcUser.getUsername()))
                        .orElseGet(AppUser::new);

                applyUserFields(appUser, kcUser);

                try {
                    appUserRepository.saveAndFlush(appUser);
                } catch (DataIntegrityViolationException e) {
                    AppUser existing = appUserRepository.findByUsername(kcUser.getUsername())
                            .orElseGet(() -> appUserRepository.findByKeycloakId(kcUser.getId())
                                    .orElseThrow(() -> e));

                    applyUserFields(existing, kcUser);
                    appUserRepository.save(existing);
                }
            } catch (Exception e) {
                System.err.println("Echec sync user " + kcUser.getUsername() + ": " + e.getMessage());
            }
        }
    }

    private void applyUserFields(AppUser appUser, UserRepresentation kcUser) {
        appUser.setKeycloakId(kcUser.getId());
        appUser.setUsername(kcUser.getUsername());
        appUser.setEmail(kcUser.getEmail());
        appUser.setFirstName(kcUser.getFirstName());
        appUser.setLastName(kcUser.getLastName());

        if (kcUser.getAttributes() != null && kcUser.getAttributes().containsKey("agence")) {
            appUser.setAgence(kcUser.getAttributes().get("agence").stream().findFirst().orElse(null));
        }

        try {
            List<String> roles = keycloakAdminService.getUserRoles(kcUser.getId());
            appUser.setRoles(String.join(",", roles));
        } catch (Exception e) {
            System.err.println("Echec récupération rôles pour " + kcUser.getUsername());
            e.printStackTrace();
        }

        appUser.setLastSyncedAt(Instant.now());
    }
}