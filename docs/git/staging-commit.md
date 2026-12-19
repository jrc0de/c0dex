# Staging et commit

## Les trois zones de Git

Git manipule trois zones : on modifie des fichiers dans le répertoire de travail, on les ajoute à l'index (_staging_), puis on enregistre l'index dans le dépôt (_commit_). Un commit n'enregistre donc pas tout ce qui a changé, mais uniquement ce qui a été ajouté à l'index. Cela permet de découper son travail en commits cohérents.

| Zone                   | Rôle                                                               | Commande associée |
| ---------------------- | ------------------------------------------------------------------ | ----------------- |
| Répertoire de travail  | Les fichiers tels qu'on les modifie                                | –                 |
| Index (_staging area_) | Les modifications préparées pour le prochain commit                | `git add`         |
| Dépôt                  | Les modifications validées, conservées dans l'historique du projet | `git commit`      |
