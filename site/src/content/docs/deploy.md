---
title: Deploy
description: Run PostgreSQL, Keycloak and the backend in Docker.
---

TrustDeck is typically deployed as three services:

- **trustdeck-backend** (Spring Boot application)
- **trustdeck-postgresql** (database)
- **trustdeck-keycloak** (OIDC provider)

Additionally, a [frontend](https://github.com/TrustDeck/trustdeck-frontend) can be added as a fourth service.

In **prod-like mode**, PostgreSQL, Keycloak and the backend all run via Docker Compose. The backend runs as a container built from the packaged JAR. To try TrustDeck on your machine, use the [Quickstart](/trustdeck-setup/quickstart/) (dev mode) instead.

## Prerequisites

- Docker with the Compose plugin
- Java 21 and Maven (the script builds the backend JAR)
- `python3` and `curl` for the permission script

## 1. Clone and configure

```bash
git clone https://github.com/TrustDeck/trustdeck-backend.git
cd trustdeck-backend
cp trustdeck.env.template trustdeck.env
```

Fill in `trustdeck.env`. Every variable is described in the template.

### Certificates

The Keycloak image imports four certificate files into its trust store at build time. Set their paths in `trustdeck.env`:

- `CHAIN_PEM_PATH`
- `RSA_CRT_PATH`
- `ECC_CRT_PATH`
- `ORGANIZATION_CA_PEM_PATH`

The paths are **relative to the repository root**, because the files are copied into the image. The build fails if a file is missing.

### Keycloak URLs

| Variable | Used for | Example |
|---|---|---|
| `KEYCLOAK_SERVER_URI` | How the backend reaches Keycloak inside the Docker network | `http://trustdeck-keycloak:8081/auth` |
| `KEYCLOAK_HOSTNAME` | Keycloak's public URL. The backend accepts only tokens whose issuer is `KEYCLOAK_HOSTNAME/realms/<realm>`. | `https://your.server.com/auth` |
| `KEYCLOAK_RELATIVE_PATH` | Path Keycloak is served under | `/auth` |

`KEYCLOAK_REALM_NAME` names the realm TrustDeck uses, for example `production`. If the realm does not exist, Keycloak creates it on every start, with two clients:

- `trustdeck`, the backend's confidential client, with the client secret `KEYCLOAK_CLIENT_SECRET`
- `frontend`, the public client of the [frontend](https://github.com/TrustDeck/trustdeck-frontend). Set `TRUSTDECK_FRONTEND_URL` to the frontend's public URL, for example `https://your.server.com`. Its redirect URIs and web origins are derived from it. Without it, they are relative to Keycloak's own host.

An existing realm is never changed, even if these settings change later.

## 2. Start prod-like mode

```bash
./trustdeck.sh prod start
```

The script:

1. creates the external Docker network `trustdeck` if it does not exist,
2. starts PostgreSQL first, because the jOOQ code generation in the Maven build needs the database on `localhost:5432`,
3. builds the backend JAR (`mvn clean package -DskipTests`),
4. builds and starts Keycloak and waits until it is healthy,
5. builds and starts the backend container.

It is done when it prints `Production stack is up`. Check it with:

```bash
curl http://localhost:8080/api/health
```

## 3. Grant the first administrator

Create the administrator's user in Keycloak, then grant them all global permissions:

```bash
./src/main/resources/scripts/addInitialAdminUser.sh --username <keycloak-username>
```

The script restarts the backend container afterwards so that cached permissions are dropped. Rerunning it extends the permissions of that user.

## 4. Replace the temporary administrator

On the first start, Keycloak creates the realm named in `KEYCLOAK_REALM_NAME` from the realm template in the backend repository. It also creates an administrator in the `master` realm from `KEYCLOAK_BOOTSTRAP_ADMIN_USERNAME` and `KEYCLOAK_BOOTSTRAP_ADMIN_PASSWORD`. Keycloak marks this account as temporary and shows a warning in the admin console until it is replaced.

:::caution
Before the installation can be reached from the network:

- In the `master` realm, create your own administrator with the role `admin`, log in with it, and delete the temporary one.
- Check that `KEYCLOAK_CLIENT_SECRET` in `trustdeck.env` is your own value and not the one from the example file.
:::

On every start, `trustdeck.sh` checks that the realm `KEYCLOAK_REALM_NAME` and the client `KEYCLOAK_CLIENT_ID` exist, and stops with an explanation if one is missing. It logs in with the temporary administrator for the client check. Once that account is deleted, it prints a warning instead, which you can ignore.

## Stop

```bash
./trustdeck.sh prod stop
```

## Restrict the published ports

The compose files publish PostgreSQL (`5432`), Keycloak (`8081`, `8443`, `9000`) and the backend (`8080`) on all network interfaces of the server. Docker opens these ports past host firewalls such as `ufw`, so they are reachable from the network even if the firewall blocks them.

:::caution
If the reverse proxy runs on the same server, publish the ports on `127.0.0.1` only. In `docker/docker-compose.prod.yml` and `docker/docker-compose.app.yml`, prefix each port mapping:

```yaml
ports:
  - "127.0.0.1:5432:5432"
```

The startup script and the reverse proxy reach the services through `127.0.0.1`. Keep the change when you update the backend repository. Changing the defaults is planned in [trustdeck-backend#163](https://github.com/TrustDeck/trustdeck-backend/issues/163).
:::

## Set up your reverse proxy

If required, set up your reverse proxy (e.g. nginx, Apache).

Exemplary nginx configuration that assumes Keycloak on port `8081` and the application on port `8080`:

```nginx
server {
    listen 443 ssl;
    server_name your.server.com alias.server.com;

    ssl_certificate     /path/to/server/certificates/chain.pem;
    ssl_certificate_key /path/to/server/certificates/privatekey.pem;

    # Optional (performance): OCSP stapling (needs a resolver configured)
    ssl_stapling on;
    ssl_stapling_verify on;

    ssl_prefer_server_ciphers on;
    ssl_session_cache   shared:SSL:10m;
    ssl_session_timeout 10m;

    proxy_set_header X-Forwarded-Proto https;
    proxy_set_header Host              $host;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Host  $host;
    proxy_set_header X-Forwarded-Port  443;
    proxy_redirect off;

    # Optional: fail-fast defaults, keep connection open longer
    keepalive_timeout 100;
    proxy_connect_timeout 3;
    proxy_send_timeout    3;
    proxy_read_timeout    3;

    location /api {
        proxy_pass http://127.0.0.1:8080/api;
        proxy_read_timeout 30;
    }

    location /swagger-ui {
        proxy_pass http://127.0.0.1:8080/swagger-ui;
    }

    location /v3/api-docs {
        proxy_pass http://127.0.0.1:8080/v3/api-docs;
    }

    # Keycloak is served under /auth (KEYCLOAK_RELATIVE_PATH). proxy_pass without a
    # path passes the request path to Keycloak unchanged.
    location /auth/ {
        proxy_pass http://127.0.0.1:8081;
    }

    # Optional: allow the Keycloak admin console only from your internal network
    # location /auth/admin/ {
    #     allow 10.0.0.0/8;
    #     deny  all;
    #     proxy_pass http://127.0.0.1:8081;
    # }

    # Readiness of Keycloak, from its management port
    location = /health {
        proxy_pass http://127.0.0.1:9000/auth/health/ready;
    }

    # Optional: forward all other requests to the frontend (if also available, assumed to be on port 8082)
    location / {
        proxy_pass http://127.0.0.1:8082/;
    }

    error_log  /var/log/nginx/error.log  error;
    access_log /var/log/nginx/access.log combined;
}
```

:::note
Remember to set the URIs in the environment file accordingly.
:::

## Add the frontend

The [frontend](https://github.com/TrustDeck/trustdeck-frontend) runs as its own container. The nginx example above forwards every request that isn't for the backend or Keycloak to it.

```bash
git clone https://github.com/TrustDeck/trustdeck-frontend.git
cd trustdeck-frontend
cp config/environment/trustdeck-frontend.env.example config/environment/trustdeck-frontend.env
```

Set the public URLs in `config/environment/trustdeck-frontend.env`. With the nginx example above and the realm `production`:

| Variable | Example |
|---|---|
| `API_BASE_URL` | `https://your.server.com/api` |
| `AUTHORITY_URL` | `https://your.server.com/auth/realms/production` |
| `AUTHORITY_CLIENT` | `frontend` |
| `AUTHORITY_REDIRECT_URI` | `https://your.server.com/callback` |
| `AUTHORITY_SILENT_URI` | `https://your.server.com/silent-renew.html` |
| `ACCOUNT_CONSOLE_URL` (optional) | `https://your.server.com/auth/realms/production/account/` |

Then build and start it. It listens on `127.0.0.1:8082`:

```bash
docker compose -f docker/compose.yml up --build --force-recreate -d
```

The container reads these settings when it starts, so restart it after changing them.

A realm created by backend v2.13.4 or later already has the client `frontend`. Its redirect URIs come from `TRUSTDECK_FRONTEND_URL` (see [Keycloak URLs](#keycloak-urls)). If that was empty, they are relative to Keycloak's host, which fits the nginx example above. For a realm created earlier or by hand, create the client as described in the frontend's [README](https://github.com/TrustDeck/trustdeck-frontend#keycloak-client).

:::caution
If the login page says "The sign-in service could not be reached", check that `AUTHORITY_URL` names an existing realm. Keycloak answers requests for a missing realm without CORS headers, so the browser reports a network error instead of a 404. This command must print `200`:

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://your.server.com/auth/realms/production/.well-known/openid-configuration
```
:::

## Quick checks

See the container state:

```bash
docker ps -a
```

Logs:

```bash
docker logs trustdeck-postgresql
docker logs trustdeck-keycloak
docker logs trustdeck-backend
```

## Administration endpoints

Two endpoints are intended for operators only and require global permissions:

- [`DELETE /api/tables/{tableName}`](/trustdeck-setup/rest-api/reference/operations/cleartable/) empties a TrustDeck data table (`table:delete`).
- [`DELETE /api/roles/{domainName}`](/trustdeck-setup/rest-api/reference/operations/deletedomainrightsandroles/) removes the caller's own permissions on a domain (`roles:delete`).
