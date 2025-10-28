import { addRxPlugin, createRxDatabase, RxDatabase } from 'rxdb/plugins/core';
import { RxDBDevModePlugin } from 'rxdb/plugins/dev-mode';
import { getRxStorageLocalstorage } from 'rxdb/plugins/storage-localstorage';
import { wrappedValidateAjvStorage } from 'rxdb/plugins/validate-ajv';

addRxPlugin(RxDBDevModePlugin);

interface Spaceship {
    id: string;
    name: string;
    done: boolean;
    timestamp: string;
}

interface MyDatabaseCollections {
    spaceships: {
        schema: {
            version: 0,
            primaryKey: 'id',
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    maxLength: 100
                },
                name: {
                    type: 'string'
                },
                done: {
                    type: 'boolean'
                },
                timestamp: {
                    type: 'string',
                    format: 'date-time'
                }
            },
            required: ['id', 'name', 'done', 'timestamp']
        }
    };
}

type MyDatabase = RxDatabase<MyDatabaseCollections>;

/**
 * Creates and initializes the RxDB database instance
 * @returns {Promise<MyDatabase>} - A promise that resolves to the database instance
 */
const myDatabaseALadder: MyDatabase = await createRxDatabase({
    name: 'mydatabase',
    storage: wrappedValidateAjvStorage({
        storage: getRxStorageLocalstorage()
    })
});

await myDatabaseALadder.addCollections({
    // name of the collection
    spaceships: {
        // we use the JSON-schema standard
        schema: {
            version: 0,
            primaryKey: 'id',
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    maxLength: 100 // <- the primary key must have maxLength
                },
                name: {
                    type: 'string'
                },
                done: {
                    type: 'boolean'
                },
                timestamp: {
                    type: 'string',
                    format: 'date-time'
                }
            },
            required: ['id', 'name', 'done', 'timestamp']
        }
    }
});

export default myDatabaseALadder;

