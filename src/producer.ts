import { Kafka } from 'kafkajs';
import { SchemaRegistry, SchemaType } from '@kafkajs/confluent-schema-registry';

const kafka = new Kafka({
    clientId: 'avro-producer',
    brokers: ['localhost:9092'],
});

const registry = new SchemaRegistry({ host: 'http://localhost:8081' });

const topic = 'demo-avro-topic';

const schema = {
    type: 'record',
    name: 'User',
    fields: [
        { name: 'id', type: 'int' },
        { name: 'name', type: 'string' },
        { name: 'email', type: 'string' },
    ],
};

const run = async () => {
    const producer = kafka.producer();
    await producer.connect();

    // Register Avro schema test
    const { id } = await registry.register({ type: SchemaType.AVRO, schema: JSON.stringify(schema) });

    const payload = { id: 1, name: 'Monika', email: 'monika@example.com' };
    const encodedValue = await registry.encode(id, payload);

    await producer.send({
        topic,
        messages: [{ value: encodedValue }],
    });

    console.log('Produced:', payload);

    await producer.disconnect();
};

run().catch(console.error);