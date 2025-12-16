# Chat en Temps Réel - NestJS + Socket.IO

Application de chat en temps réel développée avec NestJS et Socket.IO.

## 🚀 Fonctionnalités

- ✅ Chat en temps réel avec WebSocket (Socket.IO)
- ✅ Interface client HTML/JavaScript vanilla
- ✅ Enregistrement des messages en mémoire
- ✅ Support multi-utilisateurs
- ✅ Architecture modulaire NestJS

## 📋 Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn

## 🛠️ Installation

```bash
# Installer les dépendances
npm install
```

## 🏃 Lancement de l'application

```bash
# Mode développement (avec rechargement automatique)
npm run start:dev

# Mode production
npm run build
npm run start:prod
```

L'application sera accessible sur : **http://localhost:3000**

## 📁 Structure du Projet

```
src/
├── messages/
│   ├── chat/
│   │   ├── chat.gateway.ts          # WebSocket Gateway
│   │   └── chat.gateway.spec.ts     # Tests
│   ├── entities/
│   │   └── message.entity.ts        # Entité Message
│   ├── messages.service.ts          # Service de gestion des messages
│   └── messages.module.ts           # Module Messages
├── app.module.ts                    # Module principal
├── app.controller.ts                # Contrôleur principal
├── app.service.ts                   # Service principal
└── main.ts                          # Point d'entrée

public/
├── index.html                       # Interface de chat
└── chat.js                          # Logique client Socket.IO
```

## 🧪 Tester l'Application

1. Ouvrez votre navigateur à l'adresse : **http://localhost:3000**
2. Ouvrez plusieurs onglets pour simuler plusieurs utilisateurs
3. Envoyez des messages et observez la synchronisation en temps réel

## 🔧 Technologies Utilisées

- **NestJS** - Framework backend
- **Socket.IO** - Communication WebSocket
- **TypeScript** - Langage de programmation
- **HTML/JavaScript** - Interface client

## 📝 API WebSocket

### Événements Client → Serveur

- `send_message` : Envoyer un message
  ```javascript
  socket.emit('send_message', { content: 'Bonjour!' });
  ```

### Événements Serveur → Client

- `receive_message` : Recevoir un message
  ```javascript
  socket.on('receive_message', (message) => {
    console.log(message); // { id, content, status, timestamp }
  });
  ```

## 🎯 Entité Message

```typescript
{
  id: number;          // Identifiant unique
  content: string;     // Contenu du message
  status: string;      // Statut (sent, received, etc.)
  timestamp: Date;     // Date de création
}
```

## 📦 Scripts Disponibles

```bash
npm run start          # Démarrer l'application
npm run start:dev      # Démarrer en mode développement
npm run start:prod     # Démarrer en mode production
npm run build          # Compiler le projet
npm run test           # Lancer les tests
npm run lint           # Vérifier le code
```

## 🎨 Interface

L'interface de chat est accessible via deux versions :

1. **Version simple** : http://localhost:3000 (index.html)
2. **Version améliorée** : http://localhost:3000/chat.html (interface avec design moderne)

## 🔐 CORS

CORS est activé pour permettre les connexions WebSocket depuis n'importe quelle origine. En production, il est recommandé de restreindre les origines autorisées.

## 📄 Licence

MIT
