---
title: Getting started with the Java client
description: Add the client library, configure Keycloak, and make your first calls.
---

The TrustDeck client gives Java applications synchronous access to domains, pseudonyms, projects, project images, entity types, entities, permissions, users and health.

## Requirements

- Java 21 or newer
- A running TrustDeck backend. For a local one, follow the [Quickstart](/trustdeck-setup/quickstart/) up to step 4.

The client and backend use independent version numbers.

<!-- For agents: these pages were last checked with client 2.3.0 against backend v2.12.2. Update the dependency version below and in quickstart.mdx with each client release. -->

## Requirements

- Java 21 or newer
- In Spring applications: Spring Framework 6.1 or newer, i.e. Spring Boot 3.2 or newer. Spring Boot 4 is supported since client 2.3.0.

The client reads and writes JSON with its own Jackson 2 `ObjectMapper`, so it also works in applications that use Jackson 3.

## 1. Add the dependency

Released versions are obtained from Maven Central and do not require repository-specific credentials.

```xml
<dependency>
  <groupId>org.trustdeck</groupId>
  <artifactId>client</artifactId>
  <version>2.3.0</version>
</dependency>
```

The client logs through SLF4J but brings no logging backend. Without one you see `SLF4J(W): No SLF4J providers were found` once at startup. Add your application's logging backend, e.g. `slf4j-simple` or Logback.

## 2. Prepare Keycloak

The client gets its tokens from Keycloak in one of two ways:

| Grant | Authenticates as | Use it for |
|---|---|---|
| **Password** (default) | a Keycloak user with user name and password | scripts and tools that act as a user |
| **Client credentials** (since client 2.3.0) | the service account of a Keycloak client | technical integrations, e.g. another application's backend |

The configured Keycloak client must:

- have a **client secret** (**Client authentication** is on),
- allow **Direct Access Grants** for the password grant, or **Service accounts** for client credentials,
- put `trustdeck` into the token's audience. Since backend v2.4.0, TrustDeck only accepts access tokens whose `aud` claim contains `trustdeck`. Add an audience mapper to the configured Keycloak client: in the admin console, open **Clients → your client → Client scopes → your-client-dedicated**, choose **Configure a new mapper → Audience**, set **Included Client Audience** to `trustdeck`, and enable **Add to access token**. Without it, every request fails with `401 Unauthorized`.

The client `trustdeck` in the example realm `development` of the dev setup already meets all of these.

The configured user or service account must have the TrustDeck permissions required by the operations being performed. For a local test with the password grant:

1. Create a user in the realm `development` with a password that is not temporary, for example in the Keycloak admin console (`http://localhost:8081`).
2. Give the user permissions with the bootstrap script, as in [Quickstart step 4](/trustdeck-setup/quickstart/#4-give-yourself-permissions), using this user name.

For client credentials, give the permissions to the user `service-account-<client-id>`. The user search does not necessarily list service accounts. In that case, take the user ID from the client's **Service account roles** tab in the Keycloak admin console or from the `sub` claim of a token.

## 3. Configure the client

Load the settings from environment variables or a secrets manager.

### With a user name and password

```java
TrustDeckClientConfig config = TrustDeckClientConfig.builder()
    .serviceUrl(System.getenv("TRUSTDECK_SERVICE_URL"))
    .keycloakUrl(System.getenv("TRUSTDECK_KEYCLOAK_URL"))
    .realm(System.getenv("TRUSTDECK_REALM"))
    .clientId(System.getenv("TRUSTDECK_CLIENT_ID"))
    .clientSecret(System.getenv("TRUSTDECK_CLIENT_SECRET"))
    .userName(System.getenv("TRUSTDECK_USERNAME"))
    .password(System.getenv("TRUSTDECK_PASSWORD"))
    .build();
TrustDeckClient trustdeck = new TrustDeckClient(config);
```

### With a service account

```java
TrustDeckClientConfig config = TrustDeckClientConfig.clientCredentials(
    System.getenv("TRUSTDECK_SERVICE_URL"),
    System.getenv("TRUSTDECK_KEYCLOAK_URL"),
    System.getenv("TRUSTDECK_REALM"),
    System.getenv("TRUSTDECK_CLIENT_ID"),
    System.getenv("TRUSTDECK_CLIENT_SECRET"));
TrustDeckClient trustdeck = new TrustDeckClient(config);
```

The client requests a new token shortly before the current one expires.

### Variables

| Variable | Meaning | Dev setup |
|---|---|---|
| `TRUSTDECK_SERVICE_URL` | URL of the TrustDeck backend | `http://localhost:8080` |
| `TRUSTDECK_KEYCLOAK_URL` | Base URL of the Keycloak server | `http://localhost:8081` |
| `TRUSTDECK_REALM` | Keycloak realm | `development` |
| `TRUSTDECK_CLIENT_ID` | Keycloak client ID | `trustdeck` |
| `TRUSTDECK_CLIENT_SECRET` | Keycloak client secret | `KEYCLOAK_CLIENT_SECRET` from `trustdeck.env` |
| `TRUSTDECK_USERNAME`, `TRUSTDECK_PASSWORD` | Keycloak user, only for the password grant | the user from step 2 |

## 4. Make your first calls

```java
trustdeck.projects().create(Project.builder()
    .name("Study A")
    .abbreviation("study-a")
    .build());
ProjectScope studyA = trustdeck.project("study-a");

Domain domain = studyA.domains().create(Domain.builder()
    .name("study-a-patients")
    .prefix("SA-")
    .build());

Pseudonym psn = studyA.pseudonyms(domain.getName()).create("4711", "patient-number", false);
Pseudonym read = studyA.pseudonyms(domain.getName()).get(psn.getPsn());
```

`trustdeck.project("study-a")` makes no HTTP request. It only selects the project for the following calls. Domains created through a project scope get the project's abbreviation automatically.

Whoever creates a project or domain gets all permissions on it. Another user or a service account gets `403` on these resources until they are given permissions. See [Permissions](/trustdeck-setup/java-client/permissions/).

## Other token flows

Applications that acquire tokens through another OAuth flow can provide an `AccessTokenProvider` instead of Keycloak credentials:

```java
AccessTokenProvider tokenProvider = () -> acquireTokenFromApplicationAuthentication();
TrustDeckClient trustdeck = new TrustDeckClient("https://trustdeck.example.com", tokenProvider);
```

The provider must return a current bearer token whenever `getAccessToken()` is called. The audience requirement from step 2 applies to these tokens too.

## Next steps

- [Usage](/trustdeck-setup/java-client/usage/): project scopes, pseudonyms, searching, de-pseudonymization, entities, statistics
- [Permissions](/trustdeck-setup/java-client/permissions/)
- [Javadoc](https://javadoc.io/doc/org.trustdeck/client)
- [Client repository](https://github.com/TrustDeck/trustdeck-client): source and a complete example (`mvn clean compile exec:java`)
