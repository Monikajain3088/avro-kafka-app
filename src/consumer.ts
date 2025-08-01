import { Kafka } from 'kafkajs';
import { SchemaRegistry } from '@kafkajs/confluent-schema-registry';

const kafka = new Kafka({
    clientId: 'avro-consumer',
    brokers: ['localhost:9092'],
});

const registry = new SchemaRegistry({ host: 'http://localhost:8082' });

const topic = 'demo-avro-topic';

const run = async () => {
    const consumer = kafka.consumer({ groupId: 'demo-group' });
    await consumer.connect();
    await consumer.subscribe({ topic, fromBeginning: true });

    await consumer.run({
        eachMessage: async ({ message }) => {
            try {
                const decoded = await registry.decode(message.value as Buffer);
                console.log('Consumed:', decoded);
            } catch (err) {
                console.error('Decode error:', err);
            }
        },
    });
};

run().catch(console.error);