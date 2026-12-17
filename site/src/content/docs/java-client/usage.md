---
title: Usage
description: Project scopes, pseudonyms, searching, de-pseudonymization, domains, entities and statistics with the Java client.
---

## Project scopes

Since client 2.0.0, project-scoped resources are reached through an immutable `ProjectScope`. Calling `client.project("abbr")`, or navigating from that scope, makes no HTTP request and does not acquire a token. A scope keeps its original abbreviation after a project rename. `scope.get("other")` is the approved convenience lookup and does not rebind the scope.

```java
ProjectScope research = trustdeck.project("research");
research.domains();          // domains of the project
research.pseudonyms("dom");  // pseudonyms in one domain
research.entities("patient");// entities of one entity type
```

## Projects

```java
Project project = Project.builder()
    .name("Research project")
    .abbreviation("research")
    .storeEntities(true)
    .storePseudonyms(true)
    .build();
trustdeck.projects().create(project);
```

`trustdeck.projects().getAll()` lists the projects the user may read. `getAll(true)` lists all projects and requires the global `project:list-all` permission.

## Pseudonyms

The client offers three ways to create a pseudonym:

```java
// From an identifier item
IdentifierItem identifierItem = IdentifierItem.builder()
    .identifier("TestID1")
    .idType("TestType")
    .build();
Pseudonym created1 = research.pseudonyms("research-domain").create(identifierItem, false);

// Directly from an identifier and identifier type
Pseudonym created2 = research.pseudonyms("research-domain").create("TestID2", "TestType", false);

// With additional validity information
Pseudonym pseudonym = Pseudonym.builder()
    .identifierItem(IdentifierItem.builder()
        .identifier("TestID3")
        .idType("TestType")
        .build())
    .validFrom(LocalDateTime.now())
    .validityTime("1 week")
    .build();
Pseudonym created3 = research.pseudonyms("research-domain").create(pseudonym, false);

Pseudonym read = research.pseudonyms("research-domain").get(created1.getPsn());
```

The same services can also be used to read, update, search and delete these resources.

### Read all pseudonyms of a domain

`streamBatch` reads a whole domain page by page and holds only one page in memory. Close the stream when you are done:

```java
try (Stream<Pseudonym> all = research.pseudonyms("research-domain").streamBatch(1000)) {
    all.forEach(pseudonym -> System.out.println(pseudonym.getPsn()));
}
```

`getBatchPage(cursor, size)` reads a single page. Start with the cursor `null` and pass the `nextCursor` of each page to get the next one. It is `null` on the last page:

```java
String cursor = null;
do {
    CursorPage<Pseudonym> page = research.pseudonyms("research-domain").getBatchPage(cursor, 1000);
    page.items().forEach(pseudonym -> System.out.println(pseudonym.getPsn()));
    cursor = page.nextCursor();
} while (cursor != null);
```

With the size `null`, the backend's default page size is used (1,000). Both methods need client 2.2.0 and backend v2.8.0 or newer. They replace `getBatch()`, which was removed in client 2.2.0.

## Search

Pseudonym and entity searches return one page at a time. Pages are counted from 0:

```java
SearchResultPage<Pseudonym> pseudonyms = research.pseudonyms("research-domain").searchPage("RD-12", 0, 20);
SearchResultPage<Entity> patients = research.entities("patient")
    .searchPage("*", 0, 50, null, "attribute:familyName", "asc");
```

The backend counts matches only up to a limit (10,000 by default). If more match, `numberOfMatchesExceedsSearchLimit()` is `true` and `total()` is not the full number.

The longer variant also takes these parameters. `null` selects the default:

| Parameter | Values |
|---|---|
| `match` | `prefix` (default) or `contains` |
| `sort` for pseudonyms | `pseudonym`, `identifier` or `idType` |
| `sort` for entities | `relevance`, `trustDeckId`, `createdAt`, `updatedAt` or `attribute:<path>`, e.g. `attribute:address.city` |
| `direction` | `asc` or `desc` |

Sorting entities by an attribute fails with `422` if more entities match than the count limit, unless the attribute has `"sortIndex": true` in the type definition.

The paged search needs client 2.2.0 or newer, for entities also backend v2.9.0.

## De-pseudonymize

These operations are for applications that show pseudonymized data and let authorized users reveal the original identities. They need client 2.3.0 and backend v2.11.0 or newer.

`lookup` resolves many pseudonyms of one domain in a single request. Unknown values are left out of the result. The number of values per request is limited by the backend's batch length (50,000 by default):

```java
List<Pseudonym> found = research.pseudonyms("research-domain").lookup(List.of("RD-1", "RD-2"));
```

It requires `pseudonym:read` on the domain.

`getByPseudonym` returns the entity a pseudonym belongs to. The pseudonym can be in the domain associated with the entity type, or in a domain linked to it through a [pseudonym chain](/trustdeck-setup/concepts/#cross-domain-pseudonym-linking):

```java
Entity patient = research.entities("patient").getByPseudonym("research-domain", "RD-1");
```

It requires `entity:read` on the entity type and `pseudonym:read` on the given domain. For a linked domain, it also requires `pseudonym:link` on that domain, and `pseudonym:read` and `pseudonym:link` on the associated domain.

## Act for an end user

When an application calls TrustDeck with its own account, the audit trail only shows that account. `onBehalfOf` returns a view of the client that also names the end user in the audit trail:

```java
List<Pseudonym> found = trustdeck.onBehalfOf("jane.doe")
    .project("research").pseudonyms("research-domain").lookup(List.of("RD-1", "RD-2"));
```

The view shares connections and tokens with the original client, so you can create one per request. The name is only informational and does not change any permissions, see [Acting for an end user](/trustdeck-setup/rest-api/authentication/#acting-for-an-end-user). It needs client 2.3.0 and backend v2.11.0 or newer.

## Domains

```java
Domain domain = research.domains().create(Domain.builder()
    .name("research-domain")
    .prefix("RD")
    .build());
```

Project domains expose `getAll()` as `List<ProjectDomain>` summaries from the project route. Their `search(query)` method is deliberately an unfiltered alias of global `client.domains().search(query)` and adds no project query parameter.

For domain create and update calls, a missing `projectAbbreviation` is filled in on a copied payload. Blank or conflicting values are rejected locally. Case-insensitive matching preserves the caller's supplied value. This context does not prove or enforce domain ownership. Backend authorization remains authoritative.

## Entities

Entities are scoped by project and entity type. Build JSON payload data with Jackson and use a project entity type when creating entities:

```java
ObjectMapper mapper = new ObjectMapper();
Entity entity = new Entity();
entity.setData(mapper.valueToTree(Map.of("givenName", "Ada", "familyName", "Lovelace")));

Entity created = research.entities("patient").create(entity);
```

## Statistics

```java
ProjectStatistics projectStatistics = trustdeck.project("research").getStatistics();
SystemStatistics systemStatistics = trustdeck.system().getStatistics();
```

Project statistics always contain the entity and pseudonym counts. The backend reads them from counters, so they are exact without scanning tables. `getStatistics(true)` on a project scope is not needed. The backend ignores the flag.

System statistics report PostgreSQL's live-row estimates by default (`recordCountExact = false`) together with a running insert counter per table (`insertedRecordCount`). Only the pseudonym table is always counted exactly. Request exact counts for all tables when needed. This scans the tables and can take long:

```java
SystemStatistics exactSystem = trustdeck.system().getStatistics(true);
```

Project statistics requires `project:statistics` on the selected project. System statistics requires the global `system:statistics` permission.
