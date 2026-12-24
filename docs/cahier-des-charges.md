# Cahier des charges – Projet de développement web

Le projet est une application web qui permet à un professeur d’organiser les créneaux d’examen de ses étudiants. Les outils qu’il a testés, comme Calendly ou celui de Microsoft, ne sont pas assez flexibles pour les pauses, les jours et la durée des créneaux.

Le professeur crée ses créneaux et invite ses étudiants, qui indiquent leurs préférences. Le système propose ensuite une répartition équitable, sans avantager les premiers inscrits. Le professeur peut la modifier avant de la valider.

1. L’attribution des créneaux ne doit pas suivre le principe du « premier arrivé, premier servi » : le système doit être équitable.
2. Le professeur doit pouvoir prévoir des pauses dans son horaire :
   - une pause toutes les heures ;
   - une pause après chaque série de 3 examens ;
   - une pause entre deux heures précises.
3. Le nombre de créneaux doit être au moins égal au nombre d’étudiants, afin que chacun puisse s’inscrire. Si ce n’est pas le cas, par exemple à cause d’un trop grand nombre de pauses, le système affiche une erreur. Le professeur ne peut pas ouvrir les inscriptions tant qu’il n’a pas adapté son planning pour ajouter des créneaux.
4. Le professeur doit pouvoir choisir précisément les jours d’examen et définir une plage horaire pour chacun (par exemple, de 18 h à 21 h). Pour ne pas ressaisir les mêmes horaires, il peut les dupliquer sur d’autres jours sélectionnés dans un agenda, ou définir une récurrence.
5. Le professeur doit pouvoir définir des créneaux de durée flexible, sans être limité à des durées imposées comme 30 minutes ou 1 heure.
6. Pour chaque jour d’examen, le professeur indique si les examens ont lieu en présentiel ou en distanciel. Cette information est visible par les étudiants.
7. Pour chaque créneau, l’étudiant peut indiquer sa préférence : « oui » (par défaut), « oui si nécessaire » ou « non ». Aucun minimum n’est exigé : un créneau lui sera attribué dans tous les cas, même s’il n’a indiqué aucune préférence. Le système attribue les créneaux en tenant compte des préférences de tous les étudiants. En cas de conflit, il tire au sort.
8. Le système propose automatiquement un planning. Le professeur l’analyse, peut modifier les attributions (assigner lui-même un créneau à un étudiant, le même ou un autre), puis le valide. Si le professeur modifie le créneau attribué à un étudiant, celui-ci est prévenu par mail.
9. Les étudiants peuvent échanger leurs créneaux entre eux. Pour cela, ils peuvent consulter le planning. Le professeur peut désactiver cette possibilité. *(À confirmer.)*
10. Après l’inscription des étudiants, le professeur peut encore ajouter des créneaux manuellement.
11. La session d’inscription est limitée dans le temps, avec une date d’ouverture et une date de fin, comme une remise de devoir sur Moodle. Tant que la session est ouverte, l’étudiant peut modifier ses choix de créneaux.
12. À l’ouverture de la session d’inscription, et pas avant, un lien d’invitation est envoyé uniquement aux étudiants éligibles. Ce lien leur donne accès aux créneaux. Si l’étudiant n’a pas encore de compte, il est invité à en créer un.
13. Le professeur importe un fichier CSV contenant le nom, le prénom et l’adresse mail des étudiants éligibles (liste blanche). Le système vérifie la structure du fichier. Si elle n’est pas correcte, par exemple s’il y a des données en trop ou dans un ordre différent, il affiche une erreur.
14. L’utilisateur se connecte avec son adresse mail EPHEC et un mot de passe. Seules les adresses EPHEC sont acceptées. Après sa création, le compte doit être activé.
15. Le site doit pouvoir être utilisé par d’autres écoles. La validation des adresses mail ne doit donc pas être écrite en dur dans le code (par exemple « contient ephec »), mais s’adapter à chaque école. Une possibilité : se baser sur le format de l’adresse mail du professeur. *(À confirmer : adresses EPHEC uniquement, ou aussi celles d’autres écoles ?)*
16. L’étudiant peut se désinscrire d’un créneau tant que celui-ci n’a pas commencé. Le créneau redevient alors libre et le professeur est prévenu par mail.
17. Lorsque le professeur valide les attributions, le système génère un PDF avec l’horaire complet des créneaux attribués.
18. Le professeur peut générer un rapport sur la satisfaction et l’insatisfaction des étudiants par rapport aux créneaux qui leur ont été attribués.
19. L’algorithme reçoit la liste des étudiants avec leurs préférences et optimise l’attribution des créneaux. Si c’est trop compliqué, une version simplifiée est possible : un tirage au sort à partir de la liste. La bibliothèque OptaPlanner peut aider à gérer les contraintes de planning.
20. L’envoi des mails est simulé, sans envoi réel, à l’aide d’un faux serveur SMTP (Fake SMTP).

## Fonctionnalités bonus

- Si un créneau se libère et qu’il faisait partie des préférences d’un autre étudiant, il est proposé à ce dernier, qui peut l’accepter ou le refuser.
- Un administrateur, au niveau de l’école, peut gérer plusieurs examens et plusieurs professeurs.
- Le professeur peut ajouter les créneaux et leurs attributions à l’agenda de son adresse mail de l’école, grâce à un fichier ICS généré par le système.

## Exigences non fonctionnelles

- **Sécurité :** l’application doit être sécurisée.
- **Performance :** ce n’est pas une priorité, mais l’application ne doit pas être trop lente, par exemple pour générer le planning.
- **Facilité d’utilisation :** l’application doit être simple et agréable à utiliser.
