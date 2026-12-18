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

If your application already gets its tokens elsewhere, for example from Spring Security, a secrets vault or an API gateway, give the client an `AccessTokenProvider` instead of Keycloak credentials. The client then calls it before each request. Use this also with clients older than 2.3.0, which have no built-in client credentials grant.

The provider must return a current bearer token whenever `getAccessToken()` is called. The audience requirement from step 2 applies to these tokens too.

This example gets a token for a service account with the client credentials grant, using only the JDK's HTTP client:

```java title="src/main/java/example/TokenProviderExample.java"
package example;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.trustdeck.client.AccessTokenProvider;
import org.trustdeck.client.TrustDeckClient;

public class TokenProviderExample {
    public static void main(String[] args) {
        AccessTokenProvider tokenProvider = () -> clientCredentialsToken(
            System.getenv("TRUSTDECK_KEYCLOAK_URL"),
            System.getenv("TRUSTDECK_REALM"),
            System.getenv("TRUSTDECK_CLIENT_ID"),
            System.getenv("TRUSTDECK_CLIENT_SECRET"));
        TrustDeckClient trustdeck = new TrustDeckClient(System.getenv("TRUSTDECK_SERVICE_URL"), tokenProvider);

        System.out.println("Projects: " + trustdeck.projects().getAll().size());
    }

    // Requests a new token on every call. Cache it until shortly before it expires in real applications.
    static String clientCredentialsToken(String keycloakUrl, String realm, String clientId, String clientSecret) {
        String form = "grant_type=client_credentials"
            + "&client_id=" + URLEncoder.encode(clientId, StandardCharsets.UTF_8)
            + "&client_secret=" + URLEncoder.encode(clientSecret, StandardCharsets.UTF_8);
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create(keycloakUrl + "/realms/" + realm + "/protocol/openid-connect/token"))
            .header("Content-Type", "application/x-www-form-urlencoded")
            .POST(HttpRequest.BodyPublishers.ofString(form))
            .build();
        try {
            HttpResponse<String> response = HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
            return new ObjectMapper().readTree(response.body()).get("access_token").asText();
        } catch (Exception e) {
            throw new IllegalStateException("Could not get a token from Keycloak", e);
        }
    }
}
```

With client 2.3.0 or newer and a Keycloak service account, the built-in grant from [step 3](#with-a-service-account) does the same and also caches the token.

## Next steps

- [Usage](/trustdeck-setup/java-client/usage/): project scopes, pseudonyms, searching, de-pseudonymization, entities, statistics
- [Permissions](/trustdeck-setup/java-client/permissions/)
- [Javadoc](https://javadoc.io/doc/org.trustdeck/client)
- [Client repository](https://github.com/TrustDeck/trustdeck-client): source and a complete example (`mvn clean compile exec:java`)
