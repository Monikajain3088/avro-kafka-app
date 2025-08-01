# Kafka + Avro + Schema Registry Node.js Project (with Docker)

This project demonstrates a complete setup for:
- A **Node.js (TypeScript)** Kafka Producer and Consumer
- **Avro serialization** using Confluent Schema Registry
- Running **Kafka**, **Zookeeper**, and **Schema Registry** using Docker

---

## 🚀 Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop)
- [Node.js](https://nodejs.org/)
- [JetBrains Rider](https://www.jetbrains.com/rider/) or any IDE
- (Optional) Proxy setup for npm if working behind a corporate proxy

---

## 🛠️ Step-by-Step Setup

### 1. Create a Project Folder (Outside Rider)

```bash
mkdir avro-kafka-app
cd avro-kafka-app
```

### 2. Initialize Node.js Project

```bash
npm init -y
```

### 3. Install Dependencies

#### Runtime
```bash
npm install kafkajs @kafkajs/confluent-schema-registry avsc
```

#### Dev Tools
```bash
npm install --save-dev typescript @types/node
```

### 4. Create TypeScript Config

```bash
npx tsc --init
```

Update the generated `tsconfig.json` as needed (target ES2019, outDir = "dist", etc).

### 5. Add Source Files

```bash
mkdir src
touch src/producer.ts
touch src/consumer.ts
```

Add your producer and consumer logic into those files.

### 6. Compile TypeScript

```bash
npx tsc
```

### 7. Run the Consumer

```bash
node dist/consumer.js
```

You can run the producer in a similar way:

```bash
node dist/producer.js
```

---

## 🐳 Running Kafka and Schema Registry with Docker

Start the required services using Docker Compose:

```bash
docker-compose up -d
```

Make sure your `docker-compose.yml` includes Kafka, Zookeeper, and Schema Registry.

---

## 🧪 What This Project Demonstrates

- A **KafkaJS-based producer and consumer**
- **Avro schema registration and decoding** using Schema Registry
- How to **encode/decode messages** in Avro using `@kafkajs/confluent-schema-registry`
- Full **local stack with Docker** (no external Confluent cloud access needed)

---

## 📁 Want to Learn More?

Check the source files in `src/producer.ts` and `src/consumer.ts` for working examples.