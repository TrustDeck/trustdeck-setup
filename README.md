# TrustDeck

**TrustDeck** is an open-source platform for pseudonymization and identity management in medical research. It provides tools for trusted third parties and supports both interactive workflows and integration into existing research infrastructures.

**Documentation: [trustdeck.github.io/trustdeck-setup](https://trustdeck.github.io/trustdeck-setup/)**

This repository serves as a central entry point to the TrustDeck ecosystem, explaining its components and where to find them. It also contains the source of the documentation site.

## Documentation

| Topic | Content |
|---|---|
| [Quickstart](https://trustdeck.github.io/trustdeck-setup/quickstart/) | Run TrustDeck on your machine and create your first pseudonym |
| [Deploy](https://trustdeck.github.io/trustdeck-setup/deploy/) | Run PostgreSQL, Keycloak and the backend in Docker |
| [REST API](https://trustdeck.github.io/trustdeck-setup/rest-api/endpoints/) | Authentication, endpoints and error codes |
| [Java client](https://trustdeck.github.io/trustdeck-setup/java-client/getting-started/) | Set up and use the Java client library |
| [User guide](https://trustdeck.github.io/trustdeck-setup/user/) | Work with the web interface (also in [German](https://trustdeck.github.io/trustdeck-setup/de/user/)) |

The source is in [`site/`](site/). See its [README](site/README.md) for how to run the site locally and edit it.

## Components

TrustDeck combines two core components in a **single backend service**:

- **ACE (Advanced Confidentiality Engine)** handles pseudonymization, including the generation and management of pseudonyms and pseudonymization domains.
- **KING (Key Index of Names and General Identification Numbers)** provides identity and entity management, including the registration and organization of entities within projects.

Both components are implemented in the [TrustDeck Backend](https://github.com/TrustDeck/trustdeck-backend).

An optional [web frontend](https://github.com/TrustDeck/trustdeck-frontend) provides a graphical interface for working with TrustDeck.

## Deployment

TrustDeck supports two deployment options:

| Option | Description |
|---|---|
| **Backend only** | Run TrustDeck as a service and access its functionality through the REST API. |
| **Backend + Frontend** | Add a graphical user interface for interactive use alongside the REST API. |

To try TrustDeck on your machine, follow the [Quickstart](https://trustdeck.github.io/trustdeck-setup/quickstart/). For installation and configuration on a server, see [Deploy](https://trustdeck.github.io/trustdeck-setup/deploy/). To add the web interface, follow the instructions in the [frontend repository](https://github.com/TrustDeck/trustdeck-frontend).

## Using TrustDeck

There are three ways to interact with TrustDeck:

- **Web interface:** Manage projects, entities, and pseudonyms through the graphical [TrustDeck Frontend](https://github.com/TrustDeck/trustdeck-frontend). See the [user guide](https://trustdeck.github.io/trustdeck-setup/user/).
- **REST API:** Integrate TrustDeck into existing applications and data processing pipelines. See the [API reference](https://trustdeck.github.io/trustdeck-setup/rest-api/endpoints/).
- **Java Client Library:** Use the [TrustDeck Client](https://github.com/TrustDeck/trustdeck-client) for convenient programmatic access from Java applications. See [Getting started](https://trustdeck.github.io/trustdeck-setup/java-client/getting-started/).

## Repository Overview

| Repository | Purpose |
|---|---|
| [trustdeck-backend](https://github.com/TrustDeck/trustdeck-backend) | Core service containing ACE, KING, and the REST API |
| [trustdeck-frontend](https://github.com/TrustDeck/trustdeck-frontend) | Optional graphical user interface |
| [trustdeck-client](https://github.com/TrustDeck/trustdeck-client) | Java client library |
| [trustdeck-setup](https://github.com/TrustDeck/trustdeck-setup) | This repository: entry point and source of the documentation site |
| [ace-benchmark](https://github.com/TrustDeck/ace-benchmark) | Performance and scalability benchmarking |
| [trustdeck-website](https://github.com/TrustDeck/trustdeck-website) | Project website and general information |

For more detailed information, see the [documentation](https://trustdeck.github.io/trustdeck-setup/) and the README files in the respective repositories.
